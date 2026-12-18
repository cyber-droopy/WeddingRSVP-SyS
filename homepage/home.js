const video = document.getElementById("introVideo");
const hero = document.querySelector(".hero");
const showPhoto = () => hero.classList.add("finished");

video.addEventListener("ended", showPhoto);
// Fallbacks: video missing, or autoplay blocked (e.g. iPhone Low Power Mode)
video.querySelector("source").addEventListener("error", showPhoto);
video.play().catch(showPhoto);

const wedding = new Date("2027-04-24T14:00:00+02:00");
function tick() {
  const s = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
  const values = { days: s / 86400, hours: (s % 86400) / 3600, mins: (s % 3600) / 60, secs: s % 60 };
  for (const [id, v] of Object.entries(values)) document.getElementById(id).textContent = Math.floor(v);
}
tick();
setInterval(tick, 1000);
