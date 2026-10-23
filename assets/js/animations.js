const container = document.querySelector(".falling-items");

function createFallingItem() {
  const item = document.createElement("div");

  item.classList.add("falling-item");
  item.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#f0cea0" stroke="#c75025" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf preview-icon"><path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20"/><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13"/></svg>`;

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