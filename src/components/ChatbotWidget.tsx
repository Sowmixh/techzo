import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m TECHZO Assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('order') || lowerMessage.includes('track')) {
      return 'You can track your orders from the Orders section in your dashboard. Do you need help with a specific order?';
    } else if (lowerMessage.includes('service') || lowerMessage.includes('repair')) {
      return 'To request a service or repair, go to the Service Requests section and create a new request. Our technicians will respond within 24 hours.';
    } else if (lowerMessage.includes('payment') || lowerMessage.includes('pay')) {
      return 'We accept payments through UPI (Razorpay, Paytm, PhonePe, GPay) and PayPal. You can manage your payment methods in the Payments section.';
    } else if (lowerMessage.includes('delivery') || lowerMessage.includes('shipping')) {
      return 'Our standard delivery takes 3-5 business days. Premium delivery is available in 1-2 days. You\'ll receive tracking updates via SMS and email.';
    } else if (lowerMessage.includes('cancel')) {
      return 'You can cancel an order within 24 hours of placement. Go to your Orders page and click the Cancel button next to your order.';
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return 'I can help you with orders, service requests, payments, and delivery tracking. What would you like to know more about?';
    } else {
      return 'Thank you for your message. For specific inquiries, please contact our support team at support@techzo.com or call 1-800-TECHZO.';
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#4169E1] to-[#FFB6C1] rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center z-50"
            onClick={() => setIsOpen(true)}
          >
            <MessageCircle className="w-7 h-7 text-white" />
            {/* Pulse effect */}
            <motion.span 
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-[#4169E1]"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed bottom-6 right-6 w-96 h-[600px] z-50"
          >
            <Card className="w-full h-full rounded-3xl border-2 border-[#4169E1]/30 shadow-2xl flex flex-col overflow-hidden bg-white">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#4169E1] to-[#FFB6C1] p-6 text-white flex items-center justify-between relative overflow-hidden">
                {/* Animated background */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"
                />
                
                <div className="flex items-center gap-3 relative z-10">
                  <motion.div 
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold">TECHZO Assistant</h3>
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 bg-green-400 rounded-full"
                      />
                      <p className="text-xs text-white/80">Online</p>
                    </div>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="relative z-10">
                  <Button
                    onClick={() => setIsOpen(false)}
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20 rounded-full w-8 h-8 p-0"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </motion.div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                {messages.map((message, idx) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-[#4169E1] to-[#FFB6C1] text-white shadow-lg'
                          : 'bg-white text-gray-800 border border-gray-200 shadow-md'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4169E1] focus:border-transparent bg-white text-gray-900 placeholder:text-gray-400"
                  />
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={handleSendMessage}
                      className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4169E1] to-[#FFB6C1] hover:from-[#FFB6C1] hover:to-[#4169E1] p-0 shadow-lg"
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
