import React, { useState } from 'react';
import { PIPELINES, Pipeline } from './pipelines';
import { VOICES } from './voices';
import './App.css';

// Declare puter on window for TypeScript
declare global {
  interface Window {
    puter: any;
  }
}

const PipelineCard: React.FC<{ pipeline: Pipeline }> = ({ pipeline }) => {
  const [text, setText] = useState(pipeline.tagline);
  const [selectedVoice, setSelectedVoice] = useState(VOICES[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      // Use window.puter (from CDN) as primary, or fallback to imported puter if needed
      const puterClient = window.puter;
      if (!puterClient) {
        throw new Error('Puter.js not loaded. Please ensure you have an internet connection.');
      }

      const audio = await puterClient.ai.txt2speech(text, {
        provider: 'elevenlabs',
        voice: selectedVoice,
        model: 'eleven_multilingual_v2'
      });
      audio.play();
    } catch (err: any) {
      console.error(err);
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
        disabled={isGenerating}
        style={{ backgroundColor: pipeline.color }}
      >
        {isGenerating ? 'Generating...' : 'Generate & Play'}
      </button>

      {error && <p className="error-msg">{error}</p>}
    </div>
  );
};

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Spite House</h1>
        <p className="subtitle">Voice Creator Dashboard</p>
      </header>

      <main className="pipeline-grid">
        {PIPELINES.map(pipeline => (
          <PipelineCard key={pipeline.id} pipeline={pipeline} />
        ))}
      </main>

      <footer>
        <p>Powered by Puter.js & ElevenLabs</p>
      </footer>
    </div>
  );
}

export default App;
