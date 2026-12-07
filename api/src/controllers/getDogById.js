const axios = require("axios");
const { Dog } = require("../db");
const { API_KEY, URL } = process.env;

const DOG_API_BREEDS_URL = URL || "https://api.thedogapi.com/v1/breeds";

const getDogById = async (id, source) => {
  const dog =
    source === "api"
      ? (
          await axios.get(
            API_KEY
              ? `${DOG_API_BREEDS_URL}/${id}?api_key=${API_KEY}`
              : `${DOG_API_BREEDS_URL}/${id}`
          )
        ).data
      : await Dog.findByPk(id);

  return dog;
};
module.exports = getDogById;
