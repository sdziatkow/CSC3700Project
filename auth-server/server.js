require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./util/database");

const app = express();
app.use(cors({origin: process.env.CLIENT_ORIGIN}));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));

// REGISTER - Create a new user.
app.post('/register', async (req, res) => {
    const { userName, password } = req.body; // Get data from body.
    if (!userName || !password) { // Ensure data exists.
        return res.status(400).json({error: 'userName and password are required'});
    }
    try {
        const hash = await bcrypt.hash(password, 10); // Hash password -> unique string to store in DB.
        await pool.query(
            'INSERT INTO users (username, password_hash) VALUES (?, ?)',
            [userName, hash]
        );
        res.status(201).json({ message: 'User created' });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') { // Enforce rule: Username must be unique.
            return res.status(409).json({error: 'Username already taken'});
        }
        res.status(500).json({ error: err.message });
    }
});

// LOGIN - Validate user info using DB data - Sign token and respond with token.
app.post('/login', async (req, res) => {
    const { userName, password } = req.body; // Get data from body.
    if (!userName || !password) { // Ensure data exists.
        return res.status(400).json({error: 'userName and password are required'});
    }
    try {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE username = ?', [userName]
        );
        if (rows.length === 0) { // Ensure user exists in DB.
            return res.status(401).json({error: 'Unknown user'});
        }
        const user  = rows[0];

        // bcrypt checks password against hashed password from DB.
        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) {
            return res.status(401).json({error: 'Invalid password'});
        }
        const accessToken = jwt.sign(
            { // Payload: id - to access completions table; name - for display purposes.
                id: user.id,
                name: user.username
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '1h' }
        );
        res.json({ accessToken });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.use("/", (req, res) => {
    res.status(404).json({error: "Route Not Found"});
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});