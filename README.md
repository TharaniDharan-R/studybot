📚 StudyBot — AI-Powered Study Assistant

A full-stack AI chatbot that answers academic questions with clear, step-by-step explanations. Built with React.js and Node.js/Express, powered by Groq's LLaMA 3.3 70B model for fast and intelligent responses.


🚀 Features


💬 Multi-turn conversation with context-aware responses
🧠 Powered by Groq API (LLaMA 3.3 70B) for fast AI responses
📝 Custom markdown renderer for clean, formatted answers
💡 Suggested questions for quick topic exploration
⚡ Real-time typing indicator and smooth auto-scroll
🔒 Secure API key handling with environment variables



🛠️ Tech Stack

LayerTechnologyFrontendReact.js, CSS-in-JSBackendNode.js, Express.jsAI ModelGroq API (LLaMA 3.3 70B)Securitydotenv, CORS


📁 Project Structure

study-bot/

├── public/

├── src/

│   ├── App.js          # Main chat UI with markdown renderer

│   ├── App.css

│   └── index.js

├── server.js           # Express backend with Groq API

├── .env                # API keys (not committed)

├── .gitignore

└── package.json


⚙️ Getting Started

Prerequisites


Node.js v18+
Groq API Key → console.groq.com


Installation


Clone the repository


bash   git clone https://github.com/your-username/study-bot.git
   cd study-bot


Install dependencies


bash   npm install


Set up environment variables
Create a .env file in the root folder:


   GROQ_API_KEY=your_groq_api_key_here


Start the backend server


bash   node server.js

You should see:

   ✅ Study Bot server running on http://localhost:5000
   🔑 Groq API Key loaded: Yes ✅


Start the React frontend (in a new terminal)


bash   npm start


Open http://localhost:3000 in your browser 🎉



🔑 Environment Variables

VariableDescriptionGROQ_API_KEYYour Groq API key from console.groq.com


📸 Screenshots


Add your app screenshots here




🙌 Acknowledgements


Groq for blazing fast LLM inference
Meta LLaMA for the open-source model
Create React App for project bootstrapping



📄 License

This project is open source and available under the MIT License.
