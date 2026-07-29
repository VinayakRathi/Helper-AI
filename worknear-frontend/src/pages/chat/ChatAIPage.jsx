import React, { useState, useRef, useEffect } from 'react';
import {
  Box, Typography, Card, TextField, IconButton, Avatar, Chip, CircularProgress
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MicIcon from '@mui/icons-material/Mic';
import { useNavigate } from 'react-router-dom';

const QUICK_ACTIONS = [
  'What services do you offer?',
  'How do I post a task?',
  'What is the pricing?',
  'How is a helper verified?',
  'Emergency help needed!',
];

const AI_RESPONSES = {
  'what services': 'HelpMate AI offers 10+ services: 🛒 Grocery Shopping, 💊 Medicine Pickup, 🧹 House Cleaning, 🍳 Cooking, 🏥 Hospital Assistance, 💳 Bill Payment, 🧍 Queue Standing, 🐕 Pet Walking, 🧳 Luggage Moving, and 📄 Document Delivery.',
  'post a task': 'To post a task: 1️⃣ Tap "Post a Task" on your dashboard 2️⃣ Describe your task & select category 3️⃣ Choose urgency level 4️⃣ Set location & schedule 5️⃣ Let AI estimate the price 6️⃣ Choose from nearby verified helpers!',
  'pricing': 'Prices are estimated by our AI based on task type, urgency, distance, and time of day. 📊 Typical prices: Grocery ₹150+, Cleaning ₹350+, Cooking ₹400+, Hospital ₹300+. You can also set your own budget!',
  'verified': '🛡️ All helpers go through: ✅ Aadhaar & PAN verification ✅ Police clearance certificate ✅ Selfie verification ✅ Skills assessment ✅ Rating-based quality check. Your safety is our #1 priority!',
  'emergency': '🚨 EMERGENCY MODE ACTIVATED! Please tap the red SOS button on your dashboard to get immediate assistance. An emergency helper will be dispatched to your location within minutes. Stay safe! 🙏',
};

function getAIResponse(message) {
  const lower = message.toLowerCase();
  for (const [key, response] of Object.entries(AI_RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  return `I understand you need help with "${message}". 🤖 Our HelpMate AI assistant can help you with task posting, pricing, helper matching, and more. Would you like to:\n\n• 📋 Post a new task\n• 🔍 Find nearby helpers\n• 💰 Get a price estimate\n\nJust let me know!`;
}

export default function ChatAIPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1, from: 'ai',
      text: "Hello! I'm HelpMate AI Assistant 🤖\n\nI'm here to help you with task posting, pricing, finding helpers, and any questions about our platform.\n\nHow can I assist you today?",
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msgText = text || input;
    if (!msgText.trim()) return;
    setInput('');

    const userMsg = { id: Date.now(), from: 'user', text: msgText, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1200));
    const aiMsg = {
      id: Date.now() + 1, from: 'ai',
      text: getAIResponse(msgText),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)', maxWidth: 700, mx: 'auto' }}>
      {/* Header */}
      <Card sx={{ p: 2, mb: 2, display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
        <IconButton onClick={() => navigate(-1)} size="small"><ArrowBackIcon /></IconButton>
        <Box sx={{ p: 1, bgcolor: 'primary.main', borderRadius: 2, display: 'flex' }}>
          <SmartToyIcon sx={{ color: 'white', fontSize: 22 }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body1" sx={{ fontWeight: 800 }}>HelpMate AI Assistant</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: '#22C55E', borderRadius: '50%' }} />
            <Typography variant="caption" sx={{ color: '#22C55E', fontWeight: 600 }}>Online • Powered by AI</Typography>
          </Box>
        </Box>
      </Card>

      {/* Quick Actions */}
      <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 1, mb: 1.5, flexShrink: 0, '&::-webkit-scrollbar': { height: 0 } }}>
        {QUICK_ACTIONS.map(a => (
          <Chip key={a} label={a} clickable onClick={() => sendMessage(a)} size="small"
            variant="outlined" sx={{ flexShrink: 0, fontWeight: 600, cursor: 'pointer' }} />
        ))}
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, overflowY: 'auto', pr: 1, '&::-webkit-scrollbar': { width: 4 } }}>
        {messages.map(msg => (
          <Box key={msg.id} sx={{
            display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
            mb: 2, alignItems: 'flex-end', gap: 1
          }}>
            {msg.from === 'ai' && (
              <Box sx={{ p: 0.8, bgcolor: 'primary.main', borderRadius: 2, flexShrink: 0, display: 'flex' }}>
                <SmartToyIcon sx={{ color: 'white', fontSize: 16 }} />
              </Box>
            )}
            <Box sx={{ maxWidth: '75%' }}>
              <Box sx={{
                p: 2, borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                bgcolor: msg.from === 'user' ? 'primary.main' : 'background.paper',
                color: msg.from === 'user' ? 'white' : 'text.primary',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                border: msg.from === 'ai' ? '1px solid' : 'none',
                borderColor: 'divider',
                whiteSpace: 'pre-wrap'
              }}>
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>{msg.text}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ px: 1, display: 'block', mt: 0.3, textAlign: msg.from === 'user' ? 'right' : 'left' }}>
                {msg.time}
              </Typography>
            </Box>
          </Box>
        ))}

        {isTyping && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ p: 0.8, bgcolor: 'primary.main', borderRadius: 2, display: 'flex' }}>
              <SmartToyIcon sx={{ color: 'white', fontSize: 16 }} />
            </Box>
            <Box sx={{ p: 1.5, bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider', display: 'flex', gap: 0.5, alignItems: 'center' }}>
              {[0, 0.2, 0.4].map(d => (
                <Box key={d} sx={{ width: 8, height: 8, bgcolor: 'primary.main', borderRadius: '50%', animation: 'bounce 1s infinite', animationDelay: `${d}s`, '@keyframes bounce': { '0%, 80%, 100%': { transform: 'scale(0.8)', opacity: 0.5 }, '40%': { transform: 'scale(1.2)', opacity: 1 } } }} />
              ))}
            </Box>
          </Box>
        )}
        <div ref={bottomRef} />
      </Box>

      {/* Input */}
      <Box sx={{ display: 'flex', gap: 1.5, pt: 2, flexShrink: 0 }}>
        <IconButton sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
          <MicIcon color="primary" />
        </IconButton>
        <TextField
          fullWidth size="small" placeholder="Type a message or ask AI..." value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
        />
        <IconButton onClick={() => sendMessage()}
          sx={{ bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' }, '&:disabled': { bgcolor: 'grey.300' } }}
          disabled={!input.trim() || isTyping}>
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
