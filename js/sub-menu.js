const gallery = document.querySelector(".portfolio-gallery");

if (gallery) {
    let startX = 0;
    let startScrollLeft = 0;
    let isDragging = false;
    let didDrag = false;

    gallery.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;

        startX = event.clientX;
        startScrollLeft = gallery.scrollLeft;
        isDragging = true;
        didDrag = false;
    });

    window.addEventListener("pointermove", (event) => {
        if (!isDragging) return;

        const distance = event.clientX - startX;
        if (Math.abs(distance) > 5) {
            didDrag = true;
            gallery.classList.add("is-dragging");
            gallery.scrollLeft = startScrollLeft - distance;
        }
    });

    window.addEventListener("pointerup", () => {
        isDragging = false;
        gallery.classList.remove("is-dragging");
    });

    gallery.addEventListener("click", (event) => {
        if (!didDrag) return;

        event.preventDefault();
        event.stopPropagation();
        didDrag = false;
    }, true);
}
