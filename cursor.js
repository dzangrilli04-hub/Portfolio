document.addEventListener("DOMContentLoaded", () => {
  const cursor = document.querySelector(".cursor");

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  const speed = 0.05; // 🔹 Più piccolo = movimento più fluido e ritardato

  // Nasconde il cursore di default
  document.body.style.cursor = "none";

  // Fade-in iniziale
  setTimeout(() => {
    cursor.style.opacity = 1;
  }, 300);

  // Aggiorna le coordinate del mouse
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Animazione di inseguimento morbido
  function animate() {
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

  // Rileva elementi interattivi
  const interactive = document.querySelectorAll("a, button, .clickable");

  interactive.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.transform = "translate(-50%, -50%) scale(2)";
    });

    el.addEventListener("mouseleave", () => {
      cursor.style.transform = "translate(-50%, -50%) scale(1)";
    });
  });
});
