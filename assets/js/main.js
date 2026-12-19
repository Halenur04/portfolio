const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
}

menu.hidden = false;
menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!open));
});

const currentPage = navigation.querySelector('[aria-current="page"]');
document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    if (navigation.contains(link) || link.matches('.brand')) closeMenu();
    if (link.href !== currentPage?.href) return;

    event.preventDefault();
    if (link === currentPage && menu.offsetWidth > 0) menu.focus();
    if (location.hash) history.replaceState(history.state, '', location.href.split('#')[0]);
    window.scrollTo(0, 0);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menu.focus();
    }
});

const gallery = document.querySelector('.gallery');
if (gallery) {
    let drag;
    let frame;

    function updateGallery() {
        gallery.scrollLeft = drag.left;
        frame = null;
    }

    gallery.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        // Lad browseren selv håndtere træk i rullebjælken.
        if (event.clientY >= gallery.getBoundingClientRect().top + gallery.clientHeight) return;
        const start = gallery.scrollLeft;
        drag = { x: event.clientX, start, left: start };
        gallery.setPointerCapture(event.pointerId);
        gallery.classList.add('dragging');
    });

    gallery.addEventListener('pointermove', event => {
        if (drag && event.pointerType === 'mouse') {
            drag.left = drag.start + drag.x - event.clientX;
            if (!frame) frame = requestAnimationFrame(updateGallery);
        }
    });

    gallery.addEventListener('lostpointercapture', event => {
        if (event.pointerType !== 'mouse' || !drag) return;
        if (frame) {
            cancelAnimationFrame(frame);
            updateGallery();
        }
        drag = null;
        gallery.classList.remove('dragging');
    });

    gallery.addEventListener('keydown', event => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const step = gallery.children[1].offsetLeft - gallery.children[0].offsetLeft;
        gallery.scrollBy({ left: event.key === 'ArrowRight' ? step : -step });
    });
}

const portrait = document.querySelector('.portrait');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

const contactPortrait = document.querySelector('.contact-page img');
if (contactPortrait) {
    const reveal = () => contactPortrait.classList.add('ready');
    contactPortrait.decode().then(reveal, reveal);
}

if (portrait && motion.matches) {
    document.querySelector('.hero h1').classList.add('ready');
    portrait.classList.add('ready');
} else if (portrait) {
    const heading = document.querySelector('.hero h1');
    const lines = heading.querySelectorAll('span');
    const names = Array.from(lines, line => line.textContent);
    lines.forEach(line => line.textContent = '');
    lines[0].classList.add('typing');
    heading.classList.add('ready');

    // Overskriftens tilgængelige navn er konstant under skriveeffekten.
    let count = 0;
    function typeName() {
        count++;
        if (count <= names[0].length) {
            lines[0].textContent = names[0].slice(0, count);
        } else {
            lines[1].textContent = names[1].slice(0, count - names[0].length);
        }
        if (count === names[0].length + 1) {
            lines[0].classList.remove('typing');
            lines[1].classList.add('typing');
        }
        if (motion.matches) {
            lines.forEach((line, index) => line.textContent = names[index]);
            lines.forEach(line => line.classList.remove('typing'));
        } else if (count < names[0].length + names[1].length) {
            setTimeout(typeName, 150);
        } else {
            lines[1].classList.add('complete');
        }
    }
    setTimeout(typeName, 500);

    const frame = portrait.closest('.portrait-frame');

    function showPortrait() {
        window.removeEventListener('scroll', checkPortrait);
        frame.removeEventListener('mouseenter', showPortrait);
        motion.removeEventListener('change', showPortrait);
        portrait.classList.add('ready');
        if (!motion.matches) {
            portrait.classList.add('entering');
            portrait.addEventListener('animationend', () => portrait.classList.remove('entering'), { once: true });
        }
    }

    function checkPortrait() {
        // Mål den faste ramme, så billedets bevægelse ikke påvirker grænsen.
        const bounds = frame.getBoundingClientRect();
        const visible = Math.min(innerHeight, bounds.bottom) - Math.max(0, bounds.top);
        if (visible >= bounds.height / 2) showPortrait();
    }

    window.addEventListener('scroll', checkPortrait, { passive: true });
    frame.addEventListener('mouseenter', showPortrait);
    motion.addEventListener('change', showPortrait);
    if (window.scrollY > 0) checkPortrait();
}
