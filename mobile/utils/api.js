import * as SecureStore from 'expo-secure-store';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const authAPI = {
  async register(email, password, firstName, lastName, phoneNumber) {
    const response = await axios.post(`${API_URL}/auth/register`, {
      email,
      password,
      firstName,
      lastName,
      phoneNumber,
    });
    return response.data;
  },

  async login(email, password) {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });

    if (response.data.token) {
      await SecureStore.setItemAsync('userToken', response.data.token);
      await SecureStore.setItemAsync('userId', response.data.user.id);
    }

    return response.data;
  },

  async logout() {
    await SecureStore.deleteItemAsync('userToken');
    await SecureStore.deleteItemAsync('userId');
  },

  async getToken() {
    return await SecureStore.getItemAsync('userToken');
  },
};

export const kidsAPI = {
  async getAll() {
    const token = await authAPI.getToken();
    const response = await axios.get(`${API_URL}/kids`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async getById(kidId) {
    const token = await authAPI.getToken();
    const response = await axios.get(`${API_URL}/kids/${kidId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async create(kidData) {
    const token = await authAPI.getToken();
    const response = await axios.post(`${API_URL}/kids`, kidData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async update(kidId, kidData) {
    const token = await authAPI.getToken();
    const response = await axios.put(`${API_URL}/kids/${kidId}`, kidData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async delete(kidId) {
    const token = await authAPI.getToken();
    const response = await axios.delete(`${API_URL}/kids/${kidId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export const healthAPI = {
  async addWater(kidId, amount) {
    const token = await authAPI.getToken();
    const response = await axios.post(
      `${API_URL}/health/water`,
      { kidId, amount },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  },

  async getWaterRecords(kidId) {
    const token = await authAPI.getToken();
    const response = await axios.get(`${API_URL}/health/water/${kidId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async addSleep(sleepData) {
    const token = await authAPI.getToken();
    const response = await axios.post(`${API_URL}/health/sleep`, sleepData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async getSleepRecords(kidId) {
    const token = await authAPI.getToken();
    const response = await axios.get(`${API_URL}/health/sleep/${kidId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async addMedicine(medicineData) {
    const token = await authAPI.getToken();
    const response = await axios.post(`${API_URL}/health/medicine`, medicineData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async getMedicines(kidId) {
    const token = await authAPI.getToken();
    const response = await axios.get(`${API_URL}/health/medicine/${kidId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  async markMedicineTaken(medicineId) {
    const token = await authAPI.getToken();
    const response = await axios.put(
      `${API_URL}/health/medicine/${medicineId}/taken`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  },
};
