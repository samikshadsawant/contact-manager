const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// GET /api/contacts - Fetch all contacts
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/contacts - Add new contact
router.post('/', async (req, res) => {
    const { name, email, phone, message } = req.body;

    try {
        const newContact = new Contact({
            name,
            email,
            phone,
            message
        });

        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
