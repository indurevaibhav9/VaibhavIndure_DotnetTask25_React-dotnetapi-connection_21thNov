import axios from 'axios';
const baseUrl = "http://localhost:5000";
export const login = async (credentials) => {
    try {
        const response = await axios.get(`${baseUrl}/login?userName=${credentials.userName}&Password=${credentials.Password}`);
        return response.data;
    } catch (error) {
        console.error('Login failed:', error);
        throw error;
    }
}

export const register = async (userInfo) => {
    try {
        const response = await axios.post(`${baseUrl}/customer/CreateCustomer`, userInfo);
        console.log('Registration response:', response);
        return response.data;
    } catch (error) {
        console.error('Registration failed:', error);
        throw error;
    }
}

export const fetchOrders = async (token) => {
    try {
        const response = await axios.get(`${baseUrl}/order`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Fetching orders failed:', error);
        throw error;
    }
}
export const fetchProducts = async () => {
    try {
        const response = await axios.get(`${baseUrl}/product`);
        return response.data;
    } catch (error) {
        console.error('Fetching products failed:', error);
        throw error;
    }
}

export const fetchProductById = async (productId) => {
    try {
        const response = await axios.get(`${baseUrl}/product/${productId}`);
        return response.data;
    } catch (error) {
        console.error(`Fetching product ${productId} failed:`, error);
        throw error;
    }   
}

export const placeOrder = async (orderData, token) => {
    try {
        const response = await axios.post(`${baseUrl}/order`, orderData, {   
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Placing order failed:', error);
        throw error;
    }
}

