import axios from "axios";

const API_BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';

const getAuthHeader = ()=> {
    const username = 'coalition';
    const password = 'skills-test';
    const token = btoa(`${username}:${password}`)
    // btoa-> common way of sending credentials in HTTP basic authentication 
    return {Authorization: `Basic ${token}`};
};

export const fetchPatientData  = async () => {
    try {
        const response = await axios.get(API_BASE_URL, {
            headers : getAuthHeader()
        });
        return response.data
    } catch (error) {
        console.error("Error fetching the patinet data", error);
        throw error;
    }
}