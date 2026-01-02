let selectedMood = null;
let selectedGenre = null;

// Fetch available moods and genres
async function initializeMoods() {
    try {
        const response = await fetch('/api/moods');
        const data = await response.json();
        window.moodGenreMap = data.genres;
    } catch (error) {
        console.error('Error loading moods:', error);
    }
}

// Handle mood selection
document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all mood buttons
        document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        selectedMood = this.dataset.mood;
        
        // Show genre selection
        showGenreSelection();
    });
});

// Show genre selection based on mood
function showGenreSelection() {
    const genreQuestion = document.getElementById('genreQuestion');
    const genreContainer = document.getElementById('genreContainer');
    const recommendBtn = document.getElementById('recommendBtn');
    
    genreQuestion.style.display = 'block';
    
    // Get genres for selected mood
    const genres = window.moodGenreMap[selectedMood] || [];
    
    // Clear previous genre buttons
    genreContainer.innerHTML = '';
    
    // Create genre buttons
    genres.forEach(genre => {
        const btn = document.createElement('button');
        btn.className = 'genre-btn';
        btn.textContent = genre.charAt(0).toUpperCase() + genre.slice(1);
        btn.dataset.genre = genre;
        
        btn.addEventListener('click', function() {
            // Remove active class from all genre buttons
            document.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            selectedGenre = this.dataset.genre;
            
            // Show recommend button
            recommendBtn.style.display = 'block';
        });
        
        genreContainer.appendChild(btn);
    });
}

// Handle recommendation
document.getElementById('recommendBtn').addEventListener('click', async function() {
    if (!selectedMood || !selectedGenre) {
        alert('Please select both mood and genre');
        return;
    }
    
    this.classList.add('loading');
    this.textContent = 'Getting recommendation...';
    
    try {
        const response = await fetch('/api/recommend', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                mood: selectedMood,
                genre: selectedGenre
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to get recommendation');
        }
        
        const data = await response.json();
        displayRecommendation(data);
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to get recommendation. Please try again.');
    } finally {
        this.classList.remove('loading');
        this.textContent = 'Get Movie Recommendation';
    }
});

// Display recommendation
function displayRecommendation(data) {
    const resultSection = document.getElementById('resultSection');
    const movieTitle = document.getElementById('movieTitle');
    const movieYear = document.getElementById('movieYear');
    const movieRating = document.getElementById('movieRating');
    const movieDescription = document.getElementById('movieDescription');
    const moodDisplay = document.getElementById('moodDisplay');
    const genreDisplay = document.getElementById('genreDisplay');
    
    const movie = data.movie;
    
    movieTitle.textContent = movie.title;
    movieYear.textContent = `Year: ${movie.year}`;
    movieRating.textContent = `⭐ ${movie.rating}`;
    movieDescription.textContent = movie.description;
    moodDisplay.textContent = data.mood.charAt(0).toUpperCase() + data.mood.slice(1);
    genreDisplay.textContent = data.genre.charAt(0).toUpperCase() + data.genre.slice(1);
    
    // Hide quiz and show result
    document.querySelector('.quiz-section').style.display = 'none';
    resultSection.style.display = 'block';
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeMoods);
