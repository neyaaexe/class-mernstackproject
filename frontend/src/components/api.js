import axios from 'axios'

const API = axios.create({
    baseURL: "https://class-mernstackproject-6v5p.vercel.app"
})

export default API