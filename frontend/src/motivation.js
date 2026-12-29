
const motivationMessages = {
  Happy: [
    "Keep smiling! Your happiness makes every moment special.",
    "Enjoy this beautiful moment. You deserve happiness!",
    "Keep spreading your positive energy!"
  ],

  Sad: [
    "It's okay to feel sad. Better days are coming.",
    "You are stronger than you think. Never give up!",
    "Take your time. Every difficult moment will pass."
  ],

  Angry: [
    "Take a deep breath. Peace begins with a calm mind.",
    "Stay calm. You have the strength to handle this.",
    "Pause, breathe, and choose peace over anger."
  ],

  Neutral: [
    "Every new day is another opportunity to grow.",
    "Believe in yourself and keep moving forward.",
    "Small steps every day lead to big achievements."
  ]
};

export function getMotivation(mood) {
  const messages = motivationMessages[mood] || motivationMessages.Neutral;

  const randomIndex = Math.floor(Math.random() * messages.length);

  return messages[randomIndex];
}
