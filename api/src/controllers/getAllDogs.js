const axios = require('axios');
const { Dog } = require('../db');
const  {cleanData, cleanDataApi}  = require('../controllers/cleanData')

const { API_KEY, URL } = process.env;


const DOG_API_BREEDS_URL = URL || 'https://api.thedogapi.com/v1/breeds';



const getAllDogs = async () =>{
    
    const databaseDogs = await Dog.findAll();
    const apiUrl = API_KEY
      ? `${DOG_API_BREEDS_URL}?api_key=${API_KEY}`
      : DOG_API_BREEDS_URL;
    const apiDogsRaw = (await  axios.get(apiUrl)).data;
    const apiDogs = cleanData(apiDogsRaw);
    const dataDogs = cleanDataApi(databaseDogs)
    const results = [...dataDogs, ...apiDogs];

    return results
}

module.exports =  getAllDogs ;

