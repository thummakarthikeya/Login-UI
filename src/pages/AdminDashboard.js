import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeUsers: 0,
        recentActivity: []
    });
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        // Fetch admin dashboard data
        const fetchDashboardData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/admin/dashboard', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(response.data);
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                }
                console.error('Error fetching dashboard data:', error);
            }
        };

        fetchDashboardData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="dashboard-container">
            <nav className="dashboard-nav">
                <h1>Admin Dashboard</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </nav>
            
            <div className="dashboard-content">
                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Users</h3>
                        <p>{stats.totalUsers}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Active Users</h3>
                        <p>{stats.activeUsers}</p>
                    </div>
                </div>

                <div className="recent-activity">
                    <h2>Recent Activity</h2>
                    <div className="activity-list">
                        {(stats.recentActivity || []).map((activity, index) => (
                            <div key={index} className="activity-item">
                                <span className="activity-time">{activity.time}</span>
                                <span className="activity-description">{activity.description}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="admin-actions">
                    <h2>Quick Actions</h2>
                    <div className="action-buttons">
                        <button className="action-btn">Manage Users</button>
                        <button className="action-btn">View Reports</button>
                        <button className="action-btn">System Settings</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard; 