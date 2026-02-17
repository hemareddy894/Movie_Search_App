// ===== API Configuration =====
const TMDB_API_KEY = 'd4130f7578c9bddae215ec58ea4575b3'; // Your TMDb API key
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY'; // Optional - YouTube API key

// ===== DOM Elements =====
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchSuggestions = document.getElementById('searchSuggestions');
const movieDetails = document.getElementById('movieDetails');
const loading = document.getElementById('loading');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

// ===== Theme Toggle =====
let currentTheme = 'dark';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', currentTheme);
    themeToggle.querySelector('.theme-icon').textContent = currentTheme === 'dark' ? '🌙' : '☀️';
});

// ===== Search Functionality =====
let searchTimeout;

// Real-time search suggestions
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const query = e.target.value.trim();
    
    if (query.length < 2) {
        searchSuggestions.style.display = 'none';
        return;
    }
    
    searchTimeout = setTimeout(() => {
        fetchSearchSuggestions(query);
    }, 500);
});

// Search button click
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        searchSuggestions.style.display = 'none';
        fetchSearchSuggestions(query, true);
    }
});

// Enter key search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// ===== Fetch Search Suggestions =====
async function fetchSearchSuggestions(query, selectFirst = false) {
    if (TMDB_API_KEY === 'YOUR_TMDB_API_KEY') {
        alert('⚠️ Please add your TMDb API key in script.js file!\n\nGet it from: https://www.themoviedb.org/settings/api');
        return;
    }
    
    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&include_adult=false`
        );
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (selectFirst && data.results && data.results.length > 0) {
            loadMovieDetails(data.results[0].id);
        } else if (data.results) {
            displaySearchSuggestions(data.results);
        }
    } catch (error) {
        console.error('Error fetching suggestions:', error);
        alert('Failed to search movies. Please check your API key and internet connection.');
    }
}

// ===== Display Search Suggestions =====
function displaySearchSuggestions(movies) {
    if (movies.length === 0) {
        searchSuggestions.style.display = 'none';
        return;
    }
    
    searchSuggestions.innerHTML = movies.slice(0, 8).map(movie => `
        <div class="suggestion-item" onclick="loadMovieDetails(${movie.id})">
            <img src="${movie.poster_path ? TMDB_IMAGE_BASE + '/w92' + movie.poster_path : 'https://via.placeholder.com/92x138?text=No+Image'}" 
                 alt="${movie.title}">
            <div class="suggestion-info">
                <h4>${movie.title}</h4>
                <p>${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'} • ⭐ ${movie.vote_average.toFixed(1)}</p>
            </div>
        </div>
    `).join('');
    
    searchSuggestions.style.display = 'block';
}

// ===== Load Movie Details =====
async function loadMovieDetails(movieId) {
    showLoading(true);
    searchSuggestions.style.display = 'none';
    
    try {
        // Fetch movie details
        const movieResponse = await fetch(
            `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&append_to_response=credits,videos,images,similar`
        );
        const movie = await movieResponse.json();
        
        // Display movie details
        displayMovieDetails(movie);
        
        // Fetch and display trailer
        displayTrailer(movie.videos.results);
        
        // Display cast
        displayCast(movie.credits.cast);
        
        // Display crew
        displayCrew(movie.credits.crew);
        
        // Display images
        displayImages(movie.images.backdrops);
        
        // Display similar movies
        displaySimilarMovies(movie.similar.results);
        
        // Show movie details section
        movieDetails.style.display = 'block';
        movieDetails.scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error loading movie details:', error);
        alert('Failed to load movie details. Please check your API key and try again.');
    } finally {
        showLoading(false);
    }
}

// ===== Display Movie Details =====
function displayMovieDetails(movie) {
    // Backdrop
    document.getElementById('backdropImg').src = movie.backdrop_path 
        ? `${TMDB_IMAGE_BASE}/original${movie.backdrop_path}` 
        : 'https://via.placeholder.com/1920x1080?text=No+Backdrop';
    
    // Poster
    document.getElementById('posterImg').src = movie.poster_path 
        ? `${TMDB_IMAGE_BASE}/w500${movie.poster_path}` 
        : 'https://via.placeholder.com/500x750?text=No+Poster';
    
    // Title and tagline
    document.getElementById('movieTitle').textContent = movie.title;
    document.getElementById('movieTagline').textContent = movie.tagline || '';
    
    // Meta information
    document.getElementById('releaseDate').textContent = movie.release_date 
        ? new Date(movie.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : 'N/A';
    document.getElementById('runtime').textContent = movie.runtime 
        ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` 
        : 'N/A';
    document.getElementById('language').textContent = movie.original_language.toUpperCase();
    
    // Rating
    const rating = movie.vote_average.toFixed(1);
    const ratingPercent = (movie.vote_average * 10) + '%';
    document.getElementById('ratingValue').textContent = rating;
    document.getElementById('ratingCircle').style.setProperty('--rating-percent', ratingPercent);
    
    // Genres
    const genresHTML = movie.genres.map(genre => 
        `<span class="genre-tag">${genre.name}</span>`
    ).join('');
    document.getElementById('genres').innerHTML = genresHTML;
    
    // Overview
    document.getElementById('movieOverview').textContent = movie.overview || 'No overview available.';
    
    // Budget and Revenue
    document.getElementById('budget').textContent = movie.budget 
        ? '$' + movie.budget.toLocaleString() 
        : 'N/A';
    document.getElementById('revenue').textContent = movie.revenue 
        ? '$' + movie.revenue.toLocaleString() 
        : 'N/A';
}

// ===== Display Trailer =====
function displayTrailer(videos) {
    const trailerSection = document.getElementById('trailerSection');
    const trailerPlayer = document.getElementById('trailerPlayer');
    
    // Find official trailer or teaser
    const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube') 
                 || videos.find(v => v.type === 'Teaser' && v.site === 'YouTube')
                 || videos.find(v => v.site === 'YouTube');
    
    if (trailer) {
        trailerPlayer.innerHTML = `
            <iframe 
                src="https://www.youtube.com/embed/${trailer.key}?rel=0" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
        trailerSection.style.display = 'block';
        
        // More trailers button
        document.getElementById('moreTrailersBtn').onclick = () => {
            showAllTrailers(videos);
        };
    } else {
        trailerSection.style.display = 'none';
    }
}

// ===== Show All Trailers in Modal =====
function showAllTrailers(videos) {
    const youtubeVideos = videos.filter(v => v.site === 'YouTube');
    
    if (youtubeVideos.length === 0) return;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = youtubeVideos.map(video => `
        <div style="margin-bottom: 30px;">
            <h3 style="margin-bottom: 10px;">${video.name}</h3>
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 15px;">
                <iframe 
                    src="https://www.youtube.com/embed/${video.key}?rel=0" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
                </iframe>
            </div>
        </div>
    `).join('');
    
    document.getElementById('modalTitle').textContent = 'All Trailers & Videos';
    modal.style.display = 'block';
}

// ===== Display Cast =====
function displayCast(cast) {
    const castSection = document.getElementById('castSection');
    const castGrid = document.getElementById('castGrid');
    
    if (cast.length === 0) {
        castSection.style.display = 'none';
        return;
    }
    
    // Identify roles based on character names and order
    const getRoleBadge = (character, order) => {
        const charLower = (character || '').toLowerCase();
        if (order === 0) return '<span class="role-badge hero">🌟 Lead</span>';
        if (order === 1 && (charLower.includes('female') || charLower.includes('woman') || charLower.includes('girl'))) {
            return '<span class="role-badge heroine">💫 Lead</span>';
        }
        if (charLower.includes('villain') || charLower.includes('antagonist') || charLower.includes('enemy')) {
            return '<span class="role-badge villain">⚡ Villain</span>';
        }
        if (order < 5) return '<span class="role-badge supporting">⭐ Main Cast</span>';
        return '';
    };
    
    // Show top 12 cast members
    const topCast = cast.slice(0, 12);
    castGrid.innerHTML = topCast.map((person, index) => `
        <div class="cast-card">
            <img src="${person.profile_path ? TMDB_IMAGE_BASE + '/w185' + person.profile_path : 'https://via.placeholder.com/185x278?text=No+Image'}" 
                 alt="${person.name}">
            <div class="cast-info">
                ${getRoleBadge(person.character, index)}
                <div class="cast-name">${person.name}</div>
                <div class="cast-character">${person.character || 'Unknown'}</div>
            </div>
        </div>
    `).join('');
    
    castSection.style.display = 'block';
    
    // More cast button
    document.getElementById('moreCastBtn').onclick = () => {
        showFullCast(cast);
    };
}

// ===== Show Full Cast in Modal =====
function showFullCast(cast) {
    const modalBody = document.getElementById('modalBody');
    
    const getRoleBadge = (character, order) => {
        const charLower = (character || '').toLowerCase();
        if (order === 0) return '<span class="role-badge hero">🌟 Lead</span>';
        if (order === 1) return '<span class="role-badge heroine">💫 Lead</span>';
        if (charLower.includes('villain') || charLower.includes('antagonist')) {
            return '<span class="role-badge villain">⚡ Villain</span>';
        }
        if (order < 5) return '<span class="role-badge supporting">⭐ Main Cast</span>';
        return '';
    };
    
    modalBody.innerHTML = cast.map((person, index) => `
        <div class="cast-card">
            <img src="${person.profile_path ? TMDB_IMAGE_BASE + '/w185' + person.profile_path : 'https://via.placeholder.com/185x278?text=No+Image'}" 
                 alt="${person.name}">
            <div class="cast-info">
                ${getRoleBadge(person.character, index)}
                <div class="cast-name">${person.name}</div>
                <div class="cast-character">${person.character || 'Unknown'}</div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('modalTitle').textContent = 'Full Cast';
    modal.style.display = 'block';
}

// ===== Display Crew =====
function displayCrew(crew) {
    const crewSection = document.getElementById('crewSection');
    const crewGrid = document.getElementById('crewGrid');
    
    // Filter important crew members (Director, Producer, Writer, etc.)
    const importantJobs = ['Director', 'Producer', 'Executive Producer', 'Screenplay', 'Writer', 'Story', 'Director of Photography', 'Original Music Composer'];
    const importantCrew = crew.filter(person => importantJobs.includes(person.job));
    
    if (importantCrew.length === 0) {
        crewSection.style.display = 'none';
        return;
    }
    
    crewGrid.innerHTML = importantCrew.slice(0, 8).map(person => `
        <div class="crew-card">
            <img src="${person.profile_path ? TMDB_IMAGE_BASE + '/w185' + person.profile_path : 'https://via.placeholder.com/185x278?text=No+Image'}" 
                 alt="${person.name}">
            <div class="crew-info">
                <div class="crew-name">${person.name}</div>
                <div class="crew-job">${person.job}</div>
            </div>
        </div>
    `).join('');
    
    crewSection.style.display = 'block';
}

// ===== Display Images Gallery =====
function displayImages(images) {
    const imagesSection = document.getElementById('imagesSection');
    const imagesGallery = document.getElementById('imagesGallery');
    
    if (images.length === 0) {
        imagesSection.style.display = 'none';
        return;
    }
    
    // Show top 9 images
    const topImages = images.slice(0, 9);
    imagesGallery.innerHTML = topImages.map(image => `
        <div class="gallery-item" onclick="openImageModal('${TMDB_IMAGE_BASE}/original${image.file_path}')">
            <img src="${TMDB_IMAGE_BASE}/w500${image.file_path}" alt="Movie Image">
        </div>
    `).join('');
    
    imagesSection.style.display = 'block';
    
    // More images button
    document.getElementById('moreImagesBtn').onclick = () => {
        showAllImages(images);
    };
}

// ===== Open Image in Modal =====
function openImageModal(imageUrl) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <img src="${imageUrl}" style="width: 100%; border-radius: 15px;" alt="Full Image">
    `;
    document.getElementById('modalTitle').textContent = 'Image Preview';
    modal.style.display = 'block';
}

// ===== Show All Images in Modal =====
function showAllImages(images) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = images.map(image => `
        <div class="gallery-item" onclick="openImageModal('${TMDB_IMAGE_BASE}/original${image.file_path}')">
            <img src="${TMDB_IMAGE_BASE}/w500${image.file_path}" alt="Movie Image">
        </div>
    `).join('');
    
    document.getElementById('modalTitle').textContent = 'All Images';
    modal.style.display = 'block';
}

// ===== Display Similar Movies =====
function displaySimilarMovies(movies) {
    const similarSection = document.getElementById('similarSection');
    const similarMovies = document.getElementById('similarMovies');
    
    if (movies.length === 0) {
        similarSection.style.display = 'none';
        return;
    }
    
    similarMovies.innerHTML = movies.slice(0, 15).map(movie => `
        <div class="similar-card" onclick="loadMovieDetails(${movie.id})">
            <img src="${movie.poster_path ? TMDB_IMAGE_BASE + '/w342' + movie.poster_path : 'https://via.placeholder.com/342x513?text=No+Image'}" 
                 alt="${movie.title}">
            <div class="similar-info">
                <div class="similar-title">${movie.title}</div>
                <div class="similar-rating">⭐ ${movie.vote_average.toFixed(1)}</div>
            </div>
        </div>
    `).join('');
    
    similarSection.style.display = 'block';
}

// ===== Modal Close =====
modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ===== Loading Spinner =====
function showLoading(show) {
    loading.style.display = show ? 'flex' : 'none';
}

// ===== Close suggestions when clicking outside =====
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
        searchSuggestions.style.display = 'none';
    }
});

// ===== Initial Message =====
console.log('%c🎬 Movie Explorer App', 'font-size: 20px; font-weight: bold; color: #00d9ff;');
console.log('%cPlease add your API keys:', 'font-size: 14px; color: #ff00ff;');
console.log('1. TMDb API Key: https://www.themoviedb.org/settings/api');
console.log('2. YouTube API Key: https://console.cloud.google.com/');
console.log('%cReplace the API keys in script.js file', 'font-size: 12px; color: #00d9ff;');
