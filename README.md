# 🎭 Character Chatbot (Flask + React Native)

## 📌 Project Description
This project is an **AI-powered chatbot** where users can **chat with any character** they want.  
The user enters the name of a character (real or fictional) and asks a question.  
The backend builds a **persona prompt** for that character and generates responses in their style using **Google Gemini API**.  

The frontend is built with **React Native (Expo)** for mobile apps, and the backend is powered by **Flask**.

---

## 🚀 Features
- Choose **any character** (e.g., Einstein, Harry Potter, Elon Musk, fictional heroes).  
- Ask natural language **questions**.  
- Get responses in the **style/persona of that character**.  
- Mobile-friendly UI with **React Native**.  
- Flask backend with **REST API**.  
- Uses **Google Gemini AI API** for responses.  

---

## 🛠️ Tech Stack
- **Backend**: Flask, Flask-CORS  
- **Frontend**: React Native (Expo)  
- **AI Model**: Google Gemini (`gemini-2.5-flash`)  
- **Language**: Python, JavaScript  

---

## 📂 Project Structure
character-chatbot/
│── backend/
│ ├── app.py # Flask backend API
│ ├── requirements.txt # Python dependencies
│
│── frontend/
│ ├── App.js # Main React Native app
│ ├── CharacterChat.js # Chat screen
│ ├── package.json # React Native dependencies
│
│── README.md # Documentation

Install dependencies:

pip install flask flask-cors google-genai

Add your Google API key in app.py:

client = genai.Client(api_key="YOUR_API_KEY_HERE")

Run the Flask server:

python app.py



Frontend (React Native)

Frontend (React Native)

Go into frontend folder:

cd character-chatbot/frontend


Install dependencies:

npm install


Start Expo server:

npx expo start


Update the backend API URL in CharacterChat.js:

const response = await fetch("http://10.0.2.2:5000/chat", { ... });


Use 10.0.2.2 for Android Emulator.

Use localhost for iOS Simulator.

Use your PC’s local IP for real devices (e.g., http://192.168.1.5:5000/chat).

📱 How It Works

Open the app → Enter a character name.

Type your question.

Backend generates persona + response using AI.

Reply is displayed in the mobile app.

📸 Demo Screenshots

(Add screenshots of your app here once ready)

🚧 Future Improvements

Chat history (like WhatsApp/ChatGPT UI).

Multiple characters in one session.

Voice input/output (speech-to-text + text-to-speech).

Save favorite characters & conversations.

👩‍💻 Author

Developed by Roopa K R ✨

AIML Engineering Student 