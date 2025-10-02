let counter = 0
const track = document.querySelector(".slider-track")
let total

async function fetchImages() {
	const result = await fetch("https://boringapi.com/api/v1/photos/")
	const data = await result.json()
	const images = data.photos

	images.forEach((image) => {
		const img = document.createElement("img")
		img.className = "image"
		img.src = image.url
		track.appendChild(img)
	})
	total = images.length
}

function updateSlide(){
	track.style.transform = `translateX(-${counter* 100}%)`
}

window.addEventListener("DOMContentLoaded", fetchImages)

function nextImage(){
	if(counter < total-1) counter++
	updateSlide()
}

function prevImage(){
	if(counter > 0) counter--
	updateSlide()
}