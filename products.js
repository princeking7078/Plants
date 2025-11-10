// products.js - Updated with dynamic rendering

// const productMap = {
//     "Areca Palm Plant XL": "areca-palm",
//     "Broken Heart Plant": "broken-heart",
//     "jade Plant Mini": "jade-mini",
//     "Bamboo Palm Plant": "bamboo-palm",
//     "Money Plant Golden": "money-plant-golden",
//     "Money Plant": "money-plant",
//     "Tulsi": "tulsi",
//     "Snake Plant": "snake-plant",
//     "Rose Plant": "rose-plant",
//     "Peace lily Plant": "peace-lily",
//     "Anthurium Red Plant": "anthurium-red",
//     "Poinsettia Pink Plant": "poinsettia-pink",
//     "Ixora(Rugmini) Plant - Pink": "ixora-pink",
//     "Monstera Deliciosa Plant": "monstera",
//     "Peperomia Green Plant": "peperomia-green",
//     "Croton Petra XL": "croton-xl",
//     "Bird of Paradise Plant - XL": "bird-paradise",
//     "Chlorophytum Spider Plant": "spider-plant",
//     "Draceana Dara Singh - XL": "draceana-xl",
//     "Fiddle Leaf Fig Plant": "fiddle-leaf",
//     "ZZ Plant": "zz-plant",
//     "Aloe Vera": "aloe-vera",
//     "Syngonium Pink Plant": "syngonium-pink",
//     "Arica Palm": "arica-palm",
//     "Marigold Plant": "marigold-Plant"
// };
// ============================================
// products.js - Complete Working Code
// ============================================

// ============================================
// GLOBAL VARIABLE: ProductMap
// ============================================
let productMap = {};


// ============================================
// HELPER FUNCTION: Generate Slug from Name
// ============================================
// KAM: Product name se automatic slug banata hai
// EXAMPLE: "Money Plant Golden" -> "money-plant-golden"

function generateSlug(name) {
    return name
        .toLowerCase()                    // Lowercase
        .trim()                          // Extra spaces remove
        .replace(/[^\w\s-]/g, '')        // Special characters remove
        .replace(/\s+/g, '-')            // Spaces ko "-" se replace
        .replace(/-+/g, '-');            // Multiple "-" ko single "-" se replace
}


// ============================================
// FUNCTION 1: Generate ProductMap
// ============================================
// KAM: plants-data.js se automatically productMap banata hai

function generateProductMap() {
    if (typeof plantproducts !== 'undefined') {
        productMap = {};

        Object.entries(plantproducts).forEach(([slug, product]) => {
            // Original slug use karo (jo plants-data.js me hai)
            productMap[product.name] = slug;
        });

        console.log('✅ ProductMap generated with', Object.keys(productMap).length, 'products');
        console.log('📋 ProductMap:', productMap);
    } else {
        console.error('❌ plantproducts not found! Check plants-data.js');
    }
}


// ============================================
// FUNCTION 2: Click Handler
// ============================================
// KAM: Product par click karne par detail page par redirect karta hai

function handleClick(event) {
    const card = event.target.closest(".plant-card, .category-card, .product-card");
    const nameElement = card?.querySelector(".card-title") || card?.querySelector("h3");

    if (!nameElement) {
        alert("Product name not found!");
        return;
    }

    const productName = nameElement.textContent.trim();

    // First try: productMap se slug dhundo
    let id = productMap[productName];

    // Second try: Agar nahi mila to auto-generate karo
    if (!id) {
        id = generateSlug(productName);
        console.log(`⚠️ Slug not found in productMap, auto-generated: "${productName}" -> "${id}"`);
    }

    if (id) {
        console.log(`✅ Redirecting to: product-detail.html?id=${id}`);
        window.location.href = `product-detail.html?id=${id}`;
    } else {
        alert("❌ Product not found: " + productName);
        console.log("Missing in productMap:", productName);
    }
}


// ============================================
// FUNCTION 3: Render All Products (Main Function)
// ============================================
// KAM: plants-data.js ke SARE products ko page par display karta hai

function renderAllProducts() {
    // STEP 1: Check plantproducts
    if (typeof plantproducts === 'undefined') {
        console.error('❌ plantproducts not found! Make sure plants-data.js is loaded');
        return;
    }

    console.log('✅ Found', Object.keys(plantproducts).length, 'products in plantproducts');

    // STEP 2: Find section container
    const section = document.querySelector('.section-white');

    if (!section) {
        console.error('❌ .section-white container not found!');
        return;
    }

    // STEP 3: Calculate grids needed
    const products = Object.entries(plantproducts);
    const totalProducts = products.length;
    const productsPerGrid = 4;
    const gridsNeeded = Math.ceil(totalProducts / productsPerGrid);

    console.log(`✅ Creating ${gridsNeeded} grids for ${totalProducts} products`);

    // STEP 4: Remove existing grids
    const existingGrids = section.querySelectorAll('.best-selling-grid');
    existingGrids.forEach(grid => grid.remove());

    // STEP 5: Create new grids
    const grids = [];
    for (let i = 0; i < gridsNeeded; i++) {
        const grid = document.createElement('div');
        grid.className = 'best-selling-grid';
        section.appendChild(grid);
        grids.push(grid);
    }

    // STEP 6: Render products
    let currentGrid = 0;
    let itemsInCurrentGrid = 0;
    let totalRendered = 0;

    products.forEach(([slug, product]) => {
        // Create card
        const card = document.createElement('div');
        card.className = 'plant-card';

        // Get image
        const image = product.images && product.images.length > 0
            ? product.images[0]
            : 'https://via.placeholder.com/300x300?text=No+Image';

        // Set card HTML
        card.innerHTML = `
            <img src="${image}" alt="${product.name}" />
            <div class="btn-content">
                <p class="card-title">${product.name}</p>
                <div class="price">
                    ₹${product.price} ${product.oldPrice ? `<del>₹${product.oldPrice}</del>` : ''}
                </div>
                <button class="btn-product" type="button">View Product</button>
            </div>
        `;

        // Add to grid
        if (grids[currentGrid]) {
            grids[currentGrid].appendChild(card);
            itemsInCurrentGrid++;
            totalRendered++;

            // Move to next grid after 4 items
            if (itemsInCurrentGrid >= productsPerGrid) {
                currentGrid++;
                itemsInCurrentGrid = 0;
            }
        }
    });

    console.log(`✅ Successfully rendered ${totalRendered} products`);

    // Generate productMap after rendering
    generateProductMap();
}


// ============================================
// FUNCTION 4: Add Click Events
// ============================================
// KAM: Buttons aur images par click events lagata hai

function addClickEvents() {
    // Add click on buttons
    document.querySelectorAll(".btn-product").forEach((btn) => {
        btn.addEventListener("click", handleClick);
    });

    // Add click on images
    document.querySelectorAll(".product-card img, .category-card img, .plant-card img").forEach((img) => {
        img.style.cursor = "pointer";
        img.addEventListener("click", handleClick);
    });

    console.log('✅ Click events added to all products');
}


// ============================================
// EXPOSE FUNCTIONS TO WINDOW (for HTML script)
// ============================================
window.renderAllProducts = renderAllProducts;
window.addClickEvents = addClickEvents;
window.generateProductMap = generateProductMap;
window.handleClick = handleClick;
window.generateSlug = generateSlug;