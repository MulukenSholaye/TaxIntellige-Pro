
import React, { useState } from 'react';
import { Sparkles, Send, X, Bot, BrainCircuit } from 'lucide-react';
import { getTaxInsights } from '../services/geminiService';

const GeminiInsightPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;
    const userMsg = query;
    setQuery('');
    setHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    const response = await getTaxInsights(userMsg);
    setHistory(prev => [...prev, { role: 'assistant', content: response || "Analysis unavailable." }]);
    setLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="btn btn-primary rounded-circle shadow-lg p-3 position-fixed d-flex align-items-center justify-content-center"
        style={{ bottom: '2rem', right: '2rem', width: '60px', height: '60px', zIndex: 1000, boxShadow: '0 8px 30px rgba(13, 110, 253, 0.4)' }}
      >
        <BrainCircuit size={28} />
      </button>

      {isOpen && (
        <div 
          className="card border-0 shadow-lg position-fixed rounded-4 d-flex flex-column overflow-hidden" 
          style={{ bottom: '2rem', right: '2rem', width: '380px', height: '580px', zIndex: 1001, maxWidth: 'calc(100vw - 4rem)' }}
        >
          <div className="card-header bg-primary text-white border-0 p-3 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <Sparkles size={18} />
              <h6 className="mb-0 fw-bold">Tax Intelligence AI</h6>
            </div>
            <button className="btn btn-link text-white p-0" onClick={() => setIsOpen(false)}><X size={20} /></button>
          </div>

          <div className="card-body bg-light overflow-auto p-3 flex-grow-1">
            {history.length === 0 && (
              <div className="text-center py-5">
                <div className="bg-primary-subtle text-primary p-3 rounded-circle d-inline-flex mb-3"><Bot size={32} /></div>
                <h6 className="fw-bold">How can I help you today?</h6>
                <p className="text-muted small px-4">Analyze revenue gaps, predict audit outcomes, or query DWH health metrics.</p>
                <div className="d-flex flex-column gap-2 px-3 mt-4">
                  {['Explain Q2 Revenue Dip', 'Retail Segment Risk?', 'ETL Pipeline Health'].map(q => (
                    <button key={q} onClick={() => setQuery(q)} className="btn btn-white border text-start small text-muted p-2 rounded-3 shadow-sm">{q}</button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="d-flex flex-column gap-3">
              {history.map((msg, i) => (
                <div key={i} className={`d-flex ${msg.role === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
                  <div className={`p-3 rounded-4 shadow-sm small ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-white border text-dark'}`} style={{ maxWidth: '85%' }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="d-flex justify-content-start">
                  <div className="bg-white border p-3 rounded-4 shadow-sm d-flex align-items-center gap-2">
                    <div className="spinner-grow spinner-grow-sm text-primary"></div>
                    <span className="text-muted small">AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="card-footer bg-white border-0 p-3">
            <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="input-group">
              <input 
                type="text" className="form-control border-light-subtle bg-light rounded-start-pill px-4 py-2" 
                placeholder="Ask intelligence..." value={query} onChange={e => setQuery(e.target.value)} 
              />
              <button className="btn btn-primary rounded-end-pill px-4" type="submit" disabled={loading || !query.trim()}><Send size={18} /></button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiInsightPanel;
