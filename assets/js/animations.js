const container = document.querySelector(".falling-items");

function createFallingItem() {
  const item = document.createElement("div");

  item.classList.add("falling-item");
  item.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a8e0e6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-snowflake preview-icon"><path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/></svg>';

  item.style.left = `${Math.random() * 100}%`;


  const duration = 4 + Math.random() * 4;
  item.style.animationDuration = `${duration}s`;

  item.style.rotate = `${Math.random() * 360}deg`;

  container.appendChild(item);

  item.addEventListener("animationend", () => {
    item.remove();
  });
}

setInterval(createFallingItem, 500);