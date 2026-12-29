
const fs = require('fs');
const path = require('path');

// Load training data
const dataPath = path.join(__dirname, '../data/training-data.json');
const trainingData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Convert sentence into words
function tokenize(text) {
    return text.toLowerCase().match(/[a-z']+/g) || [];
}

// Store model information
const moods = {};
const vocabulary = new Set();

// Train the model
trainingData.forEach((item) => {
    const mood = item.mood;
    const words = tokenize(item.text);

    if (!moods[mood]) {
        moods[mood] = {
            count: 0,
            words: {},
            totalWords: 0
        };
    }

    moods[mood].count++;

    words.forEach((word) => {
        vocabulary.add(word);
        moods[mood].words[word] =
            (moods[mood].words[word] || 0) + 1;
        moods[mood].totalWords++;
    });
});

// Predict emotion using Naive Bayes
function predictMood(sentence) {
    const words = tokenize(sentence);
    const totalSentences = trainingData.length;
    const totalWords = vocabulary.size;

    let bestMood = 'Neutral';
    let highestScore = -Infinity;

    for (const mood in moods) {
        const model = moods[mood];

        let score = Math.log(model.count / totalSentences);

        words.forEach((word) => {
            if (vocabulary.has(word)) {
                const wordCount = model.words[word] || 0;

                const probability =
                    (wordCount + 1) /
                    (model.totalWords + totalWords);

                score += Math.log(probability);
            }
        });

        if (score > highestScore) {
            highestScore = score;
            bestMood = mood;
        }
    }

    return bestMood;
}

module.exports = { predictMood };
