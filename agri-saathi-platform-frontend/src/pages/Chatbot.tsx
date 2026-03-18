import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useTranslation } from '@/hooks/useTranslation';
import ScrollAnimation from '@/components/ScrollAnimation';
import { Sprout, Send, User, Bot, ArrowLeft } from 'lucide-react';
import axios from 'axios';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface FarmDetails {
  state: string;
  pincode: string;
  date: string;
}

const ChatBot = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');

  const [username, setUsername] = useState('');
  const [farmDetails, setFarmDetails] = useState<FarmDetails>({
    state: '',
    pincode: '',
    date: ''
  });

  const [step, setStep] = useState<'username' | 'state' | 'pincode' | 'date' | 'query'>('username');

  // Scroll to bottom
  useEffect(() => {
    const container = document.getElementById('message-container');
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages]);

  // Handle sending user input
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);

    // Collect required info step by step
    if (step === 'username') {
      setUsername(inputMessage);
      setStep('state');
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: `Hi ${inputMessage}! Please enter your state.`,
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    } else if (step === 'state') {
      setFarmDetails(prev => ({ ...prev, state: inputMessage }));
      setStep('pincode');
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: `Got it! Please enter your 6-digit pincode.`,
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    } else if (step === 'pincode') {
      setFarmDetails(prev => ({ ...prev, pincode: inputMessage }));
      setStep('date');
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: `Thanks! Finally, enter the date of your query.`,
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    } else if (step === 'date') {
      setFarmDetails(prev => ({ ...prev, date: inputMessage }));
      setStep('query');
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: `All set! You can now ask your farming question.`,
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    } else if (step === 'query') {
      setInputMessage('');
      // Send all data to backend
      const thinkingMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Fetching recommendations...',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, thinkingMessage]);
      try {
        const API_URL = 'https://ps-backend-2.onrender.com/farm/recommend';
        const formData = new FormData();
        formData.append('username', username);
        formData.append('state', farmDetails.state);
        formData.append('pincode', farmDetails.pincode);
        formData.append('date', farmDetails.date);
        formData.append('query', inputMessage);

        const response = await axios.post(API_URL, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        const botReply = response.data.advice || 'No advice available.';
        setMessages(prev =>
          prev.map(msg =>
            msg.id === thinkingMessage.id ? { ...msg, text: botReply } : msg
          )
        );
      } catch (error) {
        console.error('Error fetching recommendation:', error);
        const errorMessage =
          'Sorry, I cannot fetch a recommendation now. Please try again later.';
        setMessages(prev =>
          prev.map(msg =>
            msg.id === thinkingMessage.id ? { ...msg, text: errorMessage } : msg
          )
        );
      }
    }

    setInputMessage('');
  };

  // Initial bot greeting
  useEffect(() => {
    setMessages([
      {
        id: Date.now().toString(),
        text: 'Hi! Please enter your username to get started.',
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-glass">
      {/* Header */}
      <div className="glass border-b border-glass-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <ScrollAnimation animationType="slideInLeft">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('back')}
              </Button>
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-gradient-primary rounded-lg">
                  <Sprout className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">AgriSaathi AI Assistant</h1>
                  <p className="text-sm text-muted-foreground">{t('Your Personal Crop Assistant')}</p>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>

      {/* Chat area */}
      <div className="max-w-6xl mx-auto p-4">
        <ScrollAnimation animationType="fadeInUp">
          <Card className="glass-card h-[calc(100vh-200px)] flex flex-col">
            <div id="message-container" className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map(message => (
                <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {message.sender === 'bot' && (
                    <div className="bg-gradient-primary p-2 rounded-full h-fit flex-shrink-0">
                      <Bot className="h-5 w-5 text-primary-foreground" />
                    </div>
                  )}
                  <div className={`max-w-[70%] p-4 rounded-2xl ${message.sender === 'user' ? 'bg-gradient-primary text-white ml-auto' : 'glass-card'}`}>
                    <p className="text-sm md:text-base">{message.text}</p>
                    <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {message.sender === 'user' && (
                    <div className="bg-primary/10 p-2 rounded-full h-fit flex-shrink-0">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-glass-border">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <Input
                  value={inputMessage}
                  onChange={e => setInputMessage(e.target.value)}
                  placeholder="Type here..."
                  className="flex-1 glass-input focus:border-primary transition-colors"
                />
                <Button type="submit" className="bg-gradient-primary px-6" disabled={!inputMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default ChatBot;
