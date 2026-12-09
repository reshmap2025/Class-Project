import axios from "axios";

const API = axios.create({
    baseURL: "https://class-project-ku33.vercel.app"
});

export default API;
