// Redirect search to browse page
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');

    if (searchInput && window.location.pathname === '/') {
        // On homepage, redirect to browse page when user starts typing
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && searchInput.value.trim()) {
                window.location.href = `/browse.html?search=${encodeURIComponent(searchInput.value)}`;
            }
        });

        // Also redirect on focus if user clicks search bar
        searchInput.addEventListener('focus', () => {
            // Optionally redirect immediately to browse page
            // window.location.href = '/browse.html';
        });
    }

    // On browse page, handle URL parameters
    if (window.location.pathname === '/browse.html') {
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('search');

        if (searchQuery && searchInput) {
            searchInput.value = searchQuery;
            // Trigger search
            const event = new Event('input', { bubbles: true });
            searchInput.dispatchEvent(event);
        }
    }
});
