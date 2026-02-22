import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import Home from '../pages/general/Home'
import Saved from '../pages/general/Saved'
import UserProfile from '../pages/general/UserProfile'
import FoodPartnerProfile from '../pages/food-partner/profile'
import CreateFood from '../pages/food-partner/CreateFood'

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                {/* Primary entry: now the Home feed */}
                <Route path='/' element={<Home />} />

                {/* Saved items page */}
                <Route path='/saved' element={<Saved />} />

                {/* User profile page */}
                <Route path='/profile' element={<UserProfile />} />

                <Route path='/user/register' element={<UserRegister />} />
                <Route path='/user/login' element={<UserLogin />} />

                {/* Partner pages */}
                <Route path='/food-partner/register' element={<FoodPartnerRegister />} />
                <Route path='/food-partner/login' element={<FoodPartnerLogin />} />

                {/* Partner profile - show FoodPartnerProfile component (uses :id param) */}
                <Route path='/food-partner/:id' element={<FoodPartnerProfile />} />

                {/* Create food page */}
                <Route path='/create-food' element={<CreateFood />} />
            </Routes>
        </Router>
    )
}

export default AppRoutes