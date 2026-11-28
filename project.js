document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(window.location.search).get("project") || "multi-ecu";
  const project = PROJECTS[id] || PROJECTS["multi-ecu"];
  const detail = project.detail;
  document.title = project.title + " — Felix Samuvel";
  document.getElementById("detailCategory").textContent = "PROJECT " + project.number + " / " + project.category;
  document.getElementById("detailTitle").textContent = project.title;
  document.getElementById("detailOverview").textContent = detail.overview;
  document.getElementById("detailObjective").textContent = detail.objective;
  document.getElementById("detailResults").textContent = detail.results;
  document.getElementById("detailMediaNote").textContent = detail.media;
  const fillList = (elementId, values) => {
    document.getElementById(elementId).innerHTML = values.map(value => `<li>${value}</li>`).join("");
  };
  fillList("detailWork", detail.work);
  fillList("detailHardware", detail.hardware);
  fillList("detailSoftware", detail.software);
  const gallery = document.getElementById("detailGallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const photos = (project.gallery || []).filter(item => item.type === "image");
  let photoIndex = 0;
  (project.gallery || []).forEach((item, index) => {
    const card = document.createElement("figure");
    card.className = "gallery-card";
    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src; video.controls = true; video.playsInline = true; video.preload = "metadata";
      card.appendChild(video);
    } else {
      const button = document.createElement("button");
      button.className = "gallery-image-button";
      button.type = "button";
      const image = document.createElement("img");
      image.src = item.src; image.alt = item.caption || project.title; image.loading = "lazy";
      button.appendChild(image);
      button.addEventListener("click", () => {
        photoIndex = photos.findIndex(photo => photo.src === item.src);
        showPhoto(); lightbox.classList.add("is-open"); lightbox.setAttribute("aria-hidden", "false");
      });
      card.appendChild(button);
    }
    const caption = document.createElement("figcaption");
    caption.textContent = `FIG. ${String(index + 1).padStart(2, "0")} — ${item.caption}`;
    card.appendChild(caption); gallery.appendChild(card);
  });
  function showPhoto() {
    if (!photos.length) return;
    const photo = photos[(photoIndex + photos.length) % photos.length];
    lightboxImage.src = photo.src; lightboxImage.alt = photo.caption || project.title;
    lightboxCaption.textContent = photo.caption || "";
  }
  function closeLightbox() { lightbox.classList.remove("is-open"); lightbox.setAttribute("aria-hidden", "true"); }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => { photoIndex--; showPhoto(); });
  document.getElementById("lightboxNext").addEventListener("click", () => { photoIndex++; showPhoto(); });
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") { photoIndex--; showPhoto(); }
    if (event.key === "ArrowRight") { photoIndex++; showPhoto(); }
  });
  document.getElementById("githubLink").href = project.github || "https://github.com/WFelixW";
});
