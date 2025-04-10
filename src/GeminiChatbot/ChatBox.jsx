import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isGoogleAILoaded, setIsGoogleAILoaded] = useState(false);
  const chatRef = useRef(null);
  const API_KEY = "AIzaSyAfs3FKfU3RAMjuBtNXFFLQvbYP-lbAMdA";
  const username = "Sarthak";
  const account_num = "980000000000";

  // Endpoints
  const ENDPOINTS = {
    ITEMS: 'https://icy-bird-ddcc.dummyone137.workers.dev/available-items',
    PURCHASES: 'https://icy-bird-ddcc.dummyone137.workers.dev/purchases'
  };

  useEffect(() => {
    // Scroll to the bottom of the chat whenever messages change
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  // Load Google Generative AI module
  useEffect(() => {
    const loadGoogleAI = async () => {
      try {
        // Add script to page if not already present
        if (!document.getElementById('google-ai-script')) {
          const script = document.createElement('script');
          script.id = 'google-ai-script';
          script.src = 'https://cdn.jsdelivr.net/npm/@google/generative-ai@latest/dist/index.min.js';
          script.async = true;
          
          // Set up onload handler to know when it's ready
          script.onload = () => {
            console.log("Google AI library loaded successfully");
            setIsGoogleAILoaded(true);
          };
          
          script.onerror = () => {
            console.error("Failed to load Google AI library");
          };
          
          document.body.appendChild(script);
        } else if (window.GoogleGenerativeAI) {
          // Script already loaded and initialized
          setIsGoogleAILoaded(true);
        }
      } catch (error) {
        console.error("Error in loadGoogleAI:", error);
      }
    };
    
    loadGoogleAI();
  }, []);

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    
    if (!input.trim()) return;
    
    // Add user message immediately
    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Check if Google AI is loaded
      if (!window.GoogleGenerativeAI) {
        throw new Error("Google AI library not loaded yet");
      }
      
      // Load data
      const [availableItems, purchaseHistory] = await Promise.all([
        fetchData(ENDPOINTS.ITEMS),
        fetchData(ENDPOINTS.PURCHASES)
      ]);
      
      // Use the globally available GoogleGenerativeAI
      const { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } = window;
      const genAI = new GoogleGenerativeAI(API_KEY);
      
      const safetySettings = [
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
      ];
      
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-pro",
        systemInstruction: {
          role: "system",
          parts: [{
            text: `User: @${username}
                  Account: ${account_num}
                  Purchases: ${JSON.stringify(purchaseHistory)}
                  Available: ${JSON.stringify(availableItems)}
                  Format responses clearly with bullet points for the Nepal Travel website. Focus on travel-related inquiries and recommendations.`
          }]
        },
        safetySettings
      });
      
      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: userMessage.text }] }]
      });
      
      const response = await result.response;
      const responseText = await response.text();
      
      // Add bot response
      setMessages(prev => [...prev, { text: responseText, sender: 'bot' }]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prev => [...prev, { 
        text: "Sorry, I encountered an error. Please try again later.", 
        sender: 'bot', 
        error: true 
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${url}`);
    return response.json();
  }

  const handleSendMessageWithFetch = async (e) => {
    e?.preventDefault();
    
    if (!input.trim()) return;
    
    // Add user message immediately
    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Load data for context
      const [availableItems, purchaseHistory] = await Promise.all([
        fetchData(ENDPOINTS.ITEMS),
        fetchData(ENDPOINTS.PURCHASES)
      ]);
      
      // Prepare the request payload for Gemini API
      const payload = {
        contents: [
          {
            role: "user",
            parts: [{ text: userMessage.text }]
          }
        ],
        systemInstruction: {
          role: "system",
          parts: [{
            text: `User: @${username}
                  Account: ${account_num}
                  Purchases: ${JSON.stringify(purchaseHistory)}
                  Available: ${JSON.stringify(availableItems)}
                  Format responses clearly with bullet points for the Nepal Travel website. Focus on travel-related inquiries and recommendations.`
          }]
        },
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024
        }
      };
      
      // Make direct API call to Gemini
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }
      
      const data = await response.json();
      const responseText = data.candidates[0].content.parts[0].text;
      
      // Add bot response
      setMessages(prev => [...prev, { text: responseText, sender: 'bot' }]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prev => [...prev, { 
        text: "Sorry, I encountered an error. Please try again later.", 
        sender: 'bot', 
        error: true 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-[64px] right-[13.5px] z-50">
      {/* Chat toggle button with hover animation */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[hsl(214,57%,51%)] hover:bg-[hsl(214,70%,51%)] text-white rounded-full p-[10px] shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>
      
      {/* Chat window with semi-transparent styling */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-16 right-0 w-80 md:w-96 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden flex flex-col border border-gray-200"
          style={{ height: "500px", maxHeight: "70vh" }}
        >
          {/* Chat header with gradient */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white p-4 flex-shrink-0">
            <h3 className="text-lg font-semibold">Nepal Travel Assistant</h3>
            <p className="text-xs opacity-90">Ask me about travel in Nepal!</p>
          </div>
          
          {/* Chat messages - with improved styling */}
          <div 
            ref={chatRef}
            className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50 bg-opacity-70"
            style={{ minHeight: "300px" }}
          >
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <p className="font-medium">Welcome to Nepal Travel Assistant!</p>
                <p className="text-sm mt-2">How can I help with your travel plans?</p>
              </div>
            ) : (
              messages.map((message, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                      message.sender === 'user' 
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-br-none' 
                        : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                    } ${message.error ? 'bg-red-100 text-red-800' : ''}`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))
            )}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 rounded-2xl rounded-bl-none p-3 max-w-[80%] shadow-sm border border-gray-100">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Input area with improved styling */}
          <form 
            onSubmit={handleSendMessageWithFetch} 
            className="border-t border-gray-200 p-4 flex flex-shrink-0 bg-white bg-opacity-80"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white bg-opacity-90"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-4 py-2 rounded-r-lg disabled:opacity-50 transition-all duration-300"
              disabled={isLoading || !input.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </form>
          
          {/* API Load Status with improved styling */}
          {!isGoogleAILoaded && (
            <div className="bg-yellow-50 bg-opacity-90 px-4 py-2 text-xs text-yellow-800 border-t border-yellow-100 flex-shrink-0">
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-yellow-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading AI capabilities...
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default ChatBot;