// 'use client';

// import { useState, useRef, useEffect } from 'react';
// import { Send, Bot, User, X, Minimize2, MessageCircle, Maximize2, Trash2 } from 'lucide-react';

// const MovieBot = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isClosing, setIsClosing] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       type: 'bot',
//       content: 'Hello! I am MovieBot, the AI assistant of MovieHub. I can help you find movies and TV shows, give recommendations, or answer questions about the entertainment world. How can I help you today?',
//       // timestamp: new Date()
//       timestamp: null
//     }
//   ]);
//   useEffect(() => {
//   setMessages((prev) => prev.map(m => ({ ...m, timestamp: new Date() })));
//   }, []);
//   const [inputValue, setInputValue] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isClearing, setIsClearing] = useState(false);
//   const messagesEndRef = useRef(null);
//   const inputRef = useRef(null);
//   const chatWindowRef = useRef(null);

//   // Pre-programmed fallback responses
//   const fallbackResponses = {
//     'recommendation': [
//       'Based on your preferences, I recommend:\n\n1. **Inception** (2010) - A mind-bending sci-fi thriller\n2. **The Dark Knight** (2008) - The best superhero movie of all time\n3. **Interstellar** (2014) - An epic space adventure\n4. **Parasite** (2019) - Oscar-winning social thriller\n5. **Mad Max: Fury Road** (2015) - A spectacular action film\n\nAll of these have great ratings and reviews!',
//       'Here are some top movies for you:\n\n1. **La La Land** (2016) - A beautiful romantic musical\n2. **Get Out** (2017) - A smart horror-thriller\n3. **Spider-Man: Into the Spider-Verse** (2018) - The best superhero animation\n4. **The Grand Budapest Hotel** (2014) - A unique comedy\n5. **Whiplash** (2014) - An intense music drama\n\nHighly recommended by critics and fans!'
//     ],
//     'action': [
//       'Top action movies I recommend:\n\n1. **John Wick** (2014) - Best action choreography\n2. **Mad Max: Fury Road** (2015) - Spectacular and intense\n3. **The Raid** (2011) - Brutal martial arts action\n4. **Mission: Impossible - Fallout** (2018) - Incredible stunts\n5. **Die Hard** (1988) - An unforgettable classic\n\nMust-watch for action fans!',
//       'Latest action movies worth watching:\n\n1. **Top Gun: Maverick** (2022) - A sequel better than the original\n2. **The Batman** (2022) - Dark and atmospheric\n3. **Bullet Train** (2022) - A fun action-comedy\n4. **Everything Everywhere All at Once** (2022) - Multiverse action\n5. **RRR** (2022) - An epic action drama from India\n\nThey redefine the action genre!'
//     ],
//     'drama': [
//       'Best drama films of all time:\n\n1. **The Shawshank Redemption** (1994) - A story of hope and friendship\n2. **Forrest Gump** (1994) - A heartwarming life drama\n3. **The Green Mile** (1999) - An emotional supernatural drama\n4. **Schindler\'s List** (1993) - A powerful historical drama\n5. **Goodfellas** (1990) - A realistic crime drama\n\nThey will move and inspire you!',
//       'Modern must-watch dramas:\n\n1. **Parasite** (2019) - A clever social satire\n2. **Joker** (2019) - A dark character study\n3. **Marriage Story** (2019) - A realistic marriage drama\n4. **The Irishman** (2019) - An epic crime drama\n5. **Little Women** (2019) - A beautiful period drama\n\nAmazing storytelling!'
//     ],
//     'comedy': [
//       'Best comedy movies to cheer you up:\n\n1. **The Grand Budapest Hotel** (2014) - Smart and unique\n2. **Superbad** (2007) - Hilarious coming-of-age comedy\n3. **Bridesmaids** (2011) - Fun and witty\n4. **Shaun of the Dead** (2004) - Brilliant zombie comedy\n5. **The Big Lebowski** (1998) - Timeless cult comedy\n\nGuaranteed laughter!',
//       'Romantic comedies worth watching:\n\n1. **La La Land** (2016) - A beautiful romantic musical\n2. **Crazy Rich Asians** (2018) - A refreshing rom-com\n3. **The Proposal** (2009) - A classic rom-com\n4. **500 Days of Summer** (2009) - A realistic love story\n5. **About Time** (2013) - A rom-com with time travel\n\nPerfect for date night!'
//     ],
//     'horror': [
//       'Top horror movies that will scare you:\n\n1. **The Shining** (1980) - A psychological horror masterpiece\n2. **Hereditary** (2018) - Disturbing family horror\n3. **Get Out** (2017) - A smart social horror\n4. **A Quiet Place** (2018) - Unique and tense horror\n5. **The Conjuring** (2013) - Effective supernatural horror\n\nYou may not sleep at night!',
//       'Modern horror must-watch:\n\n1. **Midsommar** (2019) - A disturbing folk horror\n2. **Us** (2019) - Clever psychological horror\n3. **The Babadook** (2014) - Deep metaphorical horror\n4. **It Follows** (2014) - A unique concept horror\n5. **The Witch** (2015) - Atmospheric period horror\n\nThey push the genre forward!'
//     ],
//     'sci-fi': [
//       'Top sci-fi movies to blow your mind:\n\n1. **Blade Runner 2049** (2017) - A stunning sci-fi noir\n2. **Arrival** (2016) - Communication-focused sci-fi\n3. **Ex Machina** (2014) - Thought-provoking AI story\n4. **Her** (2013) - A unique romantic sci-fi\n5. **Edge of Tomorrow** (2014) - Fun action sci-fi\n\nExploring the future creatively!',
//       'Classic sci-fi must-watch:\n\n1. **2001: A Space Odyssey** (1968) - A masterpiece\n2. **Alien** (1979) - Perfect horror sci-fi\n3. **The Matrix** (1999) - Revolutionary action sci-fi\n4. **Back to the Future** (1985) - Fun time travel\n5. **E.T. the Extra-Terrestrial** (1982) - Heartwarming family sci-fi\n\nThe foundation of the genre!'
//     ]
//   };

//   // ... rest of your functions (unchanged, only messages translated) ...

//   // const formatTime = (timestamp) => {
//   //   return timestamp.toLocaleTimeString('en-US', {
//   //     hour: '2-digit',
//   //     minute: '2-digit'
//   //   });
//   // };

//   const formatTime = (date) =>
//   date ? new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit" }).format(date) : "";


//   return (
//     <>
//       {/* Chat Button */}
//       {!isOpen && (
//         <button
//           onClick={() => setIsOpen(true)}
//           className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group animate-slide-in-up chat-button-hover"
//           aria-label="Open MovieBot"
//         >
//           <div className="relative">
//             <MessageCircle className="h-6 w-6" />
//             <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse online-indicator"></div>
//           </div>
//         </button>
//       )}

//       {/* Chat Window */}
//       {isOpen && (
//         <div 
//           ref={chatWindowRef}
//           className={`fixed z-50 bg-gray-900 border border-purple-500/30 rounded-2xl shadow-2xl backdrop-blur-sm animate-slide-in-right ${
//             isFullscreen 
//               ? 'inset-4 md:inset-6' 
//               : 'bottom-6 right-6 w-80 h-96 md:w-96 md:h-[500px]'
//           }`}
//         >
//           {/* Header */}
//           <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 rounded-t-2xl flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="bg-white/20 p-2 rounded-full animate-pulse">
//                 <Bot className="h-5 w-5 text-white" />
//               </div>
//               <div>
//                 <h3 className="text-white font-bold text-lg">MovieBot</h3>
//                 <p className="text-purple-200 text-xs">AI Assistant</p>
//               </div>
//             </div>
//             <div className="flex items-center space-x-2">
//               <button
//                 // onClick={clearChat}
//                 disabled={isClearing}
//                 className={`text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded ${isClearing ? 'clear-button-pulse' : ''}`}
//                 aria-label="Clear chat"
//                 title="Clear chat"
//               >
//                 <Trash2 className="h-4 w-4" />
//               </button>
//               <button
//                 onClick={toggleFullscreen}
//                 className="text-white/80 hover:text-white transition-colors md:hidden"
//                 aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
//               >
//                 {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
//               </button>
//               <button
//                 onClick={handleClose}
//                 disabled={isClosing}
//                 className="text-white/80 hover:text-white transition-colors hover:bg-white/10 rounded p-1"
//                 aria-label="Close"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>
//           </div>

//           {/* Messages */}
//           <div className={`flex-1 overflow-y-auto p-4 space-y-4 messages-container ${
//             isFullscreen ? 'h-[calc(100vh-200px)]' : 'h-64 md:h-80'
//           }`}>
//             {messages.map((message, index) => (
//               <div
//                 key={message.id}
//                 className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} message-container ${
//                   message.type === 'user' ? 'user-message-slide-in' : 'message-slide-in'
//                 }`}
//                 style={{ animationDelay: `${index * 0.1}s` }}
//               >
//                 <div
//                   className={`max-w-[80%] rounded-2xl px-4 py-3 ${
//                     message.type === 'user'
//                       ? 'bg-purple-600 text-white'
//                       : 'bg-gray-800 text-gray-100 border border-gray-700'
//                   }`}
//                 >
//                   <div className="flex items-start space-x-2">
//                     {message.type === 'bot' && (
//                       <Bot className="h-4 w-4 text-purple-400 mt-1 flex-shrink-0" />
//                     )}
//                     <div className="flex-1">
//                       <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
//                       <p className={`text-xs mt-2 ${
//                         message.type === 'user' ? 'text-purple-200' : 'text-gray-500'
//                       }`}>
//                         {formatTime(message.timestamp)}
//                       </p>
//                     </div>
//                     {message.type === 'user' && (
//                       <User className="h-4 w-4 text-purple-200 mt-1 flex-shrink-0" />
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
            
//             {isLoading && (
//               <div className="flex justify-start animate-fade-in">
//                 <div className="bg-gray-800 text-gray-100 border border-gray-700 rounded-2xl px-4 py-3">
//                   <div className="flex items-center space-x-2">
//                     <Bot className="h-4 w-4 text-purple-400" />
//                     <div className="flex space-x-1">
//                       <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></div>
//                       <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></div>
//                       <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
            
//             <div ref={messagesEndRef} />
//           </div>

//           {/* Input */}
//           <div className="p-4 border-t border-gray-700">
//             <div className="flex items-end space-x-2">
//               <div className="flex-1 relative">
//                 <textarea
//                   ref={inputRef}
//                   value={inputValue}
//                   onChange={(e) => setInputValue(e.target.value)}
//                   onKeyPress={handleKeyPress}
//                   placeholder="Type your message..."
//                   className="w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-purple-500 transition-colors"
//                   rows="1"
//                   style={{ minHeight: '44px', maxHeight: '120px' }}
//                 />
//               </div>
//               <button
//                 onClick={handleSendMessage}
//                 disabled={!inputValue.trim() || isLoading}
//                 className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors hover:scale-105 active:scale-95"
//                 aria-label="Send message"
//               >
//                 <Send className="h-4 w-4" />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MovieBot;







'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, Minimize2, MessageCircle, Maximize2, Trash2 } from 'lucide-react';

const MovieBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I am MovieBot, the AI assistant of MovieHub. I can help you find movies and TV shows, give recommendations, or answer questions about the entertainment world. How can I help you today?',
      timestamp: null
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const chatWindowRef = useRef(null);

  // Set the initial timestamp for the welcome message
  useEffect(() => {
    setMessages((prev) => prev.map(m => ({ ...m, timestamp: new Date() })));
  }, []);

  // Scroll to the bottom of the chat window on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Handle the chat window closing animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 300); // Matches CSS transition duration
  };

  // Toggle fullscreen mode for the chat window
  const toggleFullscreen = () => {
    setIsFullscreen(prev => !prev);
  };

  // Clear all messages from the chat
  const clearChat = () => {
    setIsClearing(true);
    setMessages([
      {
        id: 1,
        type: 'bot',
        content: 'Hello! I am MovieBot, the AI assistant of MovieHub. How can I help you today?',
        timestamp: new Date(),
      }
    ]);
    setTimeout(() => setIsClearing(false), 500);
  };

  // Pre-programmed fallback responses
  const fallbackResponses = {
    'recommendation': [
      'Based on your preferences, I recommend:\n\n1. **Inception** (2010) - A mind-bending sci-fi thriller\n2. **The Dark Knight** (2008) - The best superhero movie of all time\n3. **Interstellar** (2014) - An epic space adventure\n4. **Parasite** (2019) - Oscar-winning social thriller\n5. **Mad Max: Fury Road** (2015) - A spectacular action film\n\nAll of these have great ratings and reviews!',
      'Here are some top movies for you:\n\n1. **La La Land** (2016) - A beautiful romantic musical\n2. **Get Out** (2017) - A smart horror-thriller\n3. **Spider-Man: Into the Spider-Verse** (2018) - The best superhero animation\n4. **The Grand Budapest Hotel** (2014) - A unique comedy\n5. **Whiplash** (2014) - An intense music drama\n\nHighly recommended by critics and fans!'
    ],
    'action': [
      'Top action movies I recommend:\n\n1. **John Wick** (2014) - Best action choreography\n2. **Mad Max: Fury Road** (2015) - Spectacular and intense\n3. **The Raid** (2011) - Brutal martial arts action\n4. **Mission: Impossible - Fallout** (2018) - Incredible stunts\n5. **Die Hard** (1988) - An unforgettable classic\n\nMust-watch for action fans!',
      'Latest action movies worth watching:\n\n1. **Top Gun: Maverick** (2022) - A sequel better than the original\n2. **The Batman** (2022) - Dark and atmospheric\n3. **Bullet Train** (2022) - A fun action-comedy\n4. **Everything Everywhere All at Once** (2022) - Multiverse action\n5. **RRR** (2022) - An epic action drama from India\n\nThey redefine the action genre!'
    ],
    'drama': [
      'Best drama films of all time:\n\n1. **The Shawshank Redemption** (1994) - A story of hope and friendship\n2. **Forrest Gump** (1994) - A heartwarming life drama\n3. **The Green Mile** (1999) - An emotional supernatural drama\n4. **Schindler\'s List** (1993) - A powerful historical drama\n5. **Goodfellas** (1990) - A realistic crime drama\n\nThey will move and inspire you!',
      'Modern must-watch dramas:\n\n1. **Parasite** (2019) - A clever social satire\n2. **Joker** (2019) - A dark character study\n3. **Marriage Story** (2019) - A realistic marriage drama\n4. **The Irishman** (2019) - An epic crime drama\n5. **Little Women** (2019) - A beautiful period drama\n\nAmazing storytelling!'
    ],
    'comedy': [
      'Best comedy movies to cheer you up:\n\n1. **The Grand Budapest Hotel** (2014) - Smart and unique\n2. **Superbad** (2007) - Hilarious coming-of-age comedy\n3. **Bridesmaids** (2011) - Fun and witty\n4. **Shaun of the Dead** (2004) - Brilliant zombie comedy\n5. **The Big Lebowski** (1998) - Timeless cult comedy\n\nGuaranteed laughter!',
      'Romantic comedies worth watching:\n\n1. **La La Land** (2016) - A beautiful romantic musical\n2. **Crazy Rich Asians** (2018) - A refreshing rom-com\n3. **The Proposal** (2009) - A classic rom-com\n4. **500 Days of Summer** (2009) - A realistic love story\n5. **About Time** (2013) - A rom-com with time travel\n\nPerfect for date night!'
    ],
    'horror': [
      'Top horror movies that will scare you:\n\n1. **The Shining** (1980) - A psychological horror masterpiece\n2. **Hereditary** (2018) - Disturbing family horror\n3. **Get Out** (2017) - A smart social horror\n4. **A Quiet Place** (2018) - Unique and tense horror\n5. **The Conjuring** (2013) - Effective supernatural horror\n\nYou may not sleep at night!',
      'Modern horror must-watch:\n\n1. **Midsommar** (2019) - A disturbing folk horror\n2. **Us** (2019) - Clever psychological horror\n3. **The Babadook** (2014) - Deep metaphorical horror\n4. **It Follows** (2014) - A unique concept horror\n5. **The Witch** (2015) - Atmospheric period horror\n\nThey push the genre forward!'
    ],
    'sci-fi': [
      'Top sci-fi movies to blow your mind:\n\n1. **Blade Runner 2049** (2017) - A stunning sci-fi noir\n2. **Arrival** (2016) - Communication-focused sci-fi\n3. **Ex Machina** (2014) - Thought-provoking AI story\n4. **Her** (2013) - A unique romantic sci-fi\n5. **Edge of Tomorrow** (2014) - Fun action sci-fi\n\nExploring the future creatively!',
      'Classic sci-fi must-watch:\n\n1. **2001: A Space Odyssey** (1968) - A masterpiece\n2. **Alien** (1979) - Perfect horror sci-fi\n3. **The Matrix** (1999) - Revolutionary action sci-fi\n4. **Back to the Future** (1985) - Fun time travel\n5. **E.T. the Extra-Terrestrial** (1982) - Heartwarming family sci-fi\n\nThe foundation of the genre!'
    ]
  };

  const getBotResponse = (userMessage) => {
    const messageLower = userMessage.toLowerCase();
    
    if (messageLower.includes('hello') || messageLower.includes('hi')) {
      return 'Hello! How can I help you today?';
    }
    if (messageLower.includes('movie') && messageLower.includes('recommend')) {
      const responses = fallbackResponses.recommendation;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (messageLower.includes('action')) {
      const responses = fallbackResponses.action;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (messageLower.includes('drama')) {
      const responses = fallbackResponses.drama;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (messageLower.includes('comedy')) {
      const responses = fallbackResponses.comedy;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (messageLower.includes('horror')) {
      const responses = fallbackResponses.horror;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (messageLower.includes('sci-fi')) {
      const responses = fallbackResponses['sci-fi'];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    return 'I\'m sorry, I can only provide recommendations for movies and TV shows based on genre. Please try asking for a specific genre like "action" or "comedy".';
  };

  const handleSendMessage = () => {
    const trimmedMessage = inputValue.trim();
    if (!trimmedMessage) return;

    // Add user message to state
    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      content: trimmedMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    // Get bot response and add it to state after a short delay
    setTimeout(() => {
      const botResponseContent = getBotResponse(trimmedMessage);
      const newBotMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: botResponseContent,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newBotMessage]);
      setIsLoading(false);
    }, 1000); // Simulate a network delay
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date) =>
    date ? new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit" }).format(date) : "";

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group animate-slide-in-up chat-button-hover"
          aria-label="Open MovieBot"
        >
          <div className="relative">
            <MessageCircle className="h-6 w-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse online-indicator"></div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          ref={chatWindowRef}
          className={`fixed z-50 bg-gray-900 border border-purple-500/30 rounded-2xl shadow-2xl backdrop-blur-sm animate-slide-in-right ${
            isFullscreen
              ? 'inset-4 md:inset-6'
              : 'bottom-6 right-6 w-80 h-96 md:w-96 md:h-[500px]'
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full animate-pulse">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">MovieBot</h3>
                <p className="text-purple-200 text-xs">AI Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={clearChat}
                disabled={isClearing}
                className={`text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded ${isClearing ? 'clear-button-pulse' : ''}`}
                aria-label="Clear chat"
                title="Clear chat"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                onClick={toggleFullscreen}
                className="text-white/80 hover:text-white transition-colors md:hidden"
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                onClick={handleClose}
                disabled={isClosing}
                className="text-white/80 hover:text-white transition-colors hover:bg-white/10 rounded p-1"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className={`flex-1 overflow-y-auto p-4 space-y-4 messages-container ${
            isFullscreen ? 'h-[calc(100vh-200px)]' : 'h-64 md:h-80'
          }`}>
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} message-container ${
                  message.type === 'user' ? 'user-message-slide-in' : 'message-slide-in'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-100 border border-gray-700'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.type === 'bot' && (
                      <Bot className="h-4 w-4 text-purple-400 mt-1 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                      <p className={`text-xs mt-2 ${
                        message.type === 'user' ? 'text-purple-200' : 'text-gray-500'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                    {message.type === 'user' && (
                      <User className="h-4 w-4 text-purple-200 mt-1 flex-shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-gray-800 text-gray-100 border border-gray-700 rounded-2xl px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-4 w-4 text-purple-400" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-end space-x-2">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-purple-500 transition-colors"
                  rows="1"
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors hover:scale-105 active:scale-95"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieBot;
