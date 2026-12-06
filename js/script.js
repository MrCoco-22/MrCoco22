
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader, .loader2, .loader3");
  const loaderNum = document.querySelector(".loader__num");
  const loaderBar = document.querySelector(".loader__bar");
  const loaderCount = document.querySelector(".loader__count");

  if (!loader) return;

  let progress = 0;

  // Cuenta de 0 a 100 y llena la barra inferior
  const interval = setInterval(() => {
    progress += 2; // Sube de 2 en 2 (dura ~1.5 segundos en total)
    if (progress > 100) progress = 100;

    if (loaderNum) loaderNum.textContent = progress;
    if (loaderBar) loaderBar.style.transform = `scaleX(${progress / 100})`;

    // Al llegar al 100%
    if (progress === 100) {
      clearInterval(interval);

      // Pequeña pausa de 0.3s en 100% antes de subir el telón
      setTimeout(() => {
        if (loaderCount) {
          loaderCount.style.transition = "transform 0.5s ease, opacity 0.5s ease";
          loaderCount.style.transform = "translateY(-80px)";
          loaderCount.style.opacity = "0";
        }

        // Sube la pantalla verde lima revelando tu Menu.html
        loader.style.transition = "transform 0.8s cubic-bezier(0.77, 0, 0.175, 1)";
        loader.style.transform = "translateY(-100%)";

        // Oculta por completo al terminar
        setTimeout(() => {
          loader.style.display = "none";
        }, 800);
      }, 300);
    }
  }, 30);
});

