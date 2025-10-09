let counter = 1; // Start at 1 because we’ll have a clone at the start
const track = document.querySelector(".slider-track");
let total = 0;
let images = [];

async function fetchImages() {
  const result = await fetch("https://boringapi.com/api/v1/photos/");
  const data = await result.json();
  images = data.photos;

  // Clone the last and first images
  const firstClone = document.createElement("img");
  const lastClone = document.createElement("img");
  firstClone.className = lastClone.className = "image";
  firstClone.src = images[0].url;
  lastClone.src = images[images.length - 1].url;

  // Append in order: lastClone + original images + firstClone
  track.appendChild(lastClone);
  images.forEach((image) => {
    const img = document.createElement("img");
    img.className = "image";
    img.src = image.url;
    track.appendChild(img);
  });
  track.appendChild(firstClone);

  total = images.length;

  // Position track to show the "first" real image
  track.style.transition = "none";
	track.style.transform = `translateX(-${counter * 100}%)`;
}

function updateSlide(transition = true) {
  track.style.transition = transition ? "transform 0.5s ease" : "none";
  track.style.transform = `translateX(-${counter * 100}%)`;
}

setInterval(() => {
	 nextImage()
}, 3000)

function nextImage() {
  if (!total) return;
  counter++;
  updateSlide(true);

  track.addEventListener(
    "transitionend",
    () => {
      // If we moved to the fake (cloned) first image
      if (counter === total + 1) {
        counter = 1; // Jump back to real first image
        updateSlide(false);
      }
    },
    { once: true }
  );
}

function prevImage() {
  if (!total) return;
  counter--;
  updateSlide(true);

  track.addEventListener(
    "transitionend",
    () => {
      // If we moved to the fake (cloned) last image
      if (counter === 0) {
        counter = total; // Jump back to real last image
        updateSlide(false);
      }
    },
    { once: true }
  );
}

window.addEventListener("DOMContentLoaded", fetchImages);
