const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".gallery-card");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  cards.forEach(card => {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
  });
}));

const modal = document.getElementById("gallery-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalMedia = document.getElementById("modal-media");
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalMedia.innerHTML = "";
}
cards.forEach(card => card.addEventListener("click", () => {
  modalTitle.textContent = card.dataset.title;
  modalDescription.textContent = card.dataset.description;
  modalMedia.innerHTML = "";
  const media = card.dataset.media;
  if (media && media.endsWith(".mp4")) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.src = media;
    modalMedia.appendChild(video);
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}));
document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => observer.observe(item));
