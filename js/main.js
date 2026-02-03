// Simple script to update date or handle interactions
document.addEventListener('DOMContentLoaded', () => {
    // Set dynamic date like in design "MAY 09, 2026"
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        const updateDate = () => {
            const now = new Date();
            const options = { month: 'long', day: '2-digit', year: 'numeric' };
            dateEl.textContent = now.toLocaleDateString('en-US', options).toUpperCase();
        };
        updateDate();
        // Update every minute just in case
        setInterval(updateDate, 60000);
    }

    // Optional: Parallax effect on mouse move
    const hero = document.querySelector('.hero');
    const text = document.querySelector('.giant-text');

    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) { // Only on desktop
            const x = (e.clientX / window.innerWidth - 0.5) * 20; // -10 to 10
            const y = (e.clientY / window.innerHeight - 0.5) * 20;

            // Move text slightly opposite to cursor, preserving the centering transform
            if (text) {
                text.style.transform = `translate(-50%, -50%) translate(${-x}px, ${-y}px)`;
            }
        }
    });

    // --- Scroll Progress Indicator Logic ---
    const progressPath = document.querySelector('.progress-path');
    const pathLength = progressPath.getTotalLength();
    const progressWrap = document.querySelector('.progress-wrap');
    const progressText = document.querySelector('.progress-text');

    // Initial setup
    progressPath.style.transition = 'progressPath.style.transition = \'none\'';
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = 'stroke-dashoffset 10ms linear';

    const updateProgress = () => {
        const scroll = window.scrollY; // Current scroll position
        const height = document.body.scrollHeight - window.innerHeight; // Total scrollable height
        const progress = pathLength - (scroll * pathLength / height);

        // Update circle stroke
        progressPath.style.strokeDashoffset = progress;

        // Update percentage text
        const percent = Math.round((scroll / height) * 100);
        progressText.innerText = `${percent}%`;

        // Show/Hide indicator based on scroll
        if (scroll > 50) {
            progressWrap.classList.add('active-progress');
        } else {
            progressWrap.classList.remove('active-progress');
        }
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress(); // Run once on load
});
