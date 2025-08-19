import axios from 'axios';

const API_URL = 'http://localhost:8080/api/activities';

export const fetchActivities = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addActivity = async (activity) => {
  const response = await axios.post(API_URL, activity);
  return response.data;
};

export const deleteActivity = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

// Optional: For future update functionality
export const updateActivity = async (id, activity) => {
  const response = await axios.put(`${API_URL}/${id}`, activity);
  return response.data;
};