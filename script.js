// MONU SYNC V1.0 - Phase 1 UI
const $ = id => document.getElementById(id);
const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");

function showScreen(id) {
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  navItems.forEach(n => n.classList.toggle("selected", n.dataset.screen === id));
  window.scrollTo({top:0, behavior:"smooth"});
}
navItems.forEach(n => n.addEventListener("click", () => showScreen(n.dataset.screen)));
document.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", () => showScreen("homeScreen")));
$("settingsBtn").addEventListener("click", () => showScreen("settingsScreen"));

let toastTimer;
function showToast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

let roomCode = "";
let roomActive = false;
function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({length:6}, () => chars[Math.floor(Math.random()*chars.length)]).join("");
}
$("createBtn").addEventListener("click", () => {
  roomCode = generateRoomCode();
  roomActive = true;
  $("roomCode").textContent = roomCode;
  showScreen("hostScreen");
  showToast("Demo room created. Server connection is not active yet.");
});
$("copyCode").addEventListener("click", async () => {
  if (!roomCode) return;
  try {
    await navigator.clipboard.writeText(roomCode);
    showToast("Room code copied!");
  } catch {
    showToast("Room code: " + roomCode);
  }
});
$("joinBtn").addEventListener("click", () => showScreen("joinScreen"));
$("connectBtn").addEventListener("click", () => {
  const code = $("joinCode").value.trim().toUpperCase();
  const name = $("deviceName").value.trim();
  if (!name) return showToast("Enter your device name first.");
  if (name.length > 24) return showToast("Device name is too long.");
  if (code.length !== 6) return showToast("Enter a valid 6-character room code.");
  showToast("Demo only: real room connection is coming in Phase 2–3.");
});

const audio = $("audioPlayer");
let selectedFile = null;
let audioURL = null;
$("musicInput").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("audio/")) return showToast("Please select an audio file.");
  selectedFile = file;
  if (audioURL) URL.revokeObjectURL(audioURL);
  audioURL = URL.createObjectURL(file);
  audio.src = audioURL;
  audio.load();
  $("songName").textContent = file.name;
  $("songStatus").textContent = "Music ready to play on this phone";
  $("playBtn").textContent = "▶";
  showToast("Music loaded successfully!");
});
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return Math.floor(seconds/60) + ":" + String(Math.floor(seconds%60)).padStart(2,"0");
}
$("playBtn").addEventListener("click", async () => {
  if (!selectedFile) return showToast("First select a song!");
  if (audio.paused) {
    try {
      await audio.play();
      $("playBtn").textContent = "Ⅱ";
      $("songStatus").textContent = "Playing on this phone only";
    } catch { showToast("Unable to play this audio file."); }
  } else {
    audio.pause();
    $("playBtn").textContent = "▶";
    $("songStatus").textContent = "Music paused";
  }
});
audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration)) return;
  $("progress").value = audio.currentTime/audio.duration*100;
  $("currentTime").textContent = formatTime(audio.currentTime);
  $("duration").textContent = formatTime(audio.duration);
});
audio.addEventListener("loadedmetadata", () => $("duration").textContent = formatTime(audio.duration));
audio.addEventListener("ended", () => {
  $("playBtn").textContent = "▶";
  $("songStatus").textContent = "Song finished";
});
$("progress").addEventListener("input", e => {
  if (Number.isFinite(audio.duration)) audio.currentTime = Number(e.target.value)/100*audio.duration;
});
$("prevBtn").addEventListener("click", () => {
  if (!selectedFile) return showToast("Select music first!");
  audio.currentTime = 0;
});
$("nextBtn").addEventListener("click", () => showToast("Playlist is planned for a later version."));

$("endRoom").addEventListener("click", () => {
  if (!roomActive) return showToast("No active demo room.");
  if (!confirm("End this demo session?")) return;
  roomActive = false;
  roomCode = "";
  audio.pause();
  audio.currentTime = 0;
  $("playBtn").textContent = "▶";
  $("songStatus").textContent = "Choose a song to begin";
  $("songName").textContent = "No Song Selected";
  $("progress").value = 0;
  $("currentTime").textContent = "0:00";
  $("duration").textContent = "0:00";
  selectedFile = null;
  if (audioURL) URL.revokeObjectURL(audioURL);
  audioURL = null;
  audio.removeAttribute("src");
  audio.load();
  $("musicInput").value = "";
  showScreen("homeScreen");
  showToast("Demo session ended.");
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.log("SW registration:", err));
  });
}
showScreen("homeScreen");
console.log("MONU SYNC V1.0 - Phase 1 UI loaded");
