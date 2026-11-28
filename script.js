document.addEventListener("DOMContentLoaded", () => {
  const buttons = [...document.querySelectorAll(".orbit-project")];
  const image = document.getElementById("previewImage");
  const video = document.getElementById("previewVideo");
  const fallback = document.getElementById("centerFallback");
  const title = document.getElementById("centerTitle");
  const number = document.getElementById("centerNumber");
  const infoIndex = document.getElementById("infoIndex");
  const infoCategory = document.getElementById("infoCategory");
  const infoTitle = document.getElementById("infoTitle");
  const infoDescription = document.getElementById("infoDescription");
  const infoTags = document.getElementById("infoTags");
  const openButton = document.getElementById("openProject");
  let activeId = "multi-ecu";

  function setPreview(project, playMotion = true) {
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.style.display = "none";
    image.style.display = "block";
    image.src = project.image;
    image.alt = project.title + " thumbnail";
    fallback.style.display = "none";

    if (!playMotion) return;
    const mediaPath = project.video || project.gif;
    if (project.video) {
      video.src = project.video;
      video.style.display = "block";
      image.style.display = "none";
      video.load();
      const promise = video.play();
      if (promise) promise.catch(() => {
        video.style.display = "none";
        image.style.display = "block";
      });
    } else if (project.gif) {
      image.src = project.gif;
    }
  }

  function selectProject(id, playMotion = true) {
    const project = PROJECTS[id];
    if (!project) return;
    activeId = id;
    buttons.forEach(button => {
      const selected = button.dataset.project === id;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    setPreview(project, playMotion);
    title.textContent = project.short;
    number.textContent = "PROJECT " + project.number;
    infoIndex.textContent = project.number;
    infoCategory.textContent = project.category;
    infoTitle.textContent = project.title;
    infoDescription.textContent = project.description;
    infoTags.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join("");
    openButton.onclick = () => {
      window.location.href = `project.html?project=${encodeURIComponent(id)}`;
    };
  }

  buttons.forEach(button => {
    const id = button.dataset.project;
    button.addEventListener("mouseenter", () => selectProject(id, true));
    button.addEventListener("focus", () => selectProject(id, true));
    button.addEventListener("click", () => {
      // On touch devices, first tap previews; second tap opens the project.
      if (window.matchMedia("(hover: none)").matches && activeId !== id) {
        selectProject(id, true);
      } else {
        window.location.href = `project.html?project=${encodeURIComponent(id)}`;
      }
    });
  });

  // Restore static thumbnail when pointer leaves the ring.
  document.querySelector(".project-ring").addEventListener("mouseleave", () => {
    const project = PROJECTS[activeId];
    if (project) setPreview(project, false);
  });

  selectProject(activeId, false);
});
