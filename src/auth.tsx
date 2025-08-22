import React from 'react';
import { api, setToken, getToken } from './api';
export const AuthContext = React.createContext({ user:null as any, login: async (e:string,p:string)=>{}, logout: async ()=>{} });
export const AuthProvider: React.FC<{children:React.ReactNode}> = ({children})=>{
 const [user,setUser]=React.useState<any>(null);
 const login=async(email:string,password:string)=>{ const {data}=await api.post('/auth/login',{email,password}); if(!data?.token) throw new Error('No token'); setToken(data.token); setUser(data.user||null); };
 const logout=async()=>{ try{ await api.post('/auth/logout'); }catch{} setToken(null); setUser(null); };
 React.useEffect(()=>{ if(!getToken()) setUser(null); },[]);
 return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>;
};
export const useAuth=()=>React.useContext(AuthContext);
