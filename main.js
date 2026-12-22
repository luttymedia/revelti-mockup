// --- ROLE REDIRECT LOGIC ---
(function () {
    const pathname = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);
    const isHomePage = pathname.endsWith('homePage.html') || pathname === '/' || pathname.endsWith('/reveltiMockup/');
    const isLoggedIn = localStorage.getItem('revelti_logged_in') === 'true';
    const activeRole = localStorage.getItem('revelti_active_role');

    if (isHomePage && isLoggedIn && activeRole && urlParams.get('logout') !== 'true' && urlParams.get('noredirect') !== 'true') {
        const roleHomeMap = {
            'attendee': 'attendeeDashboard.html',
            'organizer': 'organizerDashboard.html',
            'creative': 'creativeDashboard.html'
        };
        const dest = roleHomeMap[activeRole];
        if (dest) {
            window.location.replace(dest);
        }
    }
})();

// --- MODAL & GLOBAL FUNCTIONS ---

// Reusable function to close any modal.
function closeModal(modalId) {
    const modalOverlay = document.getElementById(modalId);
    if (modalOverlay) {
        modalOverlay.classList.remove('visible');
        // Wait for the transition to finish before removing the element
        setTimeout(() => {
            if (modalOverlay.parentNode) {
                modalOverlay.remove();
            }
        }, 300);
    }
}

// Functions for the media modal.
// This function is now generic and accepts the clicked element as an argument.
function openMediaModal(element) {
    const mediaModal = document.getElementById('media-modal');
    if (!mediaModal) {
        console.error("Media modal HTML not found in the DOM.");
        return;
    }
    const modalImage = document.getElementById('modal-image');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalEventName = document.getElementById('modal-event-name');
    const modalCreatorName = document.getElementById('modal-creator-name');
    const modalHeaderIcons = mediaModal.querySelector('.flex.items-center.space-x-2');
    const modalNav = document.getElementById('modal-nav');

    // Find the parent gallery container of the clicked element.
    const galleryContainer = element.closest('.gallery-level') || element.closest('#favorites-grid');
    if (!galleryContainer) {
        console.error("Gallery container not found. Make sure the clicked element is inside a container with a class of '.gallery-level' or an id of '#favorites-grid'.");
        return;
    }

    // Get all gallery items from the current view.
    const galleryItems = Array.from(galleryContainer.querySelectorAll('.cursor-pointer'));
    let currentIndex = galleryItems.indexOf(element);

    if (currentIndex === -1) return;

    // Update content and show the modal
    modalImage.src = element.querySelector('img').src;
    modalEventName.textContent = element.getAttribute('data-event');
    modalCreatorName.textContent = `by ${element.getAttribute('data-creator')}`;
    mediaModal.classList.remove('hidden');

    // Attach event listeners for navigation and closing
    const closeBtn = document.getElementById('close-media-modal');
    const nextBtn = document.getElementById('next-media');
    const prevBtn = document.getElementById('prev-media');

    // Use an IIFE (Immediately Invoked Function Expression) to create a closure
    // for the current gallery items and index. This prevents issues with
    // multiple galleries trying to use the same global variables.
    (function (currentItems, startingIndex) {
        let currentImageIndex = startingIndex;

        // Function to update the modal content
        function updateModalContent() {
            const currentItem = currentItems[currentImageIndex];
            if (currentItem) {
                modalImage.src = currentItem.querySelector('img').src;
                modalEventName.textContent = currentItem.getAttribute('data-event');
                modalCreatorName.textContent = `by ${currentItem.getAttribute('data-creator')}`;
            }
        }

        function showNextMedia() {
            currentImageIndex = (currentImageIndex + 1) % currentItems.length;
            updateModalContent();
        }

        function showPrevMedia() {
            currentImageIndex = (currentImageIndex - 1 + currentItems.length) % currentItems.length;
            updateModalContent();
        }

        // Remove previous listeners to prevent duplicates
        if (nextBtn) nextBtn.onclick = null;
        if (prevBtn) prevBtn.onclick = null;

        // Add new listeners
        if (nextBtn) nextBtn.onclick = showNextMedia;
        if (prevBtn) prevBtn.onclick = showPrevMedia;

        // Handle swipe functionality
        function handleSwipe(touchStartX, touchEndX) {
            if (touchEndX < touchStartX - 50) { // Swiped left
                showNextMedia();
            }
            if (touchEndX > touchStartX + 50) { // Swiped right
                showPrevMedia();
            }
        }

        // Add touch listeners
        mediaModal.ontouchstart = e => {
            mediaModal.touchStartX = e.changedTouches[0].screenX;
        };
        mediaModal.ontouchend = e => {
            mediaModal.touchEndX = e.changedTouches[0].screenX;
            handleSwipe(mediaModal.touchStartX, mediaModal.touchEndX);
        };

        // Add keyboard listeners
        document.onkeydown = e => {
            if (!mediaModal.classList.contains('hidden')) {
                if (e.key === 'ArrowRight') showNextMedia();
                else if (e.key === 'ArrowLeft') showPrevMedia();
                else if (e.key === 'Escape') closeMediaModal();
            }
        };

        // Add click listeners to modal parts
        mediaModal.onclick = (event) => {
            // Check if the click is on the modal's main container, the image, or the overlay
            if (event.target === mediaModal || event.target === modalImage || event.target.id === 'modal-overlay') {
                closeMediaModal();
            }
        };
        if (closeBtn) closeBtn.onclick = closeMediaModal;

    })(galleryItems, currentIndex);
}

function closeMediaModal() {
    const mediaModal = document.getElementById('media-modal');
    if (mediaModal) {
        mediaModal.classList.add('hidden');
        // Clean up global listeners to avoid conflicts
        document.onkeydown = null;
        mediaModal.ontouchstart = null;
        mediaModal.ontouchend = null;
    }
}

// Functions for the styles modal on the profile page.
function openStylesModal() {
    const stylesModal = document.getElementById('styles-modal');
    if (!stylesModal) {
        console.error("Styles modal HTML not found.");
        return;
    }
    renderStylesInModal();
    stylesModal.classList.remove('hidden');

    // Add event listeners directly to the modal's buttons
    const closeStylesModalBtn = document.getElementById('close-styles-modal');
    const confirmStylesBtn = document.getElementById('confirm-styles-btn');
    const stylesModalContent = document.getElementById('styles-modal-content');

    if (closeStylesModalBtn) {
        closeStylesModalBtn.onclick = closeStylesModal;
    }

    if (confirmStylesBtn) {
        confirmStylesBtn.onclick = () => {
            const newSelected = [];
            if (stylesModalContent) {
                stylesModalContent.querySelectorAll('input[type="checkbox"]:checked').forEach(input => {
                    newSelected.push(input.value);
                });
            }
            // [Unverified] This is a placeholder, actual data would come from a server.
            updateSelectedStylesDisplay(newSelected);
            closeStylesModal();
        };
    }

    if (stylesModal && stylesModalContent) {
        stylesModal.onclick = (event) => {
            if (!stylesModalContent.contains(event.target)) {
                closeStylesModal();
            }
        };
    }
}

function closeStylesModal() {
    const stylesModal = document.getElementById('styles-modal');
    if (stylesModal) {
        stylesModal.classList.add('hidden');
    }
}

function renderStylesInModal() {
    const stylesModalContent = document.getElementById('styles-modal-content');
    if (!stylesModalContent) return;

    const container = stylesModalContent.querySelector('.space-y-2');
    if (!container) return;

    const allStyles = ['Bachata Sensual', 'Salsa On1', 'Kizomba', 'Zouk', 'Bachata Fusion', 'Salsa On2'];
    // [Unverified] Fetch selected styles from a global variable or storage
    const selectedStyles = window.reveltiSelectedStyles || ['Bachata Sensual', 'Kizomba'];

    container.innerHTML = '';
    allStyles.forEach(style => {
        const isChecked = selectedStyles.includes(style);
        const label = document.createElement('label');
        label.className = 'flex justify-between items-center p-2 rounded-md hover:bg-gray-100 cursor-pointer';
        label.innerHTML = `<span class="text-gray-700">${style}</span><input type="checkbox" value="${style}" class="h-5 w-5 rounded border-gray-300 text-revelti-orange focus:ring-revelti-orange" ${isChecked ? 'checked' : ''}>`;
        container.appendChild(label);
    });
}

function updateSelectedStylesDisplay(newStyles) {
    const stylesDisplay = document.getElementById('styles-display');
    if (!stylesDisplay) return;

    // [Unverified] This would typically come from a server or user data
    window.reveltiSelectedStyles = newStyles || window.reveltiSelectedStyles || ['Bachata Sensual', 'Kizomba'];
    const selectedStyles = window.reveltiSelectedStyles;

    stylesDisplay.innerHTML = '';
    selectedStyles.forEach(style => {
        const span = document.createElement('span');
        span.className = 'bg-revelti-orange text-white text-sm font-semibold px-3 py-1 rounded-full';
        span.textContent = style;
        stylesDisplay.appendChild(span);
    });
}

// Function to attach listeners for the Media tab.
function initializeMediaTabListeners() {
    const stylesModal = document.getElementById('styles-modal');
    const editStylesBtn = document.getElementById('edit-styles-btn');
    const closeStylesModalBtn = document.getElementById('close-styles-modal');
    const confirmStylesBtn = document.getElementById('confirm-styles-btn');
    const stylesModalContent = document.getElementById('styles-modal-content');
    const settingsLink = document.getElementById('notification-settings-link');

    if (editStylesBtn) {
        editStylesBtn.addEventListener('click', openStylesModal);
    }

    if (closeStylesModalBtn) {
        closeStylesModalBtn.addEventListener('click', closeStylesModal);
    }

    if (confirmStylesBtn) {
        confirmStylesBtn.onclick = () => {
            // Get selected styles and update display
            const newSelected = [];
            if (stylesModalContent) {
                stylesModalContent.querySelectorAll('input[type="checkbox"]:checked').forEach(input => {
                    newSelected.push(input.value);
                });
            }
            // In a real app, you would save this to a server
            // For now, we'll just update the display
            updateSelectedStylesDisplay(newSelected);
            closeStylesModal();
        };
    }

    if (stylesModal && stylesModalContent) {
        stylesModal.addEventListener('click', (event) => {
            if (!stylesModalContent.contains(event.target)) {
                closeStylesModal();
            }
        });
    }

    if (settingsLink) {
        // Fallback for standalone pages
        window.location.href = 'notificationSettings.html';
    }

    // Initialize styles display
    updateSelectedStylesDisplay();

    // Render styles in modal if needed
    if (stylesModalContent) {
        renderStylesInModal();
    }
}

function initializeFooter() {
    const footerLinks = document.querySelectorAll('footer a');
    const currentPath = window.location.pathname;

    // Remove active class from all links first to ensure only one is active
    footerLinks.forEach(link => {
        link.classList.remove('footer-link-active');
        link.classList.remove('text-revelti-orange'); // Updated to reflect orange theme
        link.classList.add('text-revelti-blue'); // Initial inactive color (brand blue)
    });

    // Find the link that matches the current page and add the active class
    footerLinks.forEach(link => {
        let linkHref = link.getAttribute('href');
        // Strip query string for matching
        const cleanHref = linkHref.split('?')[0];
        
        const isMatch = currentPath.endsWith(cleanHref) || 
                       (cleanHref === 'homePage.html' && (currentPath.endsWith('/') || currentPath.endsWith('/reveltiMockup/'))) ||
                       (cleanHref === 'followingTab.html' && currentPath.endsWith('attendeeDashboard.html'));

        if (isMatch) {
            link.classList.add('footer-link-active');
            link.classList.remove('text-revelti-blue');
            link.classList.add('text-revelti-orange');
        }
    });
}

// --- NAVBAR & FOOTER INITIALIZATION ---
document.addEventListener("DOMContentLoaded", function () {
    const pathname = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);
    const isMockup = urlParams.get('mockup') === '1' || window.self !== window.top;
    if (isMockup) {
        document.body.classList.add('mockup-mode');
        const style = document.createElement('style');
        style.textContent = `
            body.mockup-mode .lg\\:col-span-1,
            body.mockup-mode [class*="col-span-1"] {
                display: none !important;
            }
        `;
        document.head.appendChild(style);

        // Block clicks based on specific mockup slide rules
        const blockClicks = (e) => {
            const pathname = window.location.pathname;
            const urlParams = new URLSearchParams(window.location.search);
            const tabParam = urlParams.get('tab');

            let allowed = false;

            if (pathname.endsWith('purchaseDetails.html')) {
                // Slide 0: purchaseDetails (Only View Ticket and its modal are clickable)
                allowed = e.target.closest('#see-ticket-btn, #ticket-modal, #close-ticket-modal, #ticket-modal-content');
            } else if (pathname.endsWith('eventDetail.html')) {
                if (tabParam === 'announcements') {
                    // Slide 1: Event Companion (Info tab - only highlight bubbles clickable)
                    allowed = e.target.closest('#announcements button');
                } else if (tabParam === 'people') {
                    // Slide 2: See who's going (People tab - Going/Curious toggle & filters & modals are clickable)
                    allowed = e.target.closest(
                        '#status-going-btn, #status-curious-btn, #list-filter-going, #list-filter-curious, #follow-edition-modal, #follow-modal, #close-modal-btn, #close-edition-modal-btn'
                    );
                }
            }

            if (!allowed) {
                e.preventDefault();
                e.stopPropagation();
            }
        };
        document.addEventListener('click', blockClicks, true);
    }

    // Track auth state via localStorage based on specific pages visited
    if (urlParams.get('logout') === 'true') {
        localStorage.setItem('revelti_logged_in', 'false');
        localStorage.removeItem('revelti_active_role');
        // Clean up URL without page reload
        window.history.replaceState({}, document.title, pathname);
    }

    const isLoginPage = pathname.endsWith('attendeeDashboard.html') ||
        pathname.endsWith('organizerDashboard.html') ||
        pathname.endsWith('creativeDashboard.html');

    if (isLoginPage) {
        localStorage.setItem('revelti_logged_in', 'true');
        if (pathname.endsWith('attendeeDashboard.html')) localStorage.setItem('revelti_active_role', 'attendee');
        else if (pathname.endsWith('organizerDashboard.html')) localStorage.setItem('revelti_active_role', 'organizer');
        else if (pathname.endsWith('creativeDashboard.html')) localStorage.setItem('revelti_active_role', 'creative');
    }

    const currentRole = document.body.getAttribute('data-role');
    if (currentRole) {
        localStorage.setItem('revelti_active_role', currentRole);
    }

    let isLoggedIn = localStorage.getItem('revelti_logged_in') === 'true';
    if (isMockup) {
        isLoggedIn = true;
    }

    // Use publicNavBar ONLY if the user is not logged in.
    const navBarFile = (!isLoggedIn) ? 'publicNavBar.html' : 'navBar.html';

    // Load Navbar
    fetch(navBarFile)
            .then(response => response.text())
            .then(html => {
                const placeholder = document.getElementById('navbar-placeholder');
                if (placeholder) {
                    placeholder.innerHTML = html;

                const langEn = document.getElementById('lang-en');
                const langEs = document.getElementById('lang-es');
                const hamburgerIcon = document.getElementById('hamburger-icon');
                const mobileMenu = document.getElementById('mobile-menu');
                const searchIcon = document.getElementById('search-icon');
                const searchBar = document.getElementById('search-bar');
                const searchContainer = document.getElementById('search-container');
                const logo = document.querySelector('a[href^="homePage.html"]');
                const notificationIconButton = document.getElementById('notification-icon-button');

                if (langEn && langEs) {
                    langEn.addEventListener('click', () => {
                        langEn.classList.add('text-orange-500');
                        langEn.classList.remove('text-gray-700');
                        langEs.classList.add('text-gray-700');
                        langEs.classList.remove('text-orange-500');
                    });
                    langEs.addEventListener('click', () => {
                        langEs.classList.add('text-orange-500');
                        langEs.classList.remove('text-gray-700');
                        langEn.classList.add('text-gray-700');
                        langEn.classList.remove('text-orange-500');
                    });
                }

                if (hamburgerIcon && mobileMenu) {
                    hamburgerIcon.addEventListener('click', (event) => {
                        event.stopPropagation();
                        mobileMenu.classList.toggle('hidden');
                    });
                }

                // Smart hide on scroll
                const mainNav = document.getElementById('main-nav');
                if (mainNav) {
                    let lastScrollY = 0;
                    window.addEventListener('scroll', () => {
                        const currentScrollY = window.scrollY;
                        if (currentScrollY > lastScrollY && currentScrollY > 50) {
                            mainNav.style.transform = 'translateY(-100%)';
                        } else {
                            mainNav.style.transform = 'translateY(0)';
                        }
                        lastScrollY = currentScrollY;
                    });
                }

                if (searchIcon && searchBar && logo && searchContainer) {
                    searchIcon.addEventListener('click', (event) => {
                        event.stopPropagation();
                        if (window.innerWidth < 768) {
                            logo.classList.toggle('hidden');
                            searchContainer.classList.toggle('left-4');
                            searchContainer.classList.toggle('right-20');
                            searchContainer.classList.toggle('right-0');
                        }
                        searchBar.classList.toggle('w-0');
                        searchBar.classList.toggle('opacity-0');
                        searchBar.classList.toggle('w-full');
                        searchBar.classList.toggle('opacity-100');
                        if (searchBar.classList.contains('opacity-100')) {
                            searchBar.focus();
                        }
                    });

                    searchBar.addEventListener('keypress', function(e) {
                        if (e.key === 'Enter' && this.value.trim()) {
                            window.location.href = 'eventListings.html?search=' + encodeURIComponent(this.value.trim());
                        }
                    });
                }

                if (notificationIconButton) {
                    // Placeholder for future notification functionality
                    // notificationIconButton.addEventListener('click', openNotificationsModal);
                }

                document.addEventListener('click', (event) => {
                    if (searchBar && searchIcon) {
                        const isClickInsideSearchBar = searchBar.contains(event.target);
                        const isClickOnSearchIcon = searchIcon.contains(event.target);
                        if (!isClickInsideSearchBar && !isClickOnSearchIcon && searchBar.classList.contains('opacity-100')) {
                            if (window.innerWidth < 768) {
                                logo.classList.remove('hidden');
                                searchContainer.classList.remove('left-4');
                                searchContainer.classList.remove('right-20');
                                searchContainer.classList.add('right-0');
                            }
                            searchBar.classList.add('w-0');
                            searchBar.classList.add('opacity-0');
                            searchBar.classList.remove('w-full');
                            searchBar.classList.remove('opacity-100');
                        }
                    }

                    if (mobileMenu && hamburgerIcon) {
                        const isClickInsideMenu = mobileMenu.contains(event.target);
                        const isClickOnHamburgerIcon = hamburgerIcon.contains(event.target);
                        if (!isClickInsideMenu && !isClickOnHamburgerIcon && !mobileMenu.classList.contains('hidden')) {
                            mobileMenu.classList.add('hidden');
                        }
                    }
                });
            }
        })
        .catch(error => console.error('Error fetching navbar:', error));

    // Load Footer only if logged in and the role is attendee
    let activeRole = localStorage.getItem('revelti_active_role');
    if (isMockup) {
        activeRole = 'attendee';
    }
    if (isLoggedIn && activeRole === 'attendee') {
        fetch('footer.html')
            .then(response => response.text())
            .then(html => {
                const placeholder = document.getElementById('footer-placeholder');
                if (placeholder) {
                    placeholder.innerHTML = html;
                    document.body.classList.add('has-mobile-footer');
                    initializeFooter();
                }
            })
            .catch(error => console.error('Error fetching footer:', error));
    }

    // --- CENTRALIZED GALLERY LISTENERS ---
    // Listen for clicks on any element that should open the media modal.
    document.addEventListener('click', (event) => {
        const galleryItem = event.target.closest('[data-open-media-modal]');
        if (galleryItem) {
            openMediaModal(galleryItem);
        }
    });

    // Initialize listeners for the Profile page if the element exists
    if (document.getElementById('profile')) {
        initializeMediaTabListeners();
    }

    // Inject Revelti AI Assistant widget on all Attendee / App pages (excluding landing page & role pages handled by layout-injector)
    const p = (window.location.pathname || '').toLowerCase();
    const isLanding = p === '/' || p.endsWith('/index.html') || p === 'index.html';
    const hasLayoutRole = Boolean(document.body && document.body.getAttribute('data-role'));
    if (!isLanding && !hasLayoutRole && !document.querySelector('script[data-revelti-bot-widget="1"]')) {
        if (!window.currentUser) {
            window.currentUser = { id: 'revelti-attendee', role: 'ATTENDEE', name: 'Attendee' };
        }
        const s = document.createElement('script');
        s.src = 'http://localhost:4100/widget.js';
        s.setAttribute('data-revelti-bot-widget', '1');
        s.setAttribute('data-project', 'revelti');
        s.setAttribute('data-owner-key', 'revelti-attendee');
        s.setAttribute('data-title', 'Revelti Assistant');
        s.setAttribute('data-subtitle', 'AI Guide · Voice · Files');
        s.setAttribute('data-primary-color', '#f58220');
        s.setAttribute('data-accent-color', '#d97014');
        s.setAttribute('data-lang', 'auto');
        s.setAttribute('data-quick-prompts', 'My Tickets::How do tickets and event dashboards work on Revelti?|Event Galleries::How can attendees find event photos and videos?');
        document.body.appendChild(s);
    }
});
