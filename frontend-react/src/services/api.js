import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

export const api = {
  // Services endpoints
  getServices: async () => {
    try {
      const response = await apiClient.get('/api/services');
      return response.data;
    } catch (error) {
      console.error('Error fetching services:', error);
      throw error;
    }
  },

  // Projects endpoints
  getProjects: async () => {
    try {
      const response = await apiClient.get('/api/projects');
      return response.data;
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  },

  // Team endpoints
  getTeamMembers: async () => {
    try {
      const response = await apiClient.get('/api/team');
      return response.data;
    } catch (error) {
      console.error('Error fetching team members:', error);
      throw error;
    }
  },

  // Testimonials endpoints
  getTestimonials: async () => {
    try {
      const response = await apiClient.get('/api/testimonials');
      return response.data;
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      throw error;
    }
  },

  // Contact endpoints
  submitContactMessage: async (message) => {
    try {
      const response = await apiClient.post('/api/contact', message);
      return response.data;
    } catch (error) {
      console.error('Error submitting contact message:', error);
      throw error;
    }
  }
};

export default apiClient;
