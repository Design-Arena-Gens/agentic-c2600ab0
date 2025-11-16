'use client'

import { useState } from 'react'

interface Message {
  role: 'user' | 'agent'
  content: string
  resources?: Resource[]
}

interface Resource {
  type: 'youtube' | 'tool'
  title: string
  url: string
  description: string
  usage?: string[]
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [currentUser, setCurrentUser] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username && password) {
      setCurrentUser(username)
      setIsLoggedIn(true)
      setMessages([{
        role: 'agent',
        content: `Welcome ${username}! I'm your AI Awareness Agent. I'm here to help you discover AI tools and learn how to use advanced technology. Ask me about any topic like health, money, development, or anything else, and I'll provide you with relevant AI tools, YouTube tutorials, and step-by-step guides!`
      }])
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
    setCurrentUser('')
    setMessages([])
    setInput('')
  }

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      })

      const data = await response.json()

      setMessages(prev => [...prev, {
        role: 'agent',
        content: data.description,
        resources: data.resources
      }])
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'agent',
        content: 'Sorry, I encountered an error. Please try again.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleTopicClick = (topic: string) => {
    setInput(topic)
  }

  if (!isLoggedIn) {
    return (
      <div className="container">
        <div className="header">
          <h1>🤖 AI Awareness Agent</h1>
          <p>Discover AI Tools & Learn Advanced Technology</p>
        </div>
        <div className="login-container">
          <h2>Login to Get Started</h2>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            <button type="submit" className="btn">Login</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🤖 AI Awareness Agent</h1>
        <p>Discover AI Tools & Learn Advanced Technology</p>
      </div>
      <div className="chat-container">
        <div className="chat-header">
          <div className="user-info">
            <div className="avatar">{currentUser[0].toUpperCase()}</div>
            <span><strong>{currentUser}</strong></span>
          </div>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>

        {messages.length === 1 && (
          <div className="topic-suggestions">
            <div className="topic-chip" onClick={() => handleTopicClick('AI tools for health and fitness')}>
              🏥 Health AI Tools
            </div>
            <div className="topic-chip" onClick={() => handleTopicClick('AI tools for finance and money management')}>
              💰 Finance AI Tools
            </div>
            <div className="topic-chip" onClick={() => handleTopicClick('AI tools for software development')}>
              💻 Development AI Tools
            </div>
            <div className="topic-chip" onClick={() => handleTopicClick('AI tools for content creation')}>
              🎨 Creative AI Tools
            </div>
            <div className="topic-chip" onClick={() => handleTopicClick('AI tools for education and learning')}>
              📚 Learning AI Tools
            </div>
          </div>
        )}

        <div className="messages">
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.role}`}>
              <div className="message-content">
                <p>{message.content}</p>
                {message.resources && message.resources.map((resource, ridx) => (
                  <div key={ridx} className="resource-card">
                    <h4>
                      {resource.title}
                      {resource.type === 'youtube' && <span className="youtube-badge">YouTube</span>}
                      {resource.type === 'tool' && <span className="ai-tool-badge">AI Tool</span>}
                    </h4>
                    <p>{resource.description}</p>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                      {resource.type === 'youtube' ? '▶️ Watch Tutorial' : '🔗 Try the Tool'}
                    </a>
                    {resource.usage && (
                      <>
                        <h4 style={{ marginTop: '15px', fontSize: '14px' }}>How to use:</h4>
                        <ol className="steps-list">
                          {resource.usage.map((step, sidx) => (
                            <li key={sidx}>{step}</li>
                          ))}
                        </ol>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message agent">
              <div className="message-content">
                <div className="loading"></div>
              </div>
            </div>
          )}
        </div>

        <div className="input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about any topic (health, money, development, etc.)..."
            disabled={loading}
          />
          <button onClick={handleSendMessage} disabled={loading} className="send-btn">
            {loading ? <div className="loading"></div> : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}
