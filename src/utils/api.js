import axios from 'axios';
// import { getExternalTriggerErrorComponent } from '../context/ErrorContext';

//export const base_url = window.ENV.REACT_APP_API_BASE_URL;
export const base_url ='http://localhost:8000'//'https://9c95-3-108-133-148.ngrok-free.app'//http://localhost:8000'//'http://192.168.1.4:8000'//'http://localhost:8000'//'http://10.0.2.2:8000'// ;



const apiClient = axios.create({
  baseURL: base_url,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getRequest = async (endpoint, params = {}, headers = {}) => {
  try {
    const response = await apiClient.get(endpoint, {
      params,
      headers,

    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Function to handle POST requests
export const postRequest = async (endpoint, data, headers = {}) => {
  try {
    const response = await apiClient.post(endpoint, data, {
      headers,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const putRequest = async (endpoint, data, headers = {}) => {
  try {
    const response = await apiClient.put(endpoint, data, {
      headers,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const deleteRequest = async (endpoint, headers = {}) => {
  try {
    const response = await apiClient.delete(endpoint, {
      headers,
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return null;
  }
};

export const mondoDBdeleteRequest = async (endpoint, data, headers = {}) => {
  try {
    const response = await apiClient.delete(endpoint, {
      data,
      headers,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

const handleError = (error) => {
  const triggerErrorComponent = getExternalTriggerErrorComponent();

  if (error.response) {
      console.error("Error response:------>", error.response);  
      if (
          (error.response.status === 404 &&
          error.response.data?.errorCode === 400003 ) 
      ) {
          if (triggerErrorComponent) {
              triggerErrorComponent(true);
              
          }
      }
  } else if (error.request) {
      console.error("Error request:-------->", error.request);
  } else {
      console.error("Error message:-------->", error.message);
  }
  throw error;
};