import axios from 'axios'

import { useAuthContext } from '../auth/context/UseAuthContext'



export default function useApi(){


    // user , setUser , accessToken , setAccessToken
const authContext = useAuthContext()

const  api = axios.create({
    baseURL: "http://localhost:5173/api",
    withCredentials:true
})
    
  api.interceptors.request.use(config => {

      config.headers.Authorization = `Bearer ${authContext.accessToken}`

      return config

   })
      return api
}