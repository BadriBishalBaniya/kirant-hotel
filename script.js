// Preloader
const preloader = document.getElementById("preloader");
const counter = document.getElementById("counter");
let percent = 0;

const loadingTimer = setInterval(function () {
  percent++;
  counter.textContent = percent + "%";

  if (percent === 100) {
    clearInterval(loadingTimer);
    preloader.classList.add("hide");
    document.body.classList.remove("loading");
  }
}, 25);


// Music Button
const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");
const music = document.getElementById("bgm");
const ICON_URL = "https://kirant.webxnepal.com/icons/";

musicBtn.addEventListener("click", function () {
  if (music.paused) {
    music.play();
    musicIcon.src = ICON_URL + "volume.png";
  } else {
    music.pause();
    musicIcon.src = ICON_URL + "mute.png";
  }
});


// Menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
  menuBtn.classList.toggle("open");
});

menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("open");
    menuBtn.classList.remove("open");
  });
});


// Room Slider
const roomImages = document.querySelectorAll(".room-img");
const roomName = document.getElementById("room-name");
const dots = document.querySelectorAll(".dots span");
let roomIndex = 0;

function showRoom(index) {
  roomImages[roomIndex].classList.remove("active");
  dots[roomIndex].classList.remove("active");

  roomIndex = (index + roomImages.length) % roomImages.length;

  roomImages[roomIndex].classList.add("active");
  dots[roomIndex].classList.add("active");
  roomName.textContent = roomImages[roomIndex].alt;
}

document.getElementById("room-next").addEventListener("click", function () {
  showRoom(roomIndex + 1);
});
document.getElementById("room-prev").addEventListener("click", function () {
  showRoom(roomIndex - 1);
});

showRoom(0);
setInterval(function () {
  showRoom(roomIndex + 1);
}, 5000);


// Video Reels
const reelTrack = document.getElementById("reel-track");
const reels = reelTrack.querySelectorAll("video");
let reelIndex = 3;

function showReel(index) {
  reels[reelIndex].classList.remove("active");
  reels[reelIndex].pause();

  reelIndex = (index + reels.length) % reels.length;

  const active = reels[reelIndex];
  active.classList.add("active");
  active.play();

  const move = window.innerWidth / 2 - (active.offsetLeft + active.offsetWidth / 2);
  reelTrack.style.transform = "translateX(" + move + "px)";
}

document.getElementById("reel-next").addEventListener("click", function () {
  showReel(reelIndex + 1);
});
document.getElementById("reel-prev").addEventListener("click", function () {
  showReel(reelIndex - 1);
});

showReel(reelIndex);
window.addEventListener("resize", function () {
  showReel(reelIndex);
});


// Reviews Slider
const reviews = [
  {
    name: "Aarpana Shrestha",
    date: "Sep 2025",
    text: "A Himalayan retreat like no other. Standing on the private rooftop terrace looking out at the panoramic peaks of the Annapurna range was pure magic. The attention to detail and authentic warmth of The Kirant sets a new standard for luxury in the hills."
  },
  {
    name: "Rohan Rajbhandari",
    date: "Oct 2025",
    text: "From the moment we arrived, the Nepalese hospitality was impeccable. The spacious layout and pristine views of the mist-covered valley from our balcony made our stay feel grand. Every architectural detail perfectly blends traditional Kiranti heritage with modern elegance."
  },
  {
    name: "Pooja Adhikari",
    date: "Nov 2025",
    text: "An unforgettable culinary and wellness journey. The bespoke treatments at the spa using local Himalayan herbs rejuvenated my spirit, while the organic dining options and premium comforts of the suite provided the perfect sanctuary."
  },
  {
    name: "Siddharth Thapa",
    date: "Dec 2025",
    text: "Waking up to the golden sunrise over the snowy peaks and enjoying a warm, curated dining experience by the fireplace made our anniversary truly magical. The Kirant defines premium mountain hospitality."
  },
  {
    name: "Nisha Chhetri",
    date: "Jan 2026",
    text: "The perfect cozy getaway to escape the city noise. Sitting by the large glass window with a cup of local Himalayan tea, watching the clouds drift over the pine trees allowed me to completely disconnect. A masterpiece of design and serenity."
  }
];

const thumbs = document.querySelectorAll("#review-thumbs img");
let reviewIndex = 0;

function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];

  document.getElementById("review-quote").textContent = '"' + review.text + '"';
  document.getElementById("review-name").textContent = review.name;
  document.getElementById("review-date").textContent = review.date;
  document.getElementById("review-img").src = thumbs[reviewIndex].src;

  const current = String(reviewIndex + 1).padStart(2, "0");
  const total = String(reviews.length).padStart(2, "0");
  document.getElementById("review-count").textContent = current + " / " + total;

  document.getElementById("review-bar").style.width = ((reviewIndex + 1) / reviews.length) * 100 + "%";

  thumbs.forEach(function (thumb, i) {
    thumb.classList.toggle("active", i === reviewIndex);
  });
}

document.getElementById("review-next").addEventListener("click", function () {
  showReview(reviewIndex + 1);
});
document.getElementById("review-prev").addEventListener("click", function () {
  showReview(reviewIndex - 1);
});

thumbs.forEach(function (thumb, i) {
  thumb.addEventListener("click", function () {
    showReview(i);
  });
});

showReview(0);
