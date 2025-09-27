import axios from 'axios';  
import React, { useState, useEffect } from 'react';

// API setup
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // Include credentials for CORS requests
});
export default api;