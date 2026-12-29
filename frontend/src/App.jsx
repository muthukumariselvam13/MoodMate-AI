import { useState, useEffect } from 'react'
import './App.css'
import { getMotivation } from './motivation'

const dailyQuotes = [
  "Believe in yourself. You are stronger than you think!",
  "Every day is a new chance to improve yourself.",
  "Small steps lead to big achievements.",
  "Stay positive. Good things take time.",
  "Your future is created by what you do today.",
  "Never give up. Great things take time.",
  "You are capable of amazing things!"
]

function App() {

  const [sentence, setSentence] = useState('')
  const [emotion, setEmotion] = useState('')
  const [motivation, setMotivation] = useState('')

  const [history, setHistory] = useState(() => {
    const savedHistory = localStorage.getItem('moodHistory')
    return savedHistory ? JSON.parse(savedHistory) : []
  })

  const [currentPage, setCurrentPage] = useState('home')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Emotion Statistics
  const totalEmotions = history.length

  const happyCount = history.filter(
    (item) => item.mood === 'Happy'
  ).length

  const sadCount = history.filter(
    (item) => item.mood === 'Sad'
  ).length

  const angryCount = history.filter(
    (item) => item.mood === 'Angry'
  ).length

  const neutralCount = history.filter(
    (item) => item.mood === 'Neutral'
  ).length

  // Emotion Percentages
  const happyPercentage = totalEmotions === 0 ? 0 : (happyCount / totalEmotions) * 100
  const sadPercentage = totalEmotions === 0 ? 0 : (sadCount / totalEmotions) * 100
  const angryPercentage = totalEmotions === 0 ? 0 : (angryCount / totalEmotions) * 100
  const neutralPercentage = totalEmotions === 0 ? 0 : (neutralCount / totalEmotions) * 100

  // Save History
  useEffect(() => {
    localStorage.setItem('moodHistory', JSON.stringify(history))
  }, [history])

  // Analyze Emotion
  const analyzeEmotion = async () => {

    if (!sentence.trim()) {
      setError('Please enter a sentence first.')
      setEmotion('')
      setMotivation('')
      return
    }

    setLoading(true)
    setError('')
    setEmotion('')
    setMotivation('')

    try {
      const response = await fetch('https://moodmate-ai-ad1r.onrender.com/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: sentence })
      })

      if (!response.ok) {
        throw new Error('Unable to analyze your sentence.')
      }

      const data = await response.json()
      const detectedMood = data.emotion || data.mood || 'Unknown'

      setEmotion(detectedMood)
      setMotivation(getMotivation(detectedMood))

      setHistory((previousHistory) => [
        {
          text: sentence,
          mood: detectedMood
        },
        ...previousHistory
      ])

    } catch {
      setError('Cannot connect to the AI server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Delete Individual History
  const deleteHistory = (indexToDelete) => {
    setHistory((previousHistory) =>
      previousHistory.filter((item, index) => index !== indexToDelete)
    )
  }

  return (
    <div className="app">

      <div className="page-layout">

        {/* Sidebar */}
        <aside className="sidebar">

          <div className="sidebar-brand">
            <h2>💜 MoodMate AI</h2>
            <p>Your Mood Companion</p>
          </div>

          <div className="sidebar-navigation">

            <button
              className={currentPage === 'home' ? 'active' : ''}
              onClick={() => setCurrentPage('home')}
            >
              🏠 Home
            </button>

            <button
              className={currentPage === 'history' ? 'active' : ''}
              onClick={() => setCurrentPage('history')}
            >
              📖 History
            </button>

            <button
              className={currentPage === 'statistics' ? 'active' : ''}
              onClick={() => setCurrentPage('statistics')}
            >
              📊 Statistics
            </button>
            <button
  className={currentPage === 'about' ? 'active' : ''}
  onClick={() => setCurrentPage('about')}
>
  ℹ️ About
</button>
          </div>

          <p className="sidebar-footer">
            Be Happy... Always! 💜
          </p>

        </aside>

        {/* Main Content */}
        <main className="main-content">

          <p className="subtitle">
            Your AI Emotion Detection & Motivation Companion.
          </p>

          {/* Home Page */}
          {currentPage === 'home' && (
            <>

              <div className="daily-quote">
                <h3>🌟 Daily Positive Quote</h3>

                <p>
                  {dailyQuotes[new Date().getDate() % dailyQuotes.length]}
                </p>
              </div>

              <div className="home-layout">

                {/* Input Section */}
                <div className="input-section">

                  <h2>How are you feeling today? 💜</h2>

                  <label>Enter Your Sentence</label>

                  <textarea
                    value={sentence}
                    onChange={(e) => setSentence(e.target.value)}
                    placeholder="Type your sentence here..."
                  />

                  <button
                    onClick={analyzeEmotion}
                    disabled={loading}
                  >
                    {loading ? 'Analyzing...' : 'Analyze Emotion'}
                  </button>

                  {error && (
                    <p className="error">{error}</p>
                  )}

                </div>

                {/* Emotion Result */}
                <div className="result-section">

                  {emotion ? (

                    <div className={`result-card ${emotion.toLowerCase()}`}>

                      <h2>Predicted Emotion</h2>

                      <p>{emotion}</p>

                      <div className="motivation">
                        <h3>💜 Your Motivation</h3>
                        <p>{motivation}</p>
                      </div>

                    </div>

                  ) : (

                    <div className="result-card empty-result">
                      <h2>✨ Emotion Result</h2>
                      <p>Your detected emotion will appear here.</p>
                    </div>

                  )}

                </div>

              </div>

            </>
          )}

          {/* History Page */}
          {currentPage === 'history' && (
            <div className="history">

              <h2>Emotion History</h2>

              {history.length === 0 ? (
                <p>No history available yet.</p>
              ) : (

                history.map((item, index) => (

                  <div className="history-item" key={index}>

                    <p>
                      <strong>Sentence:</strong> {item.text}
                    </p>

                    <p>
                      <strong>Emotion:</strong> {item.mood}
                    </p>

                    <button
                      className="delete-button"
                      onClick={() => deleteHistory(index)}
                    >
                      Delete
                    </button>

                  </div>

                ))

              )}

            </div>
          )}

          {/* Statistics Page */}
          {currentPage === 'statistics' && (
            <div className="statistics">

              <h2>📊 Emotion Statistics</h2>

              <p className="stats-subtitle">
                Understand your emotions through your analysis history.
              </p>

              {/* Statistics Cards */}
              <div className="stats-grid">

                <div className="stat-card total-card">
                  <h3>📝 Total Analysed</h3>
                  <p>{totalEmotions}</p>
                </div>

                <div className="stat-card happy-card">
                  <h3>😊 Happy</h3>
                  <p>{happyCount}</p>
                </div>

                <div className="stat-card sad-card">
                  <h3>😢 Sad</h3>
                  <p>{sadCount}</p>
                </div>

                <div className="stat-card angry-card">
                  <h3>😠 Angry</h3>
                  <p>{angryCount}</p>
                </div>

                <div className="stat-card neutral-card">
                  <h3>😐 Neutral</h3>
                  <p>{neutralCount}</p>
                </div>

              </div>

              {/* Pie Chart */}
              <div className="chart-section">

                <h3>📊 Emotion Distribution</h3>

                {totalEmotions === 0 ? (

                  <p>No emotion data available yet.</p>

                ) : (

                  <>

                    <div
                      className="pie-chart"
                      style={{
                        background: `conic-gradient(
                          #fda085 0% ${happyPercentage}%,
                          #3498db ${happyPercentage}% ${happyPercentage + sadPercentage}%,
                          #ff5858 ${happyPercentage + sadPercentage}% ${happyPercentage + sadPercentage + angryPercentage}%,
                          #aeb6c5 ${happyPercentage + sadPercentage + angryPercentage}% 100%
                        )`
                      }}
                    />

                    <div className="chart-legend">

                      <p>😊 Happy: {happyPercentage.toFixed(1)}%</p>

                      <p>😢 Sad: {sadPercentage.toFixed(1)}%</p>

                      <p>😠 Angry: {angryPercentage.toFixed(1)}%</p>

                      <p>😐 Neutral: {neutralPercentage.toFixed(1)}%</p>

                    </div>

                  </>

                )}

              </div>

            </div>
          )}
          {/* About Page */}
{currentPage === 'about' && (
  <div className="about-page">
    <h1>💜 About MoodMate AI</h1>
    <p className="about-intro">
      MoodMate AI is an AI-based emotion detection and motivation
      companion that helps users understand their emotions through text.
    </p>

    <div className="about-card">
      <h2>🛠️ Technologies Used</h2>
      <ul>
        <li><strong>React.js:</strong> To create the user interface.</li>
        <li><strong>JavaScript:</strong> To add interactive features.</li>
        <li><strong>CSS:</strong> To design and style the application.</li>
        <li><strong>Node.js:</strong> For backend processing.</li>
        <li><strong>Express.js:</strong> To create backend APIs.</li>
        <li><strong>Machine Learning:</strong> To identify emotions from text.</li>
      </ul>
    </div>

    <div className="about-card">
      <h2>🎯 Purpose of MoodMate AI</h2>
      <ul>
        <li>To detect emotions from user-entered text.</li>
        <li>To help users understand their moods.</li>
        <li>To provide positive motivational messages.</li>
        <li>To maintain mood history.</li>
        <li>To display emotion statistics.</li>
      </ul>
    </div>

    <div className="about-card">
      <h2>😊 Emotions Detected</h2>
      <div className="emotion-list">
        <span>😊 Happy</span>
        <span>😢 Sad</span>
        <span>😠 Angry</span>
        <span>😐 Neutral</span>
      </div>
    </div>
  </div>
)}

          {/* Footer */}
          <p className="footer">
            Powered by Machine Learning
          </p>

        </main>

      </div>

    </div>
  )
}

export default App