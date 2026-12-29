
const express = require('express');
const cors = require('cors');

const { predictMood } = require('./model/emotionModel');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('AI Emotion Classification Server is running!');
});

// Emotion prediction API
app.post('/analyze', (req, res) => {
    const { text } = req.body;

    if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({
            error: 'Please enter a valid sentence.'
        });
    }

    try {
        const mood = predictMood(text);
        console.log("Input:", text, "| Predicted mood:", mood);

        res.json({
            mood: mood
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Emotion prediction failed.'
        });
    }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
