const sliders = {
  school: { id: "schoolSlider", index: 0, time: 5000 },
  activity: { id: "activitySlider", index: 0, time: 6000 },
  industrial: { id: "industrialSlider", index: 0, time: 7000 }
};

Object.keys(sliders).forEach(key => {
  const s = sliders[key];
  s.images = document.querySelectorAll(`#${s.id} img`);
  s.interval = setInterval(() => nextSlide(key), s.time);
});

function showSlide(key) {
  const s = sliders[key];
  s.images.forEach(img => img.classList.remove("active"));
  s.images[s.index].classList.add("active");
}

function nextSlide(key) {
  const s = sliders[key];
  s.index = (s.index + 1) % s.images.length;
  showSlide(key);
  resetAuto(key);
}

function prevSlide(key) {
  const s = sliders[key];
  s.index = (s.index - 1 + s.images.length) % s.images.length;
  showSlide(key);
  resetAuto(key);
}

function resetAuto(key) {
  const s = sliders[key];
  clearInterval(s.interval);
  s.interval = setInterval(() => nextSlide(key), s.time);
}
