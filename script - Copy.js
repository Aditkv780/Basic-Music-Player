// Sample playlist - use your own local mp3 file URLs or valid online URLs!
const songs = [
  {
    title: "Song One",
    artist: "Artist A",
    src: "song1.mp3",
    duration: "3:45"
  },
  {
    title: "Song Two",
    artist: "Artist B",
    src: "song2.mp3",
    duration: "2:58"
  },
  {
    title: "Song Three",
    artist: "Artist C",
    src: "song3.mp3",
    duration: "4:10"
  }
];

let currentSong = 0;
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const duration = document.getElementById('duration');
const currentTimeEl = document.getElementById('current-time');
const progress = document.getElementById('progress');
const volume = document.getElementById('volume');
const playlist = document.getElementById('playlist');

function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  title.textContent = song.title;
  artist.textContent = song.artist;
  duration.textContent = song.duration;
  updatePlaylistHighlight(index);
}

function playSong() {
  audio.play();
  playBtn.style.display = "none";
  pauseBtn.style.display = "inline";
}

function pauseSong() {
  audio.pause();
  playBtn.style.display = "inline";
  pauseBtn.style.display = "none";
}

playBtn.onclick = playSong;
pauseBtn.onclick = pauseSong;

prevBtn.onclick = () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  playSong();
};
nextBtn.onclick = () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  playSong();
};

audio.onloadedmetadata = () => {
  progress.max = Math.floor(audio.duration);
  duration.textContent = formatTime(audio.duration);
};
audio.ontimeupdate = () => {
  progress.value = Math.floor(audio.currentTime);
  currentTimeEl.textContent = formatTime(audio.currentTime);
};
progress.oninput = () => {
  audio.currentTime = progress.value;
};
volume.oninput = () => {
  audio.volume = volume.value;
};

// Autoplay next song
audio.onended = () => {
  nextBtn.click();
};

// Helper to format seconds to mm:ss
function formatTime(s) {
  const m = Math.floor(s/60) || 0, sec = Math.floor(s%60) || 0;
  return m + ":" + (sec<10?"0":"") + sec;
}

// Playlist UI
function updatePlaylist() {
  playlist.innerHTML = "";
  songs.forEach((song,i)=>{
    const li = document.createElement('li');
    li.textContent = song.title + " - " + song.artist;
    li.onclick = () => {
      currentSong = i;
      loadSong(currentSong);
      playSong();
    };
    playlist.appendChild(li);
  });
}
function updatePlaylistHighlight(index) {
  [...playlist.children].forEach((li,i)=>{
    li.classList.toggle('active', i===index);
  });
}

// Initial setup
updatePlaylist();
loadSong(currentSong);

