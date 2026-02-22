import React from 'react';

const FoodPartnerRegister = () => {
    return (
        <div className="form-container">
            <h1>Food Partner Registration</h1>
            <form>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <div className="form-group">
                    <label htmlFor="restaurantName">Restaurant Name</label>
                    <input type="text" id="restaurantName" name="restaurantName" required />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default FoodPartnerRegister;