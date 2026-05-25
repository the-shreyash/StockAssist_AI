import axios from "axios"

const API = "http://localhost:3000/api/stocks"

export const getStockData = async (symbol) =>{
    const response  = await axios.get(`${API}/${symbol}`)

    return response.data;
}