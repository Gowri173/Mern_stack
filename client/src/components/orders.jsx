import React, { useState, useEffect } from 'react';
import API from '../api/axios';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const formatAddress = (address) => {
        if (!address) return 'No address provided';
        if (typeof address === 'string') return address;
        return `${address.address || 'N/A'}, ${address.city || 'N/A'}, ${address.postalCode || 'N/A'}, ${address.country || 'N/A'}`;
    };

    const fetchOrders = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await API.get('/orders/myorders');
            setOrders(response.data);
        } catch (err) {
            console.error('fetchOrders error', err);
            setError(err.response?.data?.message || 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const getOrderById = async (orderId) => {
        setLoading(true);
        setError(null);
        try {
            const response = await API.get(`/orders/${orderId}`);
            setSelectedOrder(response.data);
        } catch (err) {
            console.error('getOrderById error', err);
            setError(err.response?.data?.message || 'Failed to fetch order details');
        } finally {
            setLoading(false);
        }
    };

    const cancelOrder = async (orderId) => {
        setLoading(true);
        setError(null);
        try {
            await API.delete(`/orders/${orderId}`);
            setOrders((prev) => prev.filter((order) => order._id !== orderId));
            setSelectedOrder(null);
        } catch (err) {
            console.error('cancelOrder error', err);
            setError(err.response?.data?.message || 'Failed to cancel order');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="orders-container">
            <h1>My Orders</h1>
            {error && <div className="error-message">{error}</div>}

            {orders.length === 0 ? (
                <p className="no-orders">No orders found</p>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order._id} className="order-card">
                            <div className="order-header">
                                <h3>Order #{order._id}</h3>
                                <span className={`status status-${order.status || 'unknown'}`}>
                                    {order.status || 'Unknown'}
                                </span>
                            </div>
                            <div className="order-details">
                                <p>
                                    <strong>Date:</strong>{' '}
                                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                                </p>
                                <p>
                                    <strong>Total:</strong>{' '}
                                    {typeof order.totalPrice === 'number' ? `₹${order.totalPrice.toFixed(2)}` : 'N/A'}
                                </p>
                                <p>
                                    <strong>Items:</strong>{' '}
                                    {(order.orderItems?.length ?? 0)}
                                </p>
                            </div>
                            <div className="order-actions">
                                <button onClick={() => getOrderById(order._id)} className="btn btn-view">
                                    View Details
                                </button>
                                {order.status === 'pending' && (
                                    <button onClick={() => cancelOrder(order._id)} className="btn btn-cancel">
                                        Cancel Order
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedOrder && (
                <div className="order-detail-modal">
                    <div className="modal-content">
                        <button onClick={() => setSelectedOrder(null)} className="close-btn">
                            ✕
                        </button>
                        <h2>Order Details</h2>
                        <div className="detail-section">
                            <p>
                                <strong>Order ID:</strong> {selectedOrder._id}
                            </p>
                            <p>
                                <strong>Status:</strong> {selectedOrder.status || 'Unknown'}
                            </p>
                            <p>
                                <strong>Total Price:</strong>{' '}
                                {typeof selectedOrder.totalPrice === 'number'
                                    ? `₹${selectedOrder.totalPrice.toFixed(2)}`
                                    : 'N/A'}
                            </p>
                            <p>
                                <strong>Shipping Address:</strong> {formatAddress(selectedOrder.shippingAddress)}
                            </p>
                        </div>
                        <div className="items-section">
                            <h3>Items:</h3>
                            <ul>
                                {(selectedOrder.orderItems ?? []).map((item, index) => (
                                    <li key={index}>
                                        {item.name || item.productName || 'Unnamed item'} - Qty: {item.quantity ?? 0} - ₹{item.price?.toFixed(2) ?? '0.00'}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;
