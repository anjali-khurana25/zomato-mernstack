import React from 'react';
import './styles/theme.css';

const FoodPartnerLogin = () => {
    return (
        <div className="container">
            <h1>Food Partner Login</h1>
            <form className="form">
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