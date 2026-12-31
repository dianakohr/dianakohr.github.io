// Slide gallery: arrows (or swipe / arrow keys) move between slides.
// The left arrow is hidden on the first slide and the right arrow on the last.
document.querySelectorAll('.compare-gallery').forEach(function (gallery) {
    var track = gallery.querySelector('.cg-track');
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('.cg-slide'));
    var label = gallery.querySelector('.cg-label');
    var prev = gallery.querySelector('.cg-prev');
    var next = gallery.querySelector('.cg-next');
    var index = 0;

    function go(step) {
        index = Math.max(0, Math.min(slides.length - 1, index + step));
        prev.classList.toggle('cg-hidden', index === 0);
        next.classList.toggle('cg-hidden', index === slides.length - 1);
        track.style.transform = 'translateX(' + (-100 * index) + '%)';
        slides.forEach(function (slide, i) { slide.setAttribute('aria-hidden', i !== index); });
        label.textContent = slides[index].dataset.title + ' (' + (index + 1) + '/' + slides.length + ')';
    }

    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    gallery.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
        if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
    });

    var viewport = gallery.querySelector('.cg-viewport');
    var startX = null;
    viewport.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    viewport.addEventListener('pointerup', function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });

    go(0);
});

// Overlay toggle: the button in an image's caption shows/hides the .img-overlay stacked on that image.
document.querySelectorAll('.overlay-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
        var shown = button.closest('.image-item').classList.toggle('show-overlay');
        button.setAttribute('aria-pressed', shown);
    });
});
