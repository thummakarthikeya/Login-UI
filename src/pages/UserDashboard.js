import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const UserDashboard = () => {
    const [userData, setUserData] = useState({
        username: '',
        email: '',
        lastLogin: '',
        notifications: []
    });
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        // Fetch user dashboard data
        const fetchUserData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/user/dashboard', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUserData(response.data);
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                }
                console.error('Error fetching user data:', error);
            }
        };

        fetchUserData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="dashboard-container">
            <nav className="dashboard-nav">
                <h1>User Dashboard</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </nav>
            
            <div className="dashboard-content">
                <div className="user-profile">
                    <div className="profile-card">
                        <h2>Welcome, {userData.username}!</h2>
                        <p>Email: {userData.email}</p>
                        <p>Last Login: {userData.lastLogin}</p>
                    </div>
                </div>

                <div className="notifications-section">
                    <h2>Notifications</h2>
                    <div className="notifications-list">
                        {userData.notifications.map((notification, index) => (
                            <div key={index} className="notification-item">
                                <span className="notification-time">{notification.time}</span>
                                <p className="notification-message">{notification.message}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="user-actions">
                    <h2>Quick Actions</h2>
                    <div className="action-buttons">
                        <button className="action-btn">Update Profile</button>
                        <button className="action-btn">View Messages</button>
                        <button className="action-btn">Settings</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard; 