// Slide gallery: arrows (or swipe / arrow keys) move between slides.
document.querySelectorAll('.compare-gallery').forEach(function (gallery) {
    var track = gallery.querySelector('.cg-track');
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('.cg-slide'));
    var label = gallery.querySelector('.cg-label');
    var index = 0;

    function go(step) {
        index = (index + step + slides.length) % slides.length;
        track.style.transform = 'translateX(' + (-100 * index) + '%)';
        slides.forEach(function (slide, i) { slide.setAttribute('aria-hidden', i !== index); });
        label.textContent = slides[index].dataset.title + ' (' + (index + 1) + '/' + slides.length + ')';
    }

    gallery.querySelector('.cg-prev').addEventListener('click', function () { go(-1); });
    gallery.querySelector('.cg-next').addEventListener('click', function () { go(1); });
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
