import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/vars.css';
import '../App.css';

const FoodPartnerLogin = () => {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const response = await axios.post(
                'http://localhost:3000/api/food-partner/login',
                { email, password },
                { withCredentials: true }
            );

            console.log('Login successful:', response.data);
            navigate('/create-food');

        } catch (error) {
            console.error('Login failed:', error.response?.data || error.message);
            // Optionally show an error to the user (toast, state, etc.)
        }
    };

    return (
        <div className="container">
            <h1>Food Partner Login</h1>
            <form className="form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default FoodPartnerLogin;