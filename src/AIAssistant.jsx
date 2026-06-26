import { useState } from 'react';
import { askGroq } from './groq';

function AIAssistant() {
  const [activeTab, setActiveTab] = useState('eligibility');
  const [input, setInput] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: 'eligibility', label: 'Eligibility Checker' },
    { id: 'compatibility', label: 'Compatibility Checker' },
    { id: 'drafter', label: 'Emergency Message Drafter' }
  ];

  function buildPrompt() {
    if (activeTab === 'eligibility') {
      return `You are a blood donation eligibility assistant. A user asks: "${input}". 
Give a short, clear answer (3-4 sentences max) about whether this affects their 
ability to donate blood, including any waiting period if relevant. Always end by 
recommending they confirm with the actual blood bank staff before donating.`;
    }
    if (activeTab === 'compatibility') {
      return `You are a blood compatibility assistant. A user asks: "${input}".
Explain blood type compatibility clearly and briefly (who can donate to whom, 
or who can receive from whom). Keep it under 4 sentences.`;
    }
    return `Write a short, urgent blood donation request message based on this 
information: "${input}". Make it clear, respectful, and create appropriate 
urgency without being dramatic. Keep it under 60 words, suitable for sharing 
on WhatsApp.`;
  }

  async function handleAsk() {
    if (!input.trim()) return;
    setLoading(true);
    setAnswer('');
    try {
      const result = await askGroq(buildPrompt());
      setAnswer(result);
    } catch (err) {
      console.log('AI error:', err);
      setAnswer('Something went wrong. Please try again.');
    }
    setLoading(false);
  }

  const placeholders = {
    eligibility: 'e.g. I had a fever last week, can I donate blood?',
    compatibility: 'e.g. I have O- blood, who can I donate to?',
    drafter: 'e.g. A+ blood needed, 2 units, City Hospital Hyderabad, patient is my father'
  };

  return (
    <div style={{ padding: '40px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '8px' }}>AI Assistant</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
        Get quick answers about donation eligibility, compatibility, or draft an urgent request.
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={tab.id === activeTab ? 'btn btn-primary' : 'btn btn-ghost'}
            onClick={() => { setActiveTab(tab.id); setAnswer(''); setInput(''); }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card card-pad">
        <div className="field">
          <label>Your question</label>
          <input
            className="input"
            placeholder={placeholders[activeTab]}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
        </div>
        <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAsk} disabled={loading}>
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>

        {answer && (
          <div style={{
            marginTop: '20px', padding: '16px',
            background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)',
            fontSize: '14.5px', lineHeight: 1.6
          }}>
            {answer}
          </div>
        )}
      </div>
    </div>
  );
}

export default AIAssistant;