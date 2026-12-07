
const axios = require('axios');
const { Temperament } = require('../db');
const { URL, API_KEY } = process.env;

const DOG_API_BREEDS_URL = URL || 'https://api.thedogapi.com/v1/breeds';

const getAllTemperaments = async () =>{
    
        const apiUrl = API_KEY
            ? `${DOG_API_BREEDS_URL}?api_key=${API_KEY}`
            : DOG_API_BREEDS_URL;
        const allData = await axios.get(apiUrl);
    
    let allTemperaments = allData.data
    .map((dog) => (dog.temperament ? dog.temperament : "No info"))
    .map((dog) => dog?.split(", "));

    let oneTemperament = [...new Set(allTemperaments.flat())];
    oneTemperament.forEach((element) => {
    if (element) {
        Temperament.findOrCreate({
        where: { name: element },
        });
    }
    });
    oneTemperament = await Temperament.findAll();
    return oneTemperament;

}
module.exports =  getAllTemperaments ;
