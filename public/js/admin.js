let tokenPassword = "";
let trackList = [];
let currentTrackIndex = 0;

// FUNGSI UTAMA UNTUK TOMBOL STUDIO MODE (YANG SEMPAT HILANG)
function toggleAdminPanel() {
  const adminInputs = document.getElementById('admin-inputs');
  adminInputs.classList.toggle('hidden');
}

// Setup Playlist saat halaman dimuat
window.addEventListener('DOMContentLoaded', () => {
  const rawUrls = document.getElementById('input-bgm-url').value;
  parseTracks(rawUrls);
});

function parseTracks(rawUrls) {
  if (!rawUrls || rawUrls.trim() === "") {
    trackList = [];
    document.getElementById('track-title-display').innerText = "No Soundtrack Loaded";
    return;
  }
  trackList = rawUrls.split(',').map(url => url.trim());
  currentTrackIndex = 0;
  setupAudioSource();
}

function setupAudioSource() {
  if (trackList.length > 0) {
    const audio = document.getElementById('bgm-audio');
    audio.src = trackList[currentTrackIndex];
    const fileName = trackList[currentTrackIndex].substring(trackList[currentTrackIndex].lastIndexOf('/') + 1);
    document.getElementById('track-title-display').innerText = decodeURIComponent(fileName) || `Track ${currentTrackIndex + 1}`;
  }
}

function toggleMusic() {
  const audio = document.getElementById('bgm-audio');
  const btn = document.getElementById('btn-play-bgm');
  if (trackList.length === 0) {
    alert("Silakan masukkan link musik .mp3 di Studio Mode!");
    return;
  }
  if (audio.paused) {
    audio.play().catch(e => alert("Gagal memutar audio, pastikan direct link .mp3 valid!"));
    btn.innerText = "Pause";
  } else {
    audio.pause();
    btn.innerText = "Play";
  }
}

function nextTrack() {
  if (trackList.length <= 1) return;
  currentTrackIndex = (currentTrackIndex + 1) % trackList.length;
  const wasPlaying = !document.getElementById('bgm-audio').paused;
  setupAudioSource();
  if (wasPlaying) document.getElementById('bgm-audio').play();
}

function prevTrack() {
  if (trackList.length <= 1) return;
  currentTrackIndex = (currentTrackIndex - 1 + trackList.length) % trackList.length;
  const wasPlaying = !document.getElementById('bgm-audio').paused;
  setupAudioSource();
  if (wasPlaying) document.getElementById('bgm-audio').play();
}

function previewImage(event) {
  const reader = new FileReader();
  reader.onload = function() { document.getElementById('profile-avatar').src = reader.result; };
  if(event.target.files[0]) reader.readAsDataURL(event.target.files[0]);
}

function verifyAdmin() {
  const pass = document.getElementById('admin-pass').value;
  if (pass === "shiina123") {
    tokenPassword = pass;
    alert('Studio Access Granted!');
    document.querySelectorAll('.editable').forEach(el => el.setAttribute('contenteditable', 'true'));
    document.querySelectorAll('.id-admin-fields').forEach(el => el.classList.remove('hidden'));
    document.getElementById('btn-save').classList.remove('hidden');
  } else {
    alert('Access Denied!');
  }
}

async function saveChanges() {
  const updatedData = {
    name: document.getElementById('profile-name').innerText,
    role: document.getElementById('profile-role').innerText,
    avatarUrl: document.getElementById('profile-avatar').src,
    bgmUrl: document.getElementById('input-bgm-url').value,
    bio: document.getElementById('profile-bio').innerText,
    socials: { 
      instagram: document.getElementById('input-ig').value, 
      tiktok: document.getElementById('input-tiktok').value,
      whatsapp: document.getElementById('input-wa').value,
      facebook: document.getElementById('input-fb').value,
      linkedin: document.getElementById('input-linkedin').value
    }
  };

  const response = await fetch('/api/admin/update', { 
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify({ password: tokenPassword, data: updatedData }) 
  });
  
  if (response.ok) { 
    alert('Studio Layout Committed Perfectly!'); 
    window.location.reload(); 
  }
}
