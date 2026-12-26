document.addEventListener('DOMContentLoaded', () => {

    const liquidCanvas = document.getElementById('liquid-background');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (liquidCanvas && !reduceMotion) {
        const context = liquidCanvas.getContext('2d');
        const motion = [
            { color: [34, 148, 255], x: 0.16, y: 0.18, radius: 0.34, speed: 0.00023, phase: 0 },
            { color: [121, 82, 255], x: 0.82, y: 0.42, radius: 0.32, speed: 0.00019, phase: 2.3 },
            { color: [32, 229, 205], x: 0.45, y: 0.88, radius: 0.25, speed: 0.00027, phase: 4.1 }
        ];

        const resizeLiquidCanvas = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            liquidCanvas.width = Math.floor(window.innerWidth * ratio);
            liquidCanvas.height = Math.floor(window.innerHeight * ratio);
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const drawLiquidBackground = (time) => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            context.fillStyle = '#02040b';
            context.fillRect(0, 0, width, height);

            motion.forEach((blob) => {
                const wave = time * blob.speed + blob.phase;
                const x = width * (blob.x + Math.sin(wave) * 0.24);
                const y = height * (blob.y + Math.cos(wave * 1.17) * 0.2);
                const radius = Math.max(width, height) * blob.radius * (0.82 + Math.sin(wave * 1.4) * 0.12);
                const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
                gradient.addColorStop(0, `rgba(${blob.color.join(',')}, .42)`);
                gradient.addColorStop(0.36, `rgba(${blob.color.join(',')}, .17)`);
                gradient.addColorStop(1, `rgba(${blob.color.join(',')}, 0)`);
                context.fillStyle = gradient;
                context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
            });

            requestAnimationFrame(drawLiquidBackground);
        };

        resizeLiquidCanvas();
        window.addEventListener('resize', resizeLiquidCanvas);
        requestAnimationFrame(drawLiquidBackground);
    }

    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const body = document.body;

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('is-active');
        navToggle.classList.toggle('is-active');
        body.classList.toggle('body-no-scroll');
    });

    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');

        if (window.innerWidth > 768) { 
            if (window.scrollY > 50) {
                header.style.filter = 'drop-shadow(0 8px 22px rgba(0, 0, 0, 0.22))';
            } else {
                header.style.filter = 'none';
            }
        }
    });

    const animationOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                element.classList.add('is-visible');
                observer.unobserve(element);
            }
        });
    }, animationOptions);

    const animatedElements = document.querySelectorAll('[data-animation]');
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
});
