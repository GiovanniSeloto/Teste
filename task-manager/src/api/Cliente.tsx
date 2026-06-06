import axios from "axios";

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
    headers:{
        "Content-Type":"application/json",
    },
});

export default client;
