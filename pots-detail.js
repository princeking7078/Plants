const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

let selectedSize = null;
let currentPrice = 0;
const qtyInput = document.querySelector(".quantity input");

if (product) {
    document.getElementById("productImage").src = product.image[0];
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productDesc").textContent = product.desc;

    const thumbnailContainer = document.getElementById("thumbnailContainer");
    product.image.forEach((imgSrc, idx) => {
        const thumb = document.createElement("img");
        thumb.src = imgSrc;
        if (idx === 0) thumb.classList.add("active");
        thumb.addEventListener("click", () => {
            document.getElementById("productImage").src = imgSrc;
            document
                .querySelectorAll(".thumbnails img")
                .forEach((t) => t.classList.remove("active"));
            thumb.classList.add("active");
            currentIndex = idx; // update currentIndex on thumbnail click
        });
        thumbnailContainer.appendChild(thumb);
    });

    const sizeOptions = document.getElementById("sizeOptions");
    Object.keys(product.prices).forEach((size, index) => {
        const btn = document.createElement("button");
        btn.textContent = size;
        btn.classList.add("size-btn");
        btn.dataset.size = size;
        if (index === 0) {
            btn.classList.add("active");
            selectedSize = size;
            currentPrice = product.prices[size];
            updatePrice();
        }
        btn.addEventListener("click", function () {
            document
                .querySelectorAll(".size-btn")
                .forEach((b) => b.classList.remove("active"));
            this.classList.add("active");
            selectedSize = this.dataset.size;
            currentPrice = product.prices[selectedSize];
            updatePrice();
        });
        sizeOptions.appendChild(btn);
    });
} else {
    document.querySelector("main").innerHTML = "<p>Product not found!</p>";
}

function updatePrice() {
    document.getElementById("productPrice").textContent = `₹${currentPrice}`;
}

document.querySelector(".dec").onclick = () => {
    if (qtyInput.value > 1) qtyInput.value--;
};
document.querySelector(".inc").onclick = () => {
    if (qtyInput.value < 99) qtyInput.value++;
};

// ✅ Arrow Navigation: change main image on arrow click
const mainImg = document.getElementById("productImage");
const thumbs = Array.from(document.querySelectorAll(".thumbnails img"));

let currentIndex = 0; // Current shown image index

// Initialize currentIndex by finding which thumbnail is active initially
function initCurrentIndex() {
    currentIndex = thumbs.findIndex((t) => t.classList.contains("active"));
}
initCurrentIndex();

function updateMainImage(index) {
    if (index < 0 || index >= thumbs.length) return; // bounds check
    mainImg.src = thumbs[index].src;

    thumbs.forEach((t) => t.classList.remove("active"));
    thumbs[index].classList.add("active");

    currentIndex = index;
}

document.querySelector(".arrow.left").onclick = () => {
    if (currentIndex > 0) {
        updateMainImage(currentIndex - 1);
    }
};

document.querySelector(".arrow.right").onclick = () => {
    if (currentIndex < thumbs.length - 1) {
        updateMainImage(currentIndex + 1);
    }
};

// ✅ Swipe for mobile
let startX = 0;
mainImg.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
mainImg.addEventListener("touchend", (e) => {
    let diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) {
        let activeIndex = thumbs.findIndex((t) => t.classList.contains("active"));
        if (diff < 0 && activeIndex < thumbs.length - 1) thumbs[activeIndex + 1].click();
        if (diff > 0 && activeIndex > 0) thumbs[activeIndex - 1].click();
    }
});

function addToCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({
        name: product.name,
        image: product.image[0],
        price: currentPrice,
        size: selectedSize,
        quantity: parseInt(qtyInput.value),
    });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "cart.html";
}
function buyNow() {
    let orderData = {
        name: product.name,
        image: product.image[0],
        price: currentPrice,
        size: selectedSize,
        quantity: parseInt(qtyInput.value),
    };
    localStorage.setItem("orderProduct", JSON.stringify(orderData));
    window.location.href = "order.html";
}


// ✅ Show Related Pots Products
function renderRelatedProductsPots() {
    const params = new URLSearchParams(window.location.search);
    const currentId = params.get('id');

    const relatedSection = document.querySelector(".related-products .related-list");
    if (!relatedSection) return;

    relatedSection.innerHTML = "";

    Object.keys(products)
        .filter(id => id && id !== currentId && products[id].name) // valid + not current product
        .slice(0, 12) // 8–12 products
        .forEach(id => {
            const item = products[id];
            const li = document.createElement("li");
            li.classList.add("related-item");
            li.style.border = "1px solid #ddd";
            li.style.borderRadius = "6px";
            li.style.overflow = "hidden";
            li.style.cursor = "pointer";
            li.innerHTML = `
                <img src="${item.image[0]}" alt="${item.name}" style="width:100%;object-fit:cover;">
                <div style="padding:10px;text-align:center;">
                    <p style="font-size:0.9rem;margin:5px 0;">${item.name}</p>
                    <p style="color:green;font-weight:bold;">₹${Object.values(item.prices)[0]}</p>
                </div>
            `;
            // ✅ Click → open detail page
            li.addEventListener("click", () => {
                window.location.href = `pots-detail.html?id=${id}`;
            });

            relatedSection.appendChild(li);
        });
}

// Run after DOM loads
document.addEventListener("DOMContentLoaded", renderRelatedProductsPots);
