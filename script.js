
    // Player state
let isPlaying = false;
let currentProgress = 30;
let currentVolume = 70;

// Elements
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const volumeSlider = document.getElementById('volumeSlider');
const volumeLevel = document.getElementById('volumeLevel');
const currentTimeEl = document.getElementById('currentTime');
const container = document.querySelector('.player-container');
const playlistBtn = document.getElementById('playlistBtn');

    // Play/Pause functionality
    playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
playBtn.textContent = isPlaying ? '⏸️' : '▶️';
container.classList.toggle('paused', !isPlaying);

if (isPlaying) {
    simulatePlayback();
        } else {
    clearInterval(playbackInterval);
        }
    });

// Simulate playback progress
let playbackInterval;
function simulatePlayback() {
    clearInterval(playbackInterval);
if (isPlaying) {
    playbackInterval = setInterval(() => {
        currentProgress += 0.5;
        if (currentProgress >= 100) {
            currentProgress = 0;
            nextTrack();
        }
        updateProgress();
    }, 500);
        }
    }

function updateProgress() {
    progress.style.width = currentProgress + '%';
const currentSeconds = Math.floor((currentProgress / 100) * 272);
const minutes = Math.floor(currentSeconds / 60);
const seconds = currentSeconds % 60;
currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    // Progress bar click
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
const percent = ((e.clientX - rect.left) / rect.width) * 100;
currentProgress = Math.max(0, Math.min(100, percent));
updateProgress();
    });

    // Volume control
    volumeSlider.addEventListener('click', (e) => {
        const rect = volumeSlider.getBoundingClientRect();
const percent = ((e.clientX - rect.left) / rect.width) * 100;
currentVolume = Math.max(0, Math.min(100, percent));
volumeLevel.style.width = currentVolume + '%';
    });

    // Previous track
    prevBtn.addEventListener('click', () => {
    currentProgress = 0;
updateProgress();
prevBtn.style.transform = 'scale(0.9)';
        setTimeout(() => prevBtn.style.transform = '', 100);
    });

    // Next track
    nextBtn.addEventListener('click', () => {
    nextTrack();
    });

function nextTrack() {
    currentProgress = 0;
updateProgress();
nextBtn.style.transform = 'scale(0.9)';
        setTimeout(() => nextBtn.style.transform = '', 100);
    }

    // Playlist button
    playlistBtn.addEventListener('click', () => {
    playlistBtn.style.transform = 'scale(0.98)';
        setTimeout(() => playlistBtn.style.transform = '', 100);
alert('Playlist feature coming soon!');
    });

// Initialize
updateProgress();
volumeLevel.style.width = currentVolume + '%';
container.classList.add('paused');