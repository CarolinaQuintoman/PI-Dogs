const axios = require('axios');
const { Dog } = require('../db');
const  cleanData  = require('../controllers/cleanData');
const { URL, API_KEY } = process.env;

const DOG_API_BREEDS_URL = URL || 'https://api.thedogapi.com/v1/breeds';

const searchDogByName = async (name) =>{
    const databaseDogs = await Dog.findAll({where: {name:name}});

        const apiUrl = API_KEY
            ? `${DOG_API_BREEDS_URL}/search?q=${name}&api_key=${API_KEY}`
            : `${DOG_API_BREEDS_URL}/search?q=${name}`;
        const apiDogsRaw = (await axios.get(apiUrl)).data;

        const apiDogs = cleanData.cleanData(apiDogsRaw); 
    const filteredApi = apiDogs.filter((dogs) => 
                 dogs.name.toLowerCase().includes(name.toLowerCase()))
    return [...filteredApi, ...databaseDogs]
}

module.exports =  searchDogByName ;