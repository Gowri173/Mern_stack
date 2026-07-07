const express = require('express');
const router = express.Router();
const Order = require('../models/orders');
const Product = require('../models/Product');
const User = require('../models/User');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect, admin);

router.get('/stats', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();
        const revenueResult = await Order.aggregate([
            { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } },
        ]);
        const totalRevenue = revenueResult[0]?.totalRevenue || 0;

        res.json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue,
        });
    } catch (error) {
        console.error('Admin stats error:', error);
        res.status(500).json({ message: 'Unable to load admin stats' });
    }
});

router.get('/recent-orders', async (req, res) => {
    try {
        const orders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(8)
            .populate('user', 'name');

        const recentOrders = orders.map((order) => ({
            _id: order._id,
            customerName: order.user?.name || 'Unknown',
            amount: order.totalPrice,
            status: order.isDelivered ? 'Delivered' : order.isPaid ? 'Paid' : 'Pending',
            createdAt: order.createdAt,
        }));

        res.json(recentOrders);
    } catch (error) {
        console.error('Admin recent orders error:', error);
        res.status(500).json({ message: 'Unable to load recent orders' });
    }
});

module.exports = router;
