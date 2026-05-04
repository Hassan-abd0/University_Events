function setEventData(e, title, shortDesc, fullDesc, image, type) {
  if (e) e.preventDefault();

  const data = {
    title,
    shortDesc,
    fullDesc,
    image,
    type,
  };

  localStorage.setItem("eventData", JSON.stringify(data));

  window.location.href = "event.html";
}

function loadEventData() {
  const raw = localStorage.getItem("eventData");

  if (!raw) {
    document.body.innerHTML =
      "<h2 style='text-align:center;margin-top:50px;'>No Event Data Found</h2>";
    return;
  }

  const data = JSON.parse(raw);

  const titleEl = document.getElementById("title");
  const imageEl = document.getElementById("image");
  const shortEl = document.getElementById("short");
  const fullEl = document.getElementById("full");

  if (titleEl) titleEl.textContent = data.title;
  if (imageEl) imageEl.src = data.image;
  if (shortEl) shortEl.textContent = data.shortDesc;
  if (fullEl) fullEl.textContent = data.fullDesc;

  // فقط للمراقبة (اختياري)
  console.log("Loaded event type:", data.type);
}

function initEventLinks() {
  document.querySelectorAll(".event-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const title = this.dataset.title;
      const shortDesc = this.dataset.short;
      const fullDesc = this.dataset.full;
      const image = this.dataset.image;

      setEventData(e, title, shortDesc, fullDesc, image, "default");
    });
  });
}

function initScrollButton() {
  const btn = document.getElementById("scrollTopBtn");

  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // إذا صفحة event.html
  if (document.getElementById("title")) {
    loadEventData();
  }

  // تفعيل روابط كل الصفحات (sports + articles)
  initEventLinks();

  // زر الرجوع للأعلى
  initScrollButton();
});
