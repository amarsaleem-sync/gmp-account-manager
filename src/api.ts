import axios from 'axios';
const API_BASE = 'https://towerly.me';
export const api = axios.create({ baseURL: API_BASE + '/api' });
api.interceptors.request.use(cfg=>{ const t=localStorage.getItem('token'); if(t) cfg.headers['Authorization']=`Bearer ${t}`; return cfg;});
export const setToken=(t:string|null)=> t?localStorage.setItem('token',t):localStorage.removeItem('token');
export const getToken=()=> localStorage.getItem('token');
