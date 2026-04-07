const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1. Connect to MongoDB (Replace with your Atlas URI if using Cloud)
// 1. Connect to MongoDB (Simplified for newer Mongoose versions)
// Remove the old useNewUrlParser and useUnifiedTopology lines
mongoose.connect('mongodb://127.0.0.1:27017/collegeEvents')
    .then(() => console.log('✅ MongoDB Connected!'))
    .catch(err => console.error('❌ Connection Error:', err));// 2. Define the Registration Schema [cite: 18, 21]
const registrationSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    event: String,
    studentId: String,
    registrationDate: { type: Date, default: Date.now }
});

const Registration = mongoose.model('Registration', registrationSchema);

// 3. API Route to handle form submission
app.post('/api/register', async (req, res) => {
    try {
        const newRegistration = new Registration(req.body);
        await newRegistration.save();
        res.status(201).send({ message: "Registration Successful!" });
    } catch (error) {
        res.status(500).send({ error: "Failed to register" });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));