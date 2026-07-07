const express = require('express');
const app = express();
const cors = require('cors');
const userRoutes = require('./routes/user.routes');



app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the backend API!' });
});

app.use('/users', userRoutes);


module.exports = app;