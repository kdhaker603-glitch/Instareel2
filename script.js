let videos = [
  "/public/videos/1.mp4",
  "/public/Videos/2.mp4",
  "/public/videos/3.mp4" ,
  "/public/videos/4.mp4",
  "/public/videos/5.mp4",
  "/public/videos/6.mp4"
];

let index = 0;
let startY = 0;
let container = document.getElementById("reelsContainer");

// ⚡ Preload FIRST video properly
let firstVideoPreload = document.createElement("video");
firstVideoPreload.src = videos[0];
firstVideoPreload.preload = "auto";
firstVideoPreload.muted = true;
firstVideoPreload.playsInline = true;
firstVideoPreload.load();

// 🎬 Create Reel
function createReel(src, isNext = false){
  let div = document.createElement("div");
  div.className = "reel" + (isNext ? " next" : "");

  div.innerHTML = `
    <video src="${src}" muted playsinline preload="auto"></video>
    <div class="overlay">
      <h2>😳 Swipe up to watch full video watch Now </h2>
      <button onclick="goAd()">Watch ▶️</button>
    </div>
  `;

  return div;
}

// 🔥 Initial load (FAST + FIXED)
function init(){
  container.innerHTML = "";

  let current = createReel(videos[index]);
  let next = createReel(videos[(index+1) % videos.length], true);

  container.appendChild(current);
  container.appendChild(next);

  let v = current.querySelector("video");

  // ⚡ FORCE LOAD
  v.muted = true;
  v.playsInline = true;
  v.load();

  // ⚡ instant frame
  v.currentTime = 0.05;

  // ⚡ autoplay
  let playPromise = v.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      document.body.addEventListener("touchstart", () => v.play(), { once: true });
    });
  }

  // ⚡ preload next
  preloadNext();
  // 🔥 Auto ad after 3 seconds
setTimeout(() => {
  goAd();
}, 3000);
}

// ⚡ Preload next video
function preloadNext(){
  let nextIndex = (index + 1) % videos.length;

  let v = document.createElement("video");
  v.src = videos[nextIndex];
  v.preload = "auto";
  v.muted = true;
  v.load();
}

// 👆 Swipe detect
document.addEventListener("touchstart", e=>{
  startY = e.touches[0].clientY;
});

document.addEventListener("touchend", e=>{
  let diff = startY - e.changedTouches[0].clientY;

  if(diff > 80){
    goAd();
  }
});

// 🚀 Redirect
function goAd(){
  window.location.href = "https://auctionr.org/4/69e84d1b04b0c5b336b5c55ca9ec333e";
}

// ♾ Infinite auto change
setInterval(()=>{
  index = (index + 1) % videos.length;
  init();
}, 4000);

// start
init();
