const productParams = new URLSearchParams(window.location.search);
const productId = productParams.get('id') || productParams.get('name');

let product;
if (typeof plantproducts !== "undefined") {
    product = plantproducts[productId];
} else if (typeof potsproducts !== "undefined") {
    product = potsproducts[productId];
}

if (!product) {
    // Handle product not found
    console.log("Product not found");
} else if (product) {
    const productTitle = document.querySelector('.product-info h1');
    const priceElement = document.querySelector('.price');
    const mainImg = document.getElementById('main-img');
    const thumbnails = document.getElementById('thumbnails');

    if (productTitle) productTitle.innerText = product.name;
    if (priceElement) priceElement.innerText = `₹${product.price}`;

    if (mainImg && product.images && product.images.length > 0) {
        mainImg.src = product.images[0];
    }

    if (thumbnails && product.images) {
        product.images.forEach((img, i) => {
            const thumb = document.createElement('img');
            thumb.src = img;
            thumb.onclick = () => {
                currentIndex = i;
                if (mainImg) mainImg.src = img;
            }
            thumbnails.appendChild(thumb);
        });
    }
}

// DOM load hone ke baad
document.addEventListener('DOMContentLoaded', () => {
    const productParams = new URLSearchParams(window.location.search);
    const productId = productParams.get('id') || productParams.get('name');

    let product;
    if (typeof plantproducts !== "undefined") {
        product = plantproducts[productId];
    } else if (typeof potsproducts !== "undefined") {
        product = potsproducts[productId];
    }

    if (product) {
        const descEl = document.querySelector('.description');
        if (descEl) {
            descEl.innerText = product.description;
        }

        // ✅ Size Display
        if (product.size) {
            document.getElementById('plant-size').textContent = product.size;
            document.querySelector('.plant-size').style.display = 'block';
        } else {
            document.querySelector('.plant-size').style.display = 'none';
        }

        // ✅ Care Details Display - CORRECTED PROPERTY NAMES
        if (product.care) {
            document.getElementById('care-light').textContent = product.care.lightRequirements || "Information not available";
            document.getElementById('care-watering').textContent = product.care.wateringInstructions || "Information not available";
            document.getElementById('care-temperature').textContent = product.care.temperatureRange || "Information not available";
            document.getElementById('care-humidity').textContent = product.care.humidityNeeds || "Information not available";
            document.getElementById('care-fertilizer').textContent = product.care.fertilizerSchedule || "Information not available";
            document.querySelector('.plant-care').style.display = 'block';
        } else {
            document.querySelector('.plant-care').style.display = 'none';
        }
    }
});

// ===== Slider Logic (Safe) =====
let currentIndex = 0;

const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

if (prevBtn) {
    prevBtn.onclick = () => showSlide(currentIndex - 1);
}

if (nextBtn) {
    nextBtn.onclick = () => showSlide(currentIndex + 1);
}

function showSlide(index) {
    if (product && product.images) {
        currentIndex = (index + product.images.length) % product.images.length;
        const mainImg = document.getElementById('main-img');
        if (mainImg) {
            mainImg.src = product.images[currentIndex];
        }
    }
}

// ===== Quantity Controls (Safe) =====
const qtyInput = document.querySelector('.quantity input');
const decBtn = document.querySelector('.dec');
const incBtn = document.querySelector('.inc');

if (decBtn && qtyInput) {
    decBtn.onclick = () => {
        if (qtyInput.value > 1) qtyInput.value--;
    }
}

if (incBtn && qtyInput) {
    incBtn.onclick = () => {
        if (qtyInput.value < 99) qtyInput.value++;
    }
}

// ===== Add to Cart (Safe) =====
const addToCartBtn = document.querySelector('.add-to-cart-btn');

if (addToCartBtn && product) {
    addToCartBtn.onclick = () => {
        const selectedSizeBtn = document.querySelector('.size-options .selected');
        const productData = {
            id: productId,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size: selectedSizeBtn ? selectedSizeBtn.innerText : "",
            quantity: qtyInput ? parseInt(qtyInput.value) : 1
        };

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existing = cart.find(item => item.id === productData.id);

        if (existing) {
            existing.quantity += productData.quantity;
        } else {
            cart.push(productData);
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.location.href = 'cart.html';
    };
}

// ===== Buy Now Button =====
const buyNowBtn = document.querySelector('.buy-now-btn');

if (buyNowBtn && product) {
    buyNowBtn.onclick = () => {
        const selectedSizeBtn = document.querySelector('.size-options .selected');
        const productData = {
            id: productId,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size: selectedSizeBtn ? selectedSizeBtn.innerText : "",
            quantity: qtyInput ? parseInt(qtyInput.value) : 1,
            link: window.location.href
        };

        localStorage.setItem('orderProduct', JSON.stringify(productData));
        localStorage.removeItem('orderProducts');
        window.location.href = 'order.html';
    };
}

// ===== Size Selection (Safe) =====
const sizeButtons = document.querySelectorAll(".size-options button");

sizeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        sizeButtons.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
    });
});

// ===== Related Products (Safe) =====
function renderRelatedProducts() {
    const relatedSection = document.querySelector(".related-products .related-list");

    if (!relatedSection) return;

    relatedSection.innerHTML = "";

    Object.keys(plantproducts)
        .filter(id => id !== productId)
        .slice(0, 12)
        .forEach(id => {
            const item = plantproducts[id];
            const li = document.createElement("li");
            li.classList.add("related-item");
            li.style.border = "1px solid #ddd";
            li.style.borderRadius = "6px";
            li.style.overflow = "hidden";

            li.innerHTML = `
                <img src="${item.images[0]}" alt="${item.name}" class="related-img">
                <div class="related-info">
                    <p class="related-name">${item.name}</p>
                    <p class="related-price">₹${item.price}</p>
                    <button class="quick-add">Quick Add</button>
                </div>
            `;

            li.querySelector("img").addEventListener("click", () => {
                window.location.href = `product-detail.html?id=${id}`;
            });

            li.querySelector("button").addEventListener("click", () => {
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                const alertBox = document.getElementById("customAlert");
                if (alertBox) {
                    alertBox.style.display = "block";
                    setTimeout(() => {
                        alertBox.style.display = "none";
                    }, 2000);
                }

                cart.push({
                    id,
                    name: item.name,
                    price: item.price,
                    image: item.images[0],
                    size: "",
                    quantity: 1
                });
                localStorage.setItem("cart", JSON.stringify(cart));
            });

            relatedSection.appendChild(li);
        });
}

document.addEventListener("DOMContentLoaded", renderRelatedProducts);