import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/vars.css';
import '../App.css';

const FoodPartnerRegister = () => {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const contactName = e.target.contactName.value;
        const phone = e.target.phone.value;
        const address = e.target.address.value;

        try {
            const response = await axios.post(
                'http://localhost:3000/api/food-partner/register',
                { email, password, name, contactName, phone, address },
                { withCredentials: true }
            );

            console.log('Registration successful:', response.data);
            navigate('/create-food');

        } catch (error) {
            console.error('Registration failed:', error.response?.data || error.message);
        }
    };

    return (
        <div className="form-container">
            <h1>Food Partner Registration</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Restaurant Name</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                    <label htmlFor="contactName">Contact Name</label>
                    <input type="text" id="contactName" name="contactName" required />
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" required />
                </div>
                <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <input type="text" id="address" name="address" required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default FoodPartnerRegister;