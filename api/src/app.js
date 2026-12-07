const express = require('express');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const routes = require('./routes/index.js');

const { conn } = require('./db.js');

const server = express();

server.name = 'API';

// CLIENT_URL acepta una o varias URLs separadas por coma (ej: https://pi-dogs.vercel.app)
const allowedOrigins = ['http://localhost:3000', ...(process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean)];

server.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
server.use(bodyParser.json({ limit: '50mb' }));
server.use(cookieParser());
server.use(morgan('dev'));
server.use((req, res, next) => {
  const { origin } = req.headers;
  if (origin && allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Vary', 'Origin');
  }
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// En Vercel no hay un "listen" inicial, así que sincronizamos la base una sola vez
// antes de atender la primera petición de cada instancia.
let dbReady;
server.use((req, res, next) => {
  if (!dbReady) {
    dbReady = conn.sync({ force: false }).catch((error) => {
      dbReady = undefined;
      throw error;
    });
  }
  dbReady.then(() => next()).catch(next);
});

server.get('/', (req, res) => res.json({ status: 'ok', name: 'PI Dogs API' }));
server.use('/', routes);

// Error catching endware.
server.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const message = err.message || err;
  console.error(err);
  res.status(status).send(message);
});

module.exports = server;
