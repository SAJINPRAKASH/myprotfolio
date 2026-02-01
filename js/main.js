// Simple script to update date or handle interactions
document.addEventListener('DOMContentLoaded', () => {
    // Set dynamic date like in design "MAY 09, 2026"
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        const now = new Date();
        const options = { month: 'long', day: '2-digit', year: 'numeric' };
        // Assuming current date for the portfolio, or keep fixed as design date
        // dateEl.textContent = now.toLocaleDateString('en-US', options).toUpperCase();
        // Keeping it fixed visually as per reference looks cool too, but let's make it dynamic for fun
        dateEl.textContent = "MAY 09, 2026"; 
    }

    // Optional: Parallax effect on mouse move
    const hero = document.querySelector('.hero');
    const text = document.querySelector('.giant-text');
    
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) { // Only on desktop
            const x = (e.clientX / window.innerWidth - 0.5) * 20; // -10 to 10
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            // Move text slightly opposite to cursor
            text.style.transform = `translate(${-x}px, ${-y}px)`;
        }
    });
});
