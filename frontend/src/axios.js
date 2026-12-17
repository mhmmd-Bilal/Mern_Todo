import axios from "axios"

const backendApi = axios.create({
  baseURL: 'http://localhost:4000/api/todos',
});

export default backendApi