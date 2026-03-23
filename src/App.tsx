import React, { useState, useEffect } from 'react';
import { PIPELINES, Pipeline } from './pipelines';
import { VOICES } from './voices';
import './App.css';

// Declare puter on window for TypeScript
declare global {
  interface Window {
    puter: any;
  }
}

const PipelineCard: React.FC<{ pipeline: Pipeline, user: any }> = ({ pipeline, user }) => {
  const [text, setText] = useState(pipeline.tagline);
  const [selectedVoice, setSelectedVoice] = useState(VOICES[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!user) {
      setError('Please sign in to Puter first.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    try {
      const puterClient = window.puter;
      if (!puterClient) {
        throw new Error('Puter.js not loaded.');
      }

      console.log(`Generating audio for ${pipeline.name} with voice ${selectedVoice}...`);

      const audio = await puterClient.ai.txt2speech(text, {
        provider: 'elevenlabs',
        voice: selectedVoice,
        model: 'eleven_multilingual_v2'
      });

      console.log('Audio generated successfully:', audio);
      
      if (audio && typeof audio.play === 'function') {
        await audio.play();
      } else {
        throw new Error('Received invalid audio object from Puter.');
      }
    } catch (err: any) {
      console.error('Generation error:', err);
      setError(err.message || 'Failed to generate audio');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="pipeline-card" style={{ borderColor: pipeline.color }}>
      <h2 style={{ color: pipeline.color }}>{pipeline.name}</h2>
      <p className="description">{pipeline.description}</p>
      
      <div className="input-group">
        <label>Script</label>
        <textarea 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text for the voice to say..."
        />
      </div>

      <div className="input-group">
        <label>Voice</label>
        <select 
          value={selectedVoice} 
          onChange={(e) => setSelectedVoice(e.target.value)}
        >
          {VOICES.map(voice => (
            <option key={voice.id} value={voice.id}>{voice.name}</option>
          ))}
        </select>
      </div>

      <button 
        className="generate-btn" 
        onClick={handleGenerate} 
        disabled={isGenerating || !user}
        style={{ backgroundColor: user ? pipeline.color : '#333' }}
      >
        {isGenerating ? 'Generating...' : user ? 'Generate & Play' : 'Sign in to Play'}
      </button>

      {error && <p className="error-msg">{error}</p>}
    </div>
  );
};

function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        if (window.puter) {
          const u = await window.puter.auth.getUser();
          setUser(u);
        }
      } catch (err) {
        console.log('User not signed in or error fetching user');
      } finally {
        setLoading(false);
      }
    };
    
    // Poll for puter availability
    const timer = setInterval(() => {
      if (window.puter) {
        clearInterval(timer);
        checkUser();
      }
    }, 500);

    return () => clearInterval(timer);
  }, []);

  const handleLogin = async () => {
    try {
      const u = await window.puter.auth.signIn();
      setUser(u);
    } catch (err: any) {
      alert('Login failed: ' + err.message);
    }
  };

  if (loading) {
    return <div className="loading">Initializing Spite House...</div>;
  }

  return (
    <div className="app-container">
      <header>
        <div className="top-bar">
          {user ? (
            <span className="user-info">Logged in as {user.username}</span>
          ) : (
            <button className="login-btn" onClick={handleLogin}>Log in to Puter</button>
          )}
        </div>
        <h1>Spite House</h1>
        <p className="subtitle">Voice Creator Dashboard</p>
      </header>

      <main className="pipeline-grid">
        {PIPELINES.map(pipeline => (
          <PipelineCard key={pipeline.id} pipeline={pipeline} user={user} />
        ))}
      </main>

      <footer>
        <p>Powered by Puter.js & ElevenLabs</p>
      </footer>
    </div>
  );
}

export default App;
