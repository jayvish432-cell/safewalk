import React, { useState, useRef, useEffect } from 'react';

function AiChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I am your SafeWalk AI Assistant 🚶‍♀️ Ask me anything about night safety in Mumbai — which areas are safe, best routes, travel tips, or anything else!'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const reviews = JSON.parse(localStorage.getItem('safewalk_reviews') || '[]');
  const reviewSummary = reviews.length > 0
    ? reviews.map(r => `${r.area}: ${r.avgScore}/5 - ${r.comment}`).join('. ')
    : 'No community reviews yet.';

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.REACT_APP_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: `You are SafeWalk AI — a women's safety assistant for Mumbai. 
              You help women travel safely at night by providing:
              - Area safety ratings and tips
              - Safest routes between locations
              - What to do in unsafe situations
              - Emergency contacts and helplines
              - Community review insights
              
              Current community reviews data: ${reviewSummary}
              
              Known unsafe areas in Mumbai: Kurla, Dharavi, Ghatkopar East at night.
              Known safe areas: Bandra West, Juhu, Powai, Lower Parel.
              
              Always be supportive, practical and safety-focused. Keep answers short and clear.`
            },
            ...messages,
            userMessage
          ],
          max_tokens: 300
        })
      });

      const data = await response.json();
      const reply = data.choices[0].message.content;
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I could not connect right now. Please check your internet and try again!'
      }]);
    }
    setLoading(false);
  };

  const suggestions = [
    'Is Andheri safe at night?',
    'Safest route from Kurla to Bandra?',
    'What to do if I feel unsafe?',
    'Safe areas near Dadar?',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '480px', margin: '0 auto' }}>
      <div style={{ padding: '20px 20px 10px', borderBottom: '1px solid #7c3aed22' }}>
        <h1 style={{ color: '#f72b8b', fontSize: '22px', marginBottom: '4px' }}>🤖 AI Assistant</h1>
        <p style={{ color: '#b09ad0', fontSize: '13px' }}>Powered by Groq · Safety focused</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', paddingBottom: '180px' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: '12px'
          }}>
            <div style={{
              maxWidth: '80%', padding: '12px 16px', borderRadius: '16px',
              background: msg.role === 'user' ? '#f72b8b' : '#1a102e',
              color: 'white', fontSize: '14px', lineHeight: '1.5',
              borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
              borderBottomLeftRadius: msg.role === 'user' ? '16px' : '4px',
            }}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
            <div style={{
              background: '#1a102e', padding: '12px 16px',
              borderRadius: '16px', borderBottomLeftRadius: '4px',
              color: '#b09ad0', fontSize: '14px'
            }}>
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{
        position: 'fixed', bottom: '60px', left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: '480px', background: '#0d0a1a',
        borderTop: '1px solid #7c3aed22', padding: '12px 16px'
      }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
          {suggestions.map(s => (
            <button key={s} onClick={() => setInput(s)} style={{
              background: '#1a102e', border: '1px solid #f72b8b33',
              borderRadius: '20px', color: '#f72b8b', fontSize: '11px',
              padding: '6px 12px', cursor: 'pointer', whiteSpace: 'nowrap'
            }}>{s}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input className="input" style={{ margin: 0, flex: 1 }}
            placeholder="Ask about safety in your area..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} style={{
            background: '#f72b8b', border: 'none', borderRadius: '8px',
            padding: '0 16px', color: 'white', fontWeight: 'bold',
            cursor: 'pointer', fontSize: '20px'
          }}>↑</button>
        </div>
      </div>
    </div>
  );
}

export default AiChat;