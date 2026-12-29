# 💜 MoodMate AI

## AI-Based Emotion Detection and Motivation System

### Project Description
MoodMate AI is a web application that detects the emotion of a user based on the sentence they enter.

The user types a sentence, and the AI model analyzes the text and predicts the emotion as Happy, Sad, Angry, or Neutral. Based on the predicted emotion, the application displays a motivational message.

### Features
- Text-based emotion detection.
- Four emotion categories: Happy, Sad, Angry, and Neutral.
- AI-based emotion prediction.
- Personalized motivational messages.
- Emotion history.
- Emotion statistics.
- User-friendly interface.

### Technologies Used

**Frontend:**
- React.js
- CSS
- Vite

**Backend:**
- Node.js
- Express.js

**AI Model:**
- Text-based emotion classification.
- Training data with 40 sentences.

### API Endpoint

**POST /analyze**

The backend receives the user's sentence and returns the predicted emotion.

Example response:

{
  "mood": "Happy"
}

### How to Run the Project

**1. Clone the repository**

git clone https://github.com/muthukumariselvam13/MoodMate-AI.git

**2. Install frontend dependencies**

npm install

**3. Start the frontend**

npm run dev

**4. Start the backend**

Open another terminal:

cd backend

npm install

node server.js

**5. Open the application**

Open the local URL displayed in the frontend terminal.

### How It Works

1. The user enters a sentence.
2. The frontend sends the sentence to the backend.
3. The AI model analyzes the sentence.
4. The model predicts the emotion.
5. The predicted emotion is displayed on the screen.
6. A motivational message is provided.

### Project Developed By

Muthu