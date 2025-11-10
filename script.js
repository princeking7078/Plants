
// // JavaScript to trigger the animation on page load
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("page-loaded");
});
function seePlants() {
    // redirect with filter query
    window.location.href = "mix-data.html?filter=plant";
}

// //add wrapper div for shine 
// document.addEventListener("DOMContentLoaded", () => {
//     document.querySelectorAll("img").forEach(img => {
//         // wrapper div 
//         const wrapper = document.createElement("div");
//         wrapper.className = "img-shine-wrapper";

//         // img wrapper 
//         img.parentNode.insertBefore(wrapper, img);
//         wrapper.appendChild(img);
//     });
// });

// Hover effect enhancement for multiple cards
const cards = document.querySelectorAll('.product-card, .category-card, .plant-card, .result-card .card-content .card, .pot-card,  article.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.12), 0 0 10px rgba(46, 204, 113, 0.7), 0 0 20px rgba(46, 204, 113, 0.5)';
        card.style.transition = 'all 0.3s ease'; // smooth animation
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
        card.style.transition = 'all 0.3s ease';
    });
});


//  profile open function

function openProfile() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
        // User logged in → Open his profile
        window.location.href = "profile.html";
    } else {
        // User not logged in → Redirect to login page
        window.location.href = "login-page.html"; // ya login.html
    }
}

// Dark Mode Toggle Functionality

document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Check for saved theme preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';

    // Apply dark mode if previously enabled
    if (isDarkMode) {
        body.classList.add('dark-mode');
        themeToggle.src = 'https://img.icons8.com/ios-glyphs/30/FFFFFF/bright-moon.png';
    }

    // Toggle dark mode
    themeToggle.addEventListener('click', function () {
        body.classList.toggle('dark-mode');

        // Update icon based on mode
        if (body.classList.contains('dark-mode')) {
            themeToggle.src = 'https://img.icons8.com/ios-glyphs/30/000000/bright-moon.png';
            localStorage.setItem('darkMode', 'true');
        }

        else {
            themeToggle.src = 'https://img.icons8.com/ios-glyphs/30/000000/moon-symbol.png';
            localStorage.setItem('darkMode', 'false');
        }
    });
});
//end dard theme


// Main Search Functionality for index.html
// Add this to your existing script.js or create search.js

document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");
    const suggestionsContainer = document.getElementById("suggestions");

    if (!searchInput) return;

    // Combined product data
    const allProducts = {};

    // Add plants data
    if (typeof plantproducts !== "undefined") {
        Object.keys(plantproducts).forEach(key => {
            allProducts[key] = {
                ...plantproducts[key],
                type: 'plant',
                detailPage: 'product-detail.html'
            };
        });
    }

    // Add pots data  
    if (typeof products !== "undefined") {
        Object.keys(products).forEach(key => {
            allProducts[key] = {
                ...products[key],
                type: 'pot',
                detailPage: 'pots-detail.html',
                price: products[key].prices ? Object.values(products[key].prices)[0] : 0,
                images: products[key].image || []
            };
        });
    }



    // Search input event listener
    searchInput.addEventListener("input", function () {
        const searchTerm = this.value.trim().toLowerCase();

        if (searchTerm.length === 0) {
            hideSuggestions();
            return;
        }

        if (searchTerm.length >= 2) {
            showSuggestions(searchTerm);
        }
    });

    // Enter key to open search results in new tab
    searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            const searchTerm = this.value.trim();

            if (searchTerm.length > 0) {
                openSearchResults(searchTerm);
                hideSuggestions();
            }
        }
    });

    // Hide suggestions when clicking outside
    document.addEventListener("click", function (e) {
        if (!searchInput.contains(e.target) &&
            (!suggestionsContainer || !suggestionsContainer.contains(e.target))) {
            hideSuggestions();
        }
    });

    // Show suggestions dropdown
    function showSuggestions(searchTerm) {
        if (!suggestionsContainer) return;

        const matchedProducts = [];

        Object.keys(allProducts).forEach(key => {
            const product = allProducts[key];
            const productName = product.name.toLowerCase();

            if (productName.includes(searchTerm)) {
                matchedProducts.push({
                    key: key,
                    ...product
                });
            }
        });

        if (matchedProducts.length > 0) {
            displaySuggestions(matchedProducts.slice(0, 6)); // Show max 6 suggestions
        } else {
            showNoSuggestions();
        }
    }

    // Display suggestions in dropdown
    function displaySuggestions(products) {
        if (!suggestionsContainer) return;

        suggestionsContainer.innerHTML = "";
        suggestionsContainer.style.display = "block";

        products.forEach(product => {
            const suggestionItem = document.createElement("div");
            suggestionItem.className = "suggestion-item";

            // Get first image
            const imageUrl = product.images && product.images.length > 0
                ? product.images[0]
                : 'https://via.placeholder.com/50x50?text=No+Image';

            suggestionItem.innerHTML = `
                <img src="${imageUrl}" alt="${product.name}" 
                     style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; margin-right: 10px;">
                <div style="flex: 1;">
                    <div style="font-weight: 500; color: #333; margin-bottom: 2px;">${product.name}</div>
                    <div style="font-size: 0.9em; color: #2c5530; font-weight: 600; margin-bottom: 2px;">₹${product.price}</div>
                    <div style="font-size: 0.8em; color: #999; text-transform: capitalize;">${product.type}</div>
                </div>
            `;

            // Click to navigate to product detail
            suggestionItem.addEventListener("click", function () {
                navigateToProduct(product.key, product.detailPage);
                hideSuggestions();
                searchInput.value = ""; // Clear search after selection
            });

            suggestionsContainer.appendChild(suggestionItem);
        });

        // Add "View All Results" option
        const viewAllItem = document.createElement("div");
        viewAllItem.className = "suggestion-item view-all-item";
        viewAllItem.style.borderTop = "2px solid #eee";
        viewAllItem.style.backgroundColor = "#f8f9fa";
        viewAllItem.innerHTML = `
            <div style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: #2c5530; border-radius: 4px; margin-right: 10px;">
                <span style="color: white; font-size: 1.2em;">🔍</span>
            </div>
            <div style="flex: 1;">
                <div style="font-weight: 500; color: #2c5530;">View all search results</div>
                <div style="font-size: 0.9em; color: #666;">Press Enter or click here</div>
            </div>
        `;

        viewAllItem.addEventListener("click", function () {
            openSearchResults(searchInput.value.trim());
            hideSuggestions();
        });

        suggestionsContainer.appendChild(viewAllItem);
    }

    // Navigate to appropriate product detail page
    function navigateToProduct(productKey, detailPage) {
        window.open(`${detailPage}?id=${productKey}`, '_blank');
    }

    // Open search results page in new tab
    function openSearchResults(searchTerm) {
        const searchUrl = `search-results.html?q=${encodeURIComponent(searchTerm)}`;
        window.open(searchUrl, '_blank');
    }

    // Show no suggestions message
    function showNoSuggestions() {
        if (!suggestionsContainer) return;

        suggestionsContainer.innerHTML = `
            <div class="suggestion-item" style="justify-content: center; color: #666; font-style: italic;">
                No products found
            </div>
            <div class="suggestion-item view-all-item" style="border-top: 2px solid #eee; background-color: #f8f9fa;">
                <div style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: #2c5530; border-radius: 4px; margin-right: 10px;">
                    <span style="color: white; font-size: 1.2em;">🔍</span>
                </div>
                <div style="flex: 1;">
                    <div style="font-weight: 500; color: #2c5530;">Search all products</div>
                    <div style="font-size: 0.9em; color: #666;">Press Enter to see more results</div>
                </div>
            </div>
        `;
        suggestionsContainer.style.display = "block";

        // Add click handler for "Search all products"
        const viewAllItem = suggestionsContainer.querySelector('.view-all-item');
        if (viewAllItem) {
            viewAllItem.addEventListener("click", function () {
                openSearchResults(searchInput.value.trim());
                hideSuggestions();
            });
        }
    }

    // Hide suggestions dropdown
    function hideSuggestions() {
        if (suggestionsContainer) {
            suggestionsContainer.style.display = "none";
        }
    }

    // Optional: Add search button functionality
    const searchButton = document.querySelector('.search-box button, #searchBtn');
    if (searchButton) {
        searchButton.addEventListener("click", function () {
            const searchTerm = searchInput.value.trim();
            if (searchTerm.length > 0) {
                openSearchResults(searchTerm);
                hideSuggestions();
            }
        });
    }
});

// CSS styles for suggestions (add to your style.css)
const suggestionStyles = `
    .suggestion-item {
        padding: 10px;
        border-bottom: 1px solid #eee;
        cursor: pointer;
        display: flex;
        align-items: center;
        transition: background-color 0.2s;
    }

    .suggestion-item:last-child {
        border-bottom: none;
    }

    .suggestion-item:hover {
        background-color: #f5f5f5;
    }

    .view-all-item:hover {
        background-color: #e8f5e8 !important;
    }

    #suggestions {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        display: none;
        max-height: 400px;
        overflow-y: auto;
        margin-top: 5px;
    }
`;

// Inject styles if they don't exist
if (!document.querySelector('#suggestion-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'suggestion-styles';
    styleSheet.textContent = suggestionStyles;
    document.head.appendChild(styleSheet);
}



// slider 

document.addEventListener("DOMContentLoaded", function () {
    const container = document.querySelector(".shop-collection");
    if (!container) return;

    let scrollAmount = 0;
    const slideInterval = 3000; // 3 sec auto slide

    setInterval(() => {
        if (window.innerWidth <= 768) {  // only on mobile
            scrollAmount += container.clientWidth;
            if (scrollAmount >= container.scrollWidth) {
                scrollAmount = 0;
            }
            container.scrollTo({
                left: scrollAmount,
                behavior: "smooth"
            });
        }
    }, slideInterval);
});

// ============================================
// SLIDER FUNCTIONALITY (Only for index.html)
// ============================================

let autoScrollInterval;

function scrollSlider(direction) {
    const slider = document.querySelector('.product-grid');
    if (!slider) return; // ✅ Safety check

    const cardWidth = document.querySelector('.product-card').offsetWidth +
        parseInt(getComputedStyle(document.querySelector('.product-grid')).gap);
    slider.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
    updateIndicators();
}

function scrollToCard(index) {
    const slider = document.querySelector('.product-grid');
    if (!slider) return; // ✅ Safety check

    const cardWidth = document.querySelector('.product-card').offsetWidth +
        parseInt(getComputedStyle(document.querySelector('.product-grid')).gap);
    slider.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    updateIndicators();
}

function updateIndicators() {
    const slider = document.querySelector('.product-grid');
    if (!slider) return; // ✅ Safety check

    const cardWidth = document.querySelector('.product-card').offsetWidth +
        parseInt(getComputedStyle(document.querySelector('.product-grid')).gap);
    const scrollPosition = slider.scrollLeft;
    const index = Math.round(scrollPosition / cardWidth);
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
}

function createIndicators() {
    const slider = document.querySelector('.product-grid');
    const cards = document.querySelectorAll('.product-card');
    const indicatorsContainer = document.querySelector('.slider-indicators');

    // ✅ Check if elements exist
    if (!slider || !cards.length || !indicatorsContainer) {
        console.log('⚠️ Slider elements not found - skipping slider initialization');
        return;
    }

    indicatorsContainer.innerHTML = '';
    cards.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            scrollToCard(index);
            stopAutoScroll();
            setTimeout(startAutoScroll, 5000);
        });
        indicatorsContainer.appendChild(indicator);
    });
}

function startAutoScroll() {
    const slider = document.querySelector('.product-grid');
    if (!slider) return; // ✅ Safety check

    autoScrollInterval = setInterval(() => {
        const cardWidth = document.querySelector('.product-card').offsetWidth +
            parseInt(getComputedStyle(document.querySelector('.product-grid')).gap);
        const maxScroll = slider.scrollWidth - slider.clientWidth;

        if (slider.scrollLeft >= maxScroll - 1) {
            slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
        updateIndicators();
    }, 3000);
}

function stopAutoScroll() {
    clearInterval(autoScrollInterval);
}

// ✅ Initialize slider only if elements exist
document.addEventListener('DOMContentLoaded', function () {
    // Check if we're on a page with slider
    const sliderContainer = document.querySelector('.slider-container');

    if (sliderContainer) {
        console.log('✅ Initializing slider...');
        createIndicators();
        startAutoScroll();

        // Pause auto-scroll on hover or touch
        sliderContainer.addEventListener('mouseenter', stopAutoScroll);
        sliderContainer.addEventListener('touchstart', stopAutoScroll);

        // Resume auto-scroll when not interacting
        sliderContainer.addEventListener('mouseleave', startAutoScroll);
        sliderContainer.addEventListener('touchend', startAutoScroll);

        // Pause auto-scroll when clicking navigation buttons
        document.querySelectorAll('.slider-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                stopAutoScroll();
                setTimeout(startAutoScroll, 5000);
            });
        });

        // Update indicators on scroll
        const productGrid = document.querySelector('.product-grid');
        if (productGrid) {
            productGrid.addEventListener('scroll', updateIndicators);
        }

        // Reset scroll position and auto-scroll on window resize
        window.addEventListener('resize', () => {
            const slider = document.querySelector('.product-grid');
            if (slider) {
                slider.scrollLeft = 0;
                createIndicators();
                stopAutoScroll();
                startAutoScroll();
            }
        });
    } else {
        console.log('⚠️ No slider container found - skipping slider initialization');
    }
});


// Add this to script.js (or products.js if that's where productMap/generateProductMap is defined)

// Global product map generator (if not already defined elsewhere)
window.generateProductMap = function () {
    window.productMap = {}; // Combine plants and pots data
    if (typeof plantproducts !== 'undefined') {
        Object.keys(plantproducts).forEach(key => {
            window.productMap[key] = { ...plantproducts[key], type: 'plant', detailPage: 'product-detail.html' };
        });
    }
    if (typeof products !== 'undefined') { // Assuming 'products' is your pots data object from pots-data.js
        Object.keys(products).forEach(key => {
            window.productMap[key] = { ...products[key], type: 'pot', detailPage: 'pots-detail.html' };
        });
    }
    console.log('Product map generated with plants and pots');
};

// Global click handler for all cards (plants and pots)
window.handleClick = function (event) {
    // Find the closest card element
    let card = event.target.closest('.product-card, .category-card, .plant-card, .pot-card');
    if (!card) return; // Not a valid card click

    // Get the product ID from data attribute
    let productId = card.dataset.productId; // Note: dataset converts 'data-product-id' to 'productId'
    if (!productId) {
        console.error('No data-product-id found on card');
        return;
    }

    // Determine the detail page based on card class (or type from productMap)
    let detailPage = 'product-detail.html'; // Default to plants
    if (card.classList.contains('pot-card')) {
        detailPage = 'pots-detail.html';
    } else if (window.productMap && window.productMap[productId]) {
        detailPage = window.productMap[productId].detailPage; // Fallback using productMap
    }

    // Redirect to the detail page with product ID
    window.location.href = `${detailPage}?id=${encodeURIComponent(productId)}`;
    // Or use window.open(`${detailPage}?id=${encodeURIComponent(productId)}`, '_blank'); for new tab
};


// Slugify function to convert titles to product IDs (matches your data slugs)
function slugify(text) {
    return text.toLowerCase()
        .replace(/\s+/g, '-')    // Replace spaces with -
        .replace(/[^\w-]/g, '')   // Remove non-word chars
        .replace(/--+/g, '-')     // Replace multiple - with single -
        .replace(/^-+/, '')       // Trim - from start
        .replace(/-+$/, '');      // Trim - from end
}

// Function to set data-product-id on all plant cards based on title
function setPlantProductIds() {
    const plantCards = document.querySelectorAll('.product-card, .category-card, .plant-card');
    plantCards.forEach(card => {
        const titleElem = card.querySelector('.card-title');
        if (titleElem && !card.dataset.productId) {  // Only set if not already present
            const title = titleElem.textContent.trim();
            card.dataset.productId = slugify(title);
            console.log(`Set data-product-id="${card.dataset.productId}" for "${title}"`);
        }
    });
}

// Update renderIndexPlants to include data-product-id
function renderIndexPlants() {
    if (typeof plantproducts === 'undefined') {
        console.error('❌ plantproducts not found for index.html section');
        return;
    }

    console.log('✅ Rendering dynamic plants section on index.html');

    const section = document.querySelector('#dynamic-plants-section');

    if (!section) {
        console.error('❌ #dynamic-plants-section not found!');
        return;
    }

    const products = Object.entries(plantproducts).slice(0, 16);
    const productsPerGrid = 4;
    const gridsNeeded = Math.ceil(products.length / productsPerGrid);

    const existingGrids = section.querySelectorAll('.best-selling-grid');
    existingGrids.forEach(grid => grid.remove());

    const grids = [];
    for (let i = 0; i < gridsNeeded; i++) {
        const grid = document.createElement('div');
        grid.className = 'best-selling-grid';
        section.appendChild(grid);
        grids.push(grid);
    }

    let currentGrid = 0;
    let itemsInCurrentGrid = 0;

    products.forEach(([slug, product]) => {
        const card = document.createElement('div');
        card.className = 'plant-card';
        card.dataset.productId = slug;  // ✅ Add data-product-id here

        const image = product.images && product.images.length > 0
            ? product.images[0]
            : 'https://via.placeholder.com/300x300?text=No+Image';

        let discountBadge = '';
        if (product.oldPrice && product.price) {
            const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
            discountBadge = `<span class="discount-badge">${discount}% OFF</span>`;
        }

        card.innerHTML = `
            ${discountBadge}
            <img src="${image}" alt="${product.name}" />
            <div class="btn-content">
                <p class="card-title">${product.name}</p>
                <div class="price">
                    ₹${product.price} ${product.oldPrice ? `<del>₹${product.oldPrice}</del>` : ''}
                </div>
                <button class="btn-product" type="button">View Product</button>
            </div>
        `;

        if (grids[currentGrid]) {
            grids[currentGrid].appendChild(card);
            itemsInCurrentGrid++;

            if (itemsInCurrentGrid >= productsPerGrid) {
                currentGrid++;
                itemsInCurrentGrid = 0;
            }
        }
    });

    console.log(`✅ Rendered ${products.length} plants in index.html section`);

    // Add click events to dynamically created plant cards
    if (typeof window.handleClick === 'function') {
        section.querySelectorAll(".btn-product").forEach((btn) => {
            btn.addEventListener("click", window.handleClick);
        });

        section.querySelectorAll(".plant-card img").forEach((img) => {
            img.style.cursor = "pointer";
            img.addEventListener("click", window.handleClick);
        });
    }
}

// In your existing DOMContentLoaded (update the setTimeout block)
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(() => {
        console.log('🚀 Initializing global click events...');

        // Generate productMap
        if (typeof window.generateProductMap === 'function') {
            window.generateProductMap();
            console.log('✅ ProductMap generated');
        }

        // ✅ Call to set data-product-id on static plant cards
        setPlantProductIds();

        // Add click events to ALL existing elements
        if (typeof window.handleClick === 'function') {
            // Product cards (Best Sellers, Category cards, etc.)
            document.querySelectorAll(".btn-product").forEach((btn) => {
                btn.addEventListener("click", window.handleClick);
            });

            document.querySelectorAll(".product-card img, .category-card img, .plant-card img, .pot-card img").forEach((img) => {
                img.style.cursor = "pointer";
                img.addEventListener("click", window.handleClick);
            });

            console.log('✅ Global click events added to all cards');
        } else {
            console.error('❌ handleClick function not found!');
        }

        console.log('🎉 Index page initialization complete!');
    }, 300);
});