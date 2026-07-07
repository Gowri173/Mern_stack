import React, { useState, useEffect } from 'react';
import API from '../api/axios';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [statsRes, ordersRes] = await Promise.all([
                API.get('/admin/stats'),
                API.get('/admin/recent-orders'),
            ]);
            setStats(statsRes.data);
            setRecentOrders(ordersRes.data || []);
            setError(null);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            const message = err.response?.data?.message || err.message || 'Failed to fetch dashboard data';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

    return (
        <div className="dashboard-container">
            <h1>Admin Dashboard</h1>

            {error && <div className="error-message">{error}</div>}

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Users</h3>
                    <p className="stat-value">{stats.totalUsers}</p>
                </div>
                <div className="stat-card">
                    <h3>Total Products</h3>
                    <p className="stat-value">{stats.totalProducts}</p>
                </div>
                <div className="stat-card">
                    <h3>Total Orders</h3>
                    <p className="stat-value">{stats.totalOrders}</p>
                </div>
                <div className="stat-card">
                    <h3>Total Revenue</h3>
                    <p className="stat-value">${stats.totalRevenue.toFixed(2)}</p>
                </div>
            </div>

            <div className="recent-orders-section">
                <h2>Recent Orders</h2>
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentOrders.map((order) => (
                            <tr key={order._id || Math.random()}>
                                <td>{order._id || 'N/A'}</td>
                                <td>{order.customerName || 'Unknown'}</td>
                                <td>₹{typeof order.amount === 'number' ? order.amount.toFixed(2) : '0.00'}</td>
                                <td>
                                    <span className={`status ${order.status?.toLowerCase() || 'unknown'}`}>
                                        {order.status || 'Unknown'}
                                    </span>
                                </td>
                                <td>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
