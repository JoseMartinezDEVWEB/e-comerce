/**
 * @config API_URL
 * @description URL base para las peticiones a la API. 
 * Se prioriza la variable de entorno VITE_API_URL para despliegues.
 */
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default API_URL;
