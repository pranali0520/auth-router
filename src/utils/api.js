import axios from "axios";
const BASE_URL = "https://dummyjson.com";

const fetchApi = async (endpoint, method = "get", data = {}) => {
  const config = {
    url: `${BASE_URL}${endpoint}`,
    method,
    headers: {
      "Content-Type": "application/json",
    },
    data,
  };

  try {
    const res = await axios(config);
    return res.data;
  } catch (error) {
    console.error("Error fetching API:", error);
    throw error;
  }
};
export default fetchApi;
