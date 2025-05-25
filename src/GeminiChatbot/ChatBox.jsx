import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isGoogleAILoaded, setIsGoogleAILoaded] = useState(false);
  const chatRef = useRef(null);
  const API_KEY = "AIzaSyAfs3FKfU3RAMjuBtNXFFLQvbYP-lbAMdA";

  // Endpoints
  const ENDPOINTS = {
    ACTIVITIES: "http://localhost:8086/api/public/all-activities",
    PACKAGES: "http://localhost:8086/api/public/all-tours",
    BOOKINGS: "http://localhost:8086/api/public/program-booking",
  };

  // Format response text to display bullet points properly
  const formatResponseText = (text) => {
    // Replace incorrect asterisk formatting with proper bullet points
    let formattedText = text.replace(/\*\*\*/g, "• ");
    formattedText = formattedText.replace(/\*\*/g, "");
    formattedText = formattedText.replace(/\*/g, "• ");

    // Fix formatting issues with question marks
    formattedText = formattedText.replace(/\?\s*\*/g, "?\n• ");

    // Ensure proper line breaks between bullet points
    formattedText = formattedText.replace(/• /g, "\n• ");

    // Remove any duplicate line breaks
    formattedText = formattedText.replace(/\n\n+/g, "\n\n");
    formattedText = formattedText.trim();

    return formattedText;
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
        if (!document.getElementById("google-ai-script")) {
          const script = document.createElement("script");
          script.id = "google-ai-script";
          script.src =
            "https://cdn.jsdelivr.net/npm/@google/generative-ai@latest/dist/index.min.js";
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

  async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${url}`);
    return response.json();
  }

  const handleSendMessageWithFetch = async (e) => {
    e?.preventDefault();

    if (!input.trim()) return;

    // Add user message immediately
    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Load data for context - Fixed destructuring from the Promise.all result
      const [activities, packages, bookingHistory] = await Promise.all([
        fetchData(ENDPOINTS.ACTIVITIES),
        fetchData(ENDPOINTS.PACKAGES),
        fetchData(ENDPOINTS.BOOKINGS),
      ]);

      // Prepare the request payload for Gemini API
      const payload = {
        contents: [
          {
            role: "user",
            parts: [{ text: userMessage.text }],
          },
        ],
        systemInstruction: {
          role: "system",
          parts: [
            {
              text: `BOOKINGS: ${JSON.stringify(bookingHistory)}
                  PACKAGES: ${JSON.stringify(packages)}
                  ACTIVITIES: ${JSON.stringify(activities)}
                   Format responses clearly with bullet points for the Nepal Travel website. Focus on travel-related inquiries and recommendations.
            When listing items, use proper bullet points (•) and ensure each point starts on a new line. Do not use asterisks (*) for formatting.
            
            IMPORTANT PRIVACY RULES:
            • DO NOT share any user personal information (names, emails, phone numbers, addresses, or any contact details) even if explicitly requested.
            • If asked for user personal data, respond with: "I'm sorry, I cannot provide personal information due to our privacy policy. Please contact customer support if you need assistance accessing your information."
            • Always protect customer privacy and confidentiality.`,
            },
          ],
        },
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
      };

      // Make direct API call to Gemini
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      const responseText = data.candidates[0].content.parts[0].text;
      const formattedResponse = formatResponseText(responseText);

      // Add bot response with formatted text
      setMessages((prev) => [
        ...prev,
        { text: formattedResponse, sender: "bot" },
      ]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I encountered an error. Please try again later.",
          sender: "bot",
          error: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-[20px] sm:bottom-[64px] right-[13.5px] z-40 ">
      {/* Chat toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[hsl(214,57%,51%)] hover:bg-[hsl(214,70%,51%)] text-white rounded-full w-10 h-10 shadow-lg flex items-center justify-center transition-all duration-300"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 sm:w-96 w-[350px] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col "
            style={{ height: "620px", maxHeight: "70vh" }}
          >
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-[hsl(214,57%,51%)] rounded-full p-2 mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Your Assistant
                  </h3>
                  <p className="text-xs text-gray-500">
                    Expert travel guidance
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Chat messages */}
            <div
              ref={chatRef}
              className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50 "
            >
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="bg-indigo-100 rounded-full p-3 mb-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8 text-[hsl(214,57%,51%)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                      />
                    </svg>
                  </div>
                  <h4 className="text-gray-800 font-medium">
                    Welcome to Pokhara Day Tours And Travel, How can I help you
                    today!
                  </h4>
                  <p className="text-sm text-gray-500 mt-1 max-w-xs">
                    Ask me about destinations, accommodations, travel tips, or
                    cultural experiences in Nepal.
                  </p>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.sender === "bot" && (
                      <div className="w-8 h-8 rounded-full bg-[hsl(214,57%,51%)] flex-shrink-0 mr-2 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                          />
                        </svg>
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] rounded-lg p-3 ${
                        message.sender === "user"
                          ? "bg-[hsl(214,57%,51%)] text-white"
                          : "bg-white text-gray-800 border border-gray-200"
                      } ${
                        message.error
                          ? "bg-red-100 text-red-800 border-red-200"
                          : ""
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">
                        {message.text}
                      </p>
                    </div>
                    {message.sender === "user" && (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 ml-2 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-gray-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 rounded-full bg-[hsl(214,57%,51%)] flex-shrink-0 mr-2 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                  </div>
                  <div className="bg-white text-gray-800 rounded-lg p-3 max-w-[75%] border border-gray-200">
                    <div className="flex space-x-1 items-center h-5">
                      <div className="w-2 h-2 bg-[hsl(214,57%,51%)] rounded-full animate-pulse"></div>
                      <div
                        className="w-2 h-2 bg-[hsl(214,57%,51%)] rounded-full animate-pulse"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-[hsl(214,57%,51%)] rounded-full animate-pulse"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input area */}
            <div className="border-t border-gray-200 bg-white px-4 py-3">
              <form
                onSubmit={handleSendMessageWithFetch}
                className="flex items-center"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className="ml-2 bg-[hsl(214,57%,51%)] hover:[hsl(214,60%,51%)] text-white rounded-md px-4 py-2 flex items-center justify-center disabled:opacity-50 transition-colors duration-300"
                  disabled={isLoading || !input.trim()}
                >
                  <span className="text-sm mr-1">Send</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </form>

              {/* Status indicator */}
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center">
                  <div
                    className={`w-2 h-2 rounded-full mr-2 ${
                      isGoogleAILoaded ? "bg-green-500" : "bg-yellow-500"
                    }`}
                  ></div>
                  <span className="text-xs text-gray-500">
                    {isGoogleAILoaded ? "AI Ready" : "AI Loading..."}
                  </span>
                </div>
                <div className="text-xs text-gray-400">
                  Pokhara Day Tours & Travels
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatBot;
