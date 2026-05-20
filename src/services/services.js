import axios from "axios";

// define a porta da api
const apiPort = "3000"

// define a url base para a api local, usando a porta definida
const localApi = `http://localhost:${apiPort}`

const api = axios.create({
    baseURL: localApi
})

export default api