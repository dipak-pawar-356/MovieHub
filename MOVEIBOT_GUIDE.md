# 🤖 MoveiBot - Complete Guide

## What is MoveiBot?  
MoveiBot is a smart AI assistant inside the **MoveiHub website**.  
It helps users find movies and TV shows based on their preferences.  

---

## ✨ Main Features  

### 🎯 Automatic Recommendations  
MoveiBot suggests movies based on:  
- Favorite genres (Action, Drama, Comedy, Horror, Sci-fi)  
- Latest releases (2023–2024)  
- Top-rated movies  
- Classic must-watch films  

### 🧠 Smart AI  
- Uses **OpenAI GPT-3.5 Turbo** for natural answers  
- Backup mode with built-in movie database  
- Pattern matching for keyword understanding  

### 📱 User-Friendly  
- Works on all devices (desktop, tablet, mobile)  
- Fullscreen mode on mobile  
- Smooth animations and clean design  

---

## 🚀 How to Use  

1. **Open MoveiBot**  
   - Click the chat button at the bottom-right of the website.  
   - MoveiBot will greet you.  

2. **Ask a Question**  
   - Type your question in the input box.  
   - Press **Enter** or click **Send**.  

3. **Get an Answer**  
   - MoveiBot replies with helpful suggestions.  

---

## 💬 Example Questions  

### 🎬 General  
- "Recommend the best movie"  
- "What movie is popular now?"  
- "Suggest a good film"  

### 🎭 By Genre  
- "Best action movie"  
- "Funny comedy film"  
- "Scary horror movie"  
- "Best sci-fi film"  

### 📅 Latest Movies  
- "Latest movie 2024"  
- "New good films"  

### ⭐ By Rating  
- "Highest rated movies"  
- "Top IMDb films"  

### 📺 TV Shows  
- "Best TV series"  
- "Good shows to watch"  

### 🎭 Actor & Director  
- "Movies by Leonardo DiCaprio"  
- "Films by Christopher Nolan"  

### 🎬 Specific Movie  
- "Inception"  
- "The Dark Knight"  
- "Interstellar"  

---

## 🔧 Modes  

### 1. OpenAI Mode (Main)  
- Uses GPT-3.5 Turbo  
- Natural and detailed answers  
- Requires OpenAI API key  

### 2. Fallback Mode (Backup)  
- Built-in movie database  
- Works without API key  
- Quick responses  

---

## 🎯 Pattern Matching  

MoveiBot detects keywords like:  

- **Action:** action, fight, war, adventure  
- **Drama:** drama, emotional, serious, sad  
- **Comedy:** comedy, funny, humor, laugh  
- **Horror:** horror, scary, ghost  
- **Sci-fi:** sci-fi, futuristic, space, robot, alien  

Other keywords:  
- Recommendation: "recommend", "suggest", "what is good"  
- Rating: "rating", "score", "imdb"  
- Latest: "latest", "new", "2023", "2024"  
- Series: "series", "tv", "show"  
- Actor: "actor"  
- Director: "director"  

---

## 📊 Movie Database  

### Classic Movies  
- The Shawshank Redemption (1994)  
- The Godfather (1972)  
- The Dark Knight (2008)  
- Inception (2010)  
- Interstellar (2014)  

### Latest Movies  
- Dune: Part Two (2024)  
- Oppenheimer (2023)  
- Barbie (2023)  
- Poor Things (2023)  
- Killers of the Flower Moon (2023)  

### TV Shows  
- Breaking Bad  
- Game of Thrones  
- Stranger Things  
- The Crown  
- Wednesday  

---

## 🔧 Setup & Configuration  

### OpenAI Mode  
1. Sign up at [platform.openai.com](https://platform.openai.com)  
2. Create an API key  
3. Add it to `.env.local`:  
   ```env
   OPENAI_API_KEY=sk-your-api-key-here
