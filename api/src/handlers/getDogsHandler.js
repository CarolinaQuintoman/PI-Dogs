const  getAllDogs  = require('../controllers/getAllDogs');
const  searchDogByName  = require('../controllers/searchDogByName');


const getDogsHandler = async( req, res) =>{
    const { name } = req.query;
    try {
        const results = (name && /^[A-Za-z\s]+$/.test(name)) 
        ? await searchDogByName(name) 
        : await getAllDogs();
    
        res.status(200).json(results);
        
    } catch (error) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || error.message;
        res.status(status).json({error: message})
    }
}
module.exports = getDogsHandler;