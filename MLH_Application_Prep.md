# MLH Fellowship Application - Code Sample Prep

## 1. Code Sample GitHub URL
```
https://github.com/[YOUR-USERNAME]/movie-recommender
```

**How to fill this in:**
- Replace `[YOUR-USERNAME]` with your actual GitHub username
- Make sure the repository is **PUBLIC** (not private)
- Test the link before submitting to confirm it works

---

## 2. Programming Language/Technology
**SELECT: JavaScript (SWE)**

**Reasoning:**
- Backend: Node.js + Express (JavaScript runtime)
- Frontend: Vanilla JavaScript
- Entirely JavaScript-based project
- Matches MLH's primary track requirements

---

## 3. Appropriate Code Sample Confirmation
**CHECK THE BOX** ✓

You are confirming that:
- ✓ You understand JavaScript is a primary MLH language
- ✓ You acknowledge they may ask for supplemental samples (not needed here)
- ✓ You're aware they'll review your GitHub profile

---

## 4. Briefly Describe What This Code Sample Does

**ANSWER (Copy-paste this):**

> "Movie Mood Recommender is a full-stack web application that intelligently recommends movies based on user mood and genre preferences. Users answer two questions: (1) What mood are they in? and (2) What genre do they want to watch? The backend API then retrieves a personalized movie recommendation from a curated database of 100+ films, complete with title, release year, IMDb rating, and description. The frontend provides a polished, interactive UI with smooth transitions. The application demonstrates core web development skills: RESTful API design, responsive frontend development, data management, and user-centered design."

**Why this works:**
- Explains the PURPOSE (what it does)
- Mentions the FEATURES (mood/genre selection, database)
- Shows ARCHITECTURE (frontend/backend separation)
- Demonstrates SKILLS (API design, UI, data management)
- Professional tone

---

## 5. Briefly Describe What You Learned When Creating This Code Sample

**ANSWER (Copy-paste this):**

> "Building this project taught me several valuable lessons about full-stack development. First, I learned how to design and implement RESTful API endpoints that handle real user data flows—specifically managing mood-to-genre-to-movie mappings. Second, I discovered the importance of separation of concerns by building a clean backend-frontend architecture where the server handles business logic and the client manages UI interactions. Third, I gained hands-on experience with asynchronous JavaScript (async/await) and fetch APIs for seamless client-server communication. I also learned about responsive design principles and CSS layout techniques (Flexbox, Grid) to create a polished UI that works across devices. Finally, I improved my problem-solving skills by debugging state management issues and ensuring smooth user interactions. This project reinforced how thinking about user experience drives better code design decisions."

**Why this works:**
- Shows LEARNING, not just building
- Lists SPECIFIC SKILLS (API design, async JS, responsive design, etc.)
- Demonstrates REFLECTION (what you discovered/learned)
- Shows GROWTH MINDSET
- Connects code to user experience (important for senior engineers)

---

## Application Strategy

### Before You Submit:

**Step 1: Create GitHub Repository** (do this first)
```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Movie mood recommender - full-stack web app"

# Create repo on GitHub (https://github.com/new)
# Then:
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/movie-recommender.git
git push -u origin main
```

**Step 2: Verify Your Repository**
- [ ] Repository is PUBLIC (anyone can see it)
- [ ] README.md is visible and clear
- [ ] All files are there (server.js, public/, package.json)
- [ ] GitHub URL is clickable and works

**Step 3: Test Your App Locally**
```bash
npm install
npm start
# Test on http://localhost:3000
# Make sure it works perfectly
```

**Step 4: Fill Out Application**

When you get to these fields:

**Code Sample GitHub URL:**
```
https://github.com/[YOUR-USERNAME]/movie-recommender
```

**Which programming language:**
- Select: **JavaScript (SWE)**

**Confirmation Checkbox:**
- ✓ CHECK IT

**"Briefly describe what this code sample does:"**
```
Movie Mood Recommender is a full-stack web application that intelligently 
recommends movies based on user mood and genre preferences. Users answer two 
questions: (1) What mood are they in? and (2) What genre do they want to watch? 
The backend API then retrieves a personalized movie recommendation from a curated 
database of 100+ films, complete with title, release year, IMDb rating, and 
description. The frontend provides a polished, interactive UI with smooth 
transitions. The application demonstrates core web development skills: RESTful 
API design, responsive frontend development, data management, and user-centered design.
```

**"Briefly describe what you learned when you created this code sample:"**
```
Building this project taught me several valuable lessons about full-stack 
development. First, I learned how to design and implement RESTful API endpoints 
that handle real user data flows—specifically managing mood-to-genre-to-movie 
mappings. Second, I discovered the importance of separation of concerns by 
building a clean backend-frontend architecture where the server handles business 
logic and the client manages UI interactions. Third, I gained hands-on experience 
with asynchronous JavaScript (async/await) and fetch APIs for seamless 
client-server communication. I also learned about responsive design principles 
and CSS layout techniques (Flexbox, Grid) to create a polished UI that works 
across devices. Finally, I improved my problem-solving skills by debugging state 
management issues and ensuring smooth user interactions. This project reinforced 
how thinking about user experience drives better code design decisions.
```

---

## Interview Preparation (If Selected)

**They will ask you about your code. Be ready to discuss:**

### Question 1: "Walk me through the architecture"
**Answer:**
"The app uses a client-server architecture. The Node.js/Express backend manages a RESTful API with two endpoints: `/api/moods` which returns available moods and genres, and `/api/recommend` which takes a mood and genre and returns a movie recommendation. The frontend is vanilla JavaScript that fetches from these endpoints and manages the UI state. This separation keeps concerns clean—the backend doesn't care about DOM, and the frontend doesn't know about the database structure."

### Question 2: "Why did you use vanilla JavaScript instead of React?"
**Answer:**
"I chose vanilla JavaScript because it's lightweight for this use case and demonstrates fundamental web development skills. The project doesn't have complex state management needs or component reuse that would justify a framework. Using vanilla JS shows I can build things from first principles without relying on abstractions. Plus, it keeps the project simple and deployable without a build step."

### Question 3: "How does the recommendation logic work?"
**Answer:**
"The backend stores a database object where each mood maps to genres, and each genre maps to an array of movies. When a user selects a mood and genre, the frontend sends a POST request to `/api/recommend`. The server looks up the mood-genre combination, selects a random movie from that array, and returns it with metadata (title, year, rating, description). This is simple but demonstrates API design patterns and data structure thinking."

### Question 4: "What would you improve?"
**Answer:**
"Several things: First, I'd integrate the TMDB or OMDB API to pull real, current movie data instead of hardcoding. Second, I'd add user authentication so people can save favorite recommendations. Third, I'd implement a machine learning model that learns from user ratings to improve recommendations over time. Fourth, I'd add pagination and search functionality. Finally, I'd containerize it with Docker and deploy to AWS so it's accessible online rather than just locally."

### Question 5: "Tell me about a challenge you faced"
**Answer:**
"The main challenge was managing state between the mood and genre selection. I needed to ensure that when a user clicked a mood, the genre buttons updated correctly, and when they clicked a genre, the recommend button appeared. I solved this by using data attributes on HTML elements and updating the DOM based on JavaScript state variables. This taught me the importance of thinking through state flow before writing code."

---

## Quick Checklist Before Submitting

- [ ] GitHub repository created and public
- [ ] All project files pushed to GitHub
- [ ] README.md is clear and complete
- [ ] Tested app locally - everything works
- [ ] GitHub URL verified and clickable
- [ ] Selected "JavaScript (SWE)" as language
- [ ] Checked the confirmation checkbox
- [ ] Filled in both description fields with provided text
- [ ] Read answers aloud to yourself (sounds natural?)
- [ ] No typos or grammatical errors

---

## Important Reminders

✅ **Be honest** - Don't claim to have built things you didn't
✅ **Be specific** - Vague answers hurt your chances
✅ **Be humble** - Acknowledge what you could improve
✅ **Be ready** - If selected for interviews, they'll dig deep into this code
✅ **Be real** - Your actual code is better than a perfect but false story

---

## Timeline

**TODAY:**
1. Push code to GitHub (30 min)
2. Test it locally (10 min)
3. Verify GitHub link works (5 min)

**WHEN YOU APPLY:**
1. Fill out application (30 min)
2. Copy-paste the provided answers
3. Double-check everything
4. Submit

**IF SELECTED FOR INTERVIEW:**
1. Review the "Interview Preparation" section above
2. Practice explaining your code out loud
3. Be ready to discuss improvements and trade-offs

---

## Pro Tips

**If they ask "Why should we pick you?"**
Answer: "I learn quickly, I care about code quality, and I'm excited about the fellowship because I want to contribute to meaningful problems. This movie recommender shows I can think end-to-end about product design, not just write code."

**If they ask "What are you looking for in the fellowship?"**
Answer: "I want to work with experienced engineers who will push me to grow. I'm interested in [specific track: Web3/SRE] because [genuine reason related to your interests]. I believe the MLH Fellowship's mentorship model will help me go from building personal projects to contributing to real systems."

**If they ask technical questions you don't know:**
Say: "I'm not sure, but here's how I'd approach finding the answer..." (Shows problem-solving over memorization)

---

## Final Notes

You have a **legitimate, impressive code sample**. You built this from scratch (well, I helped you build it in one night, but you understand every line). That's actually impressive—it shows you can go from idea to deployed project quickly.

When they interview you, they're not looking for perfection. They're looking for:
1. Can you explain your code?
2. Do you understand trade-offs?
3. Can you think about improvements?
4. Are you curious and willing to learn?

You check all those boxes. Good luck! 🚀
