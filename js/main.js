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
            text.style.transform = `translate(-50%, -50%) translate(${-x}px, ${-y}px)`;
        }
    });
});
