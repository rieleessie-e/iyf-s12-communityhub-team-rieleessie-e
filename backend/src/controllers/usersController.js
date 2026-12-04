
const store = require('../data/store');

// GET all users
const getAllUsers = (req, res) => {
    res.json(store.users);
};

// GET single user
const getUserById = (req, res) => {
    const user = store.users.find(
        user => user.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
};

// CREATE user
const createUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({ error: 'A valid name is required' });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'A valid email is required' });
    }

    const existingUser = store.users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
        return res.status(409).json({ error: 'Email already registered' });
    }

    const newUser = {
        id: store.nextUserId++,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        createdAt: new Date().toISOString()
    };

    store.users.push(newUser);

    res.status(201).json(newUser);
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser
};
