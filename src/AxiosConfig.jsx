import axios from "axios";
import {getToken} from './pages/Common'
//import { useGlobleInfoContext } from "./GlobleInfoProvider";

//const { myState, updateProperty } = useGlobleInfoContext();
const token = getToken();
//console.log(token);
axios.defaults.baseURL = 'https://erpapi.kuberji.com:8443/api/'
axios.defaults.headers.common['Authorization']= `Token ${token}`
export default axios;

