
// ======================================
// CRISISWATCH - SHARED JAVASCRIPT
// ======================================

// Highlight the current navigation page
document.addEventListener('DOMContentLoaded', function () {

    const currentPage = window.location.pathname === '/homepage.html'
        ? '/'
        : window.location.pathname;

    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(function (link) {

        if (link.getAttribute('href') === currentPage) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }

    });

    console.log('CrisisWatch frontend initialized.');

});

// ======================================
// REUSABLE FETCH API FUNCTION
// ======================================

async function fetchJSON(url, options = {}) {

    const controller = new AbortController();

    const timeout = setTimeout(function () {
        controller.abort();
    }, 25000);

    try {

        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });

        if (!response.ok) {

            const errorData = await response.json()
                .catch(() => ({}));

            throw new Error(
                errorData.error ||
                `Request failed: ${response.status}`
            );

        }

        return await response.json();

    } catch (error) {

        console.error('CrisisWatch API Error:', error.message);

        throw error;

    } finally {

        clearTimeout(timeout);

    }

}

// Make the Fetch function available to dashboard.js
window.CrisisWatch = {
    fetchJSON: fetchJSON
};
