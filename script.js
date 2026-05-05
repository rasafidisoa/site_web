// Audio Player
const audio = document.getElementById("somambisamby-audio");
const playBtn = document.getElementById("play-pause");
const seek = document.getElementById("seek");
const time = document.getElementById("time");
const volume = document.getElementById("volume");

function updatePlayButton() {
  playBtn.textContent = audio.paused ? "▶ Play" : "⏸ Pause";
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(err => console.error("Audio error:", err));
  } else {
    audio.pause();
  }
  updatePlayButton();
});

// Update progress bar & time
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    const progress = (audio.currentTime / audio.duration) * 100;
    seek.value = progress || 0;
    time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
  }
});

// Seek control
seek.addEventListener("input", () => {
  if (!isNaN(audio.duration)) {
    audio.currentTime = (seek.value / 100) * audio.duration;
  }
});

// Volume control
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// Keyboard shortcuts
document.addEventListener("keydown", e => {
  if (e.code === "Space") {
    e.preventDefault();
    playBtn.click();
  } else if (e.code === "ArrowRight") {
    audio.currentTime = Math.min(audio.currentTime + 5, audio.duration);
  } else if (e.code === "ArrowLeft") {
    audio.currentTime = Math.max(audio.currentTime - 5, 0);
  }
});

// Format time helper
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min.toString().padStart(2,"0")}:${sec.toString().padStart(2,"0")}`;
}

// Fade-in Gallery Images
const images = document.querySelectorAll(".gallery img");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // tsy averina intsony rehefa hita
    }
  });
});
images.forEach(img => observer.observe(img));

// Dark Mode Toggle
const toggleBtn = document.getElementById("dark-toggle");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.textContent = document.body.classList.contains("dark")
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
  });
}
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    const progress = (audio.currentTime / audio.duration) * 100;
    seek.value = progress || 0;

    // Manova ny background gradient arakaraka ny progress
    seek.style.background = `linear-gradient(90deg, #ff6a00 ${progress}%, #ccc ${progress}%)`;

    time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
  }
});
