const  getAllTemperaments  = require('../controllers/getAllTemperaments')


const getTemperamentsHandler = async( req, res) =>{
    try {
      const results = await getAllTemperaments()

      res.status(200).json(results);
    } catch (error) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || error.message;
        res.status(status).json({ error: message})
    }
    
}
module.exports = getTemperamentsHandler;