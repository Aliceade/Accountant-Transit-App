require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("🟢 MongoDB Connected: Accountant-Transit-App"))
.catch(err => console.log("🔴 MongoDB Connection Error:", err));

// Routes
// This matches the folder structure: Accountant-Transit-App/routes/transit.js
app.use('/api/transit', require('./routes/transit'));

// Serve Frontend in Production
if (process.env.NODE_NODE_ENV === 'production') {
    app.use(express.static('client/build'));
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
    });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 AuditTransit Server running on port ${PORT}`);
});