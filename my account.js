
// Utility functions
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

// Sections management
const sections = {
    profile: $('#profile-section'),
    orders: $('#orders-section'),
    cart: $('#cart-section'),
    addresses: $('#addresses-section'),
    wishlist: $('#wishlist-section'),
    settings: $('#settings-section')
};

const navItems = $$('.nav-item');
const profileMenu = $('#profileMenu');
const loginPrompt = $('#loginPrompt');
const profileContent = $('#profileContent');
let editingAddressId = null;

function showSection(sectionKey) {
    Object.values(sections).forEach(s => s.style.display = 'none');
    sections[sectionKey].style.display = 'block';
    navItems.forEach(n => n.classList.remove('active'));
    $(`.nav-item[data-section="${sectionKey}"]`).classList.add('active');
    if (sectionKey === 'profile') loadProfile();
    if (sectionKey === 'addresses') loadAddresses();
}

// Modal functions
function openModal(modalId) {
    $(`#${modalId}`).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    $(`#${modalId}`).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modals on outside click
$$('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal.id);
    });
});

// Profile photo upload
$('#photoUpload').addEventListener('change', uploadProfilePhoto);

function uploadProfilePhoto(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            $('#profileImage').src = e.target.result;
            $('#sidebarAvatar').src = e.target.result;
            let currentUser = getCurrentUser();
            if (currentUser) {
                currentUser.profileImage = e.target.result;
                setCurrentUser(currentUser);
            }
            event.target.value = ''; // Reset input
        };
        reader.readAsDataURL(file);
    }
}

// User management
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const idx = users.findIndex(u => u.uid === user.uid || u.email === user.email);
    if (idx > -1) {
        users[idx] = user;
    } else {
        users.push(user);
    }
    localStorage.setItem('users', JSON.stringify(users));
}

// Upgraded Profile Edit with Modal
$('#editProfileBtn').addEventListener('click', () => {
    const user = getCurrentUser();
    if (!user) return alert('Please login first');
    // Populate form
    $('#editFirstName').value = user.firstName || '';
    $('#editLastName').value = user.lastName || '';
    $('#editEmail').value = user.email || '';
    $('#editPhone').value = user.phone || '';
    $('#editAddress').value = user.address || '';
    openModal('editModal');
});

$('#closeEditModal, #cancelEditBtn').addEventListener('click', () => closeModal('editModal'));

$('#editProfileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) return;
    user.firstName = $('#editFirstName').value.trim();
    user.lastName = $('#editLastName').value.trim();
    user.email = $('#editEmail').value.trim();
    user.phone = $('#editPhone').value.trim();
    user.address = $('#editAddress').value.trim();
    setCurrentUser(user);
    closeModal('editModal');
    loadProfile();
    showToast('Profile updated successfully!', 'success');
});

// Upgraded Logout with Modal
$('#logoutMenuItem').addEventListener('click', () => openModal('logoutModal'));

$('#closeLogoutModal, #cancelLogoutBtn').addEventListener('click', () => closeModal('logoutModal'));

$('#confirmLogoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    closeModal('logoutModal');
    showToast('Logged out successfully!', 'info');
    window.location.href = 'my account.html';
});

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? 'var(--success)' : type === 'danger' ? 'var(--danger)' : 'var(--accent-1)'};
                color: white;
                padding: 12px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 2000;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                font-size: 14px;
            `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.style.transform = 'translateX(0)', 100);
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

function loadProfile() {
    const user = getCurrentUser();
    const isLoggedIn = !!user;
    loginPrompt.style.display = isLoggedIn ? 'none' : 'block';
    profileContent.style.display = isLoggedIn ? 'block' : 'none';
    $('#loginBtn').style.display = isLoggedIn ? 'none' : 'inline-block';
    $('#signupBtn').style.display = isLoggedIn ? 'none' : 'inline-block';
    $('#editProfileBtn').style.display = isLoggedIn ? 'inline-block' : 'none';

    if (!isLoggedIn) {
        $('#sbName').textContent = 'Guest User';
        $('#sbEmail').textContent = 'Not logged in';
        $('#sidebarAvatar').src = 'https://via.placeholder.com/100';
        // Hide logout and show guest menu
        $('#logoutMenuItem').style.display = 'none';
        $$('.profile-menu .menu-item:not(#logoutMenuItem)').forEach(mi => mi.style.display = 'block');
        return;
    }

    // Load user data
    $('#profileImage').src = user.profileImage || 'https://via.placeholder.com/100';
    $('#profileName').textContent = (user.firstName || '') + ' ' + (user.lastName || '');
    $('#profileEmail').innerHTML = `<i class="fa fa-envelope"></i> ${user.email || ''}`;
    $('#profilePhone').innerHTML = `<i class="fa fa-phone"></i> ${user.phone || ''}`;
    $('#profileAddress').innerHTML = `<i class="fa fa-map-marker-alt"></i> ${user.address || ''}`;

    // Sidebar
    $('#sbName').textContent = (user.firstName || 'User') + (user.lastName ? ' ' + user.lastName : '');
    $('#sbEmail').textContent = user.email || '';
    $('#sidebarAvatar').src = user.profileImage || 'https://via.placeholder.com/100';
    // Show logout
    $('#logoutMenuItem').style.display = 'block';
}

// Upgraded Demo Login Form with Pincode Auto-fill
$('#demoLoginBtn').addEventListener('click', () => {
    $('#demoForm').classList.add('show');
});

$('#cancelDemoBtn').addEventListener('click', () => {
    $('#demoForm').classList.remove('show');
    $('#demoFormElement').reset();
});

// Auto-fill city and state for demo pincode
$('#demoPincode').addEventListener('keyup', function () {
    const val = this.value.trim();
    if (val.length === 6 && !isNaN(val)) {
        fetch(`https://api.postalpincode.in/pincode/${val}`)
            .then(r => r.json())
            .then(data => {
                if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice.length) {
                    const po = data[0].PostOffice[0];
                    $('#demoCity').value = po.District || '';
                    $('#demoState').value = po.State || '';
                } else {
                    $('#demoCity').value = '';
                    $('#demoState').value = '';
                }
            })
            .catch(err => {
                $('#demoCity').value = '';
                $('#demoState').value = '';
            });
    }
});

$('#demoFormElement').addEventListener('submit', function (e) {
    e.preventDefault();
    const demoData = {
        firstName: $('#demoFirstName').value.trim(),
        lastName: '',
        phone: $('#demoPhone').value.trim(),
        address: `${$('#demoAddress').value.trim()}, ${$('#demoCity').value.trim()}, ${$('#demoState').value.trim()} - ${$('#demoPincode').value.trim()}`,
        email: $('#demoEmail').value.trim(),
        uid: 'demo-' + Date.now(),
        type: $('#demoType').value,
        instructions: $('#demoInstructions').value.trim(),
        isDefault: $('#demoDefault').checked,
        profileImage: null
    };

    if (!validateDemoForm(demoData)) return;

    setCurrentUser(demoData);

    // Always add address to addresses list
    const addressObj = {
        id: 'addr-demo-' + Date.now(),
        type: demoData.type,
        fullName: demoData.firstName,
        phone: demoData.phone,
        pincode: $('#demoPincode').value.trim(),
        city: $('#demoCity').value.trim(),
        state: $('#demoState').value.trim(),
        address: $('#demoAddress').value.trim(),
        instructions: demoData.instructions,
        isDefault: demoData.isDefault
    };

    let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    if (addressObj.isDefault) {
        addresses = addresses.map(a => ({ ...a, isDefault: false }));
    }
    addresses.push(addressObj);
    localStorage.setItem('addresses', JSON.stringify(addresses));

    showToast('Demo profile created! 🌱 Ready to shop.', 'success');
    $('#demoForm').classList.remove('show');
    $('#demoFormElement').reset();
    loadProfile();
    loadAddresses();
});

function validateDemoForm(data) {
    if (!/^[a-zA-Z\s]{2,}$/.test(data.firstName)) { showToast('Valid name required', 'danger'); return false; }
    if (!/^[0-9]{10}$/.test(data.phone)) { showToast('10 digit phone required', 'danger'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { showToast('Valid email required', 'danger'); return false; }
    if (!/^[0-9]{6}$/.test($('#demoPincode').value)) { showToast('6 digit pincode required', 'danger'); return false; }
    if (data.address.length < 10) { showToast('Complete address (min 10 chars)', 'danger'); return false; }
    return true;
}

/*******************************
 *  Orders with expand view
 *******************************/
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const container = $('#orders-container');
    container.innerHTML = '';
    if (orders.length === 0) {
        $('#empty-orders-msg').style.display = 'block';
        return;
    }
    $('#empty-orders-msg').style.display = 'none';

    orders.slice().reverse().forEach(order => {
        const div = document.createElement('div');
        div.className = 'order-card';
        div.innerHTML = `
                    <div class="order-row">
                        <div><strong>Order ID:</strong> ${order.orderId}</div>
                        <div class="badge">₹ ${formatCurrency(order.totalAmount)}</div>
                    </div>
                    <div class="small">${order.orderTime} • <span style="color:${order.status === 'Delivered' ? 'var(--success)' : 'var(--accent-1)'}">${order.status || 'Pending'}</span></div>
                    <div style="margin-top:8px">
                        <button class="btn ghost view-btn small" data-order-id="${order.orderId}"><i class="fa fa-eye"></i> View Details</button>
                    </div>
                    <div class="order-details" id="details-${order.orderId}">
                        <p><strong><i class="fa fa-user"></i> Name:</strong> ${order.name}</p>
                        <p><strong><i class="fa fa-phone"></i> Phone:</strong> ${order.phone}</p>
                        <p><strong><i class="fa fa-map-marker-alt"></i> Address:</strong> ${order.address}</p>
                        <p><strong><i class="fa fa-box"></i> Products:</strong> ${order.products.map(p => `<br>- ${p.name} (Qty: ${p.quantity || 1}, ₹${formatCurrency(p.price)})`).join('')}</p>
                        <p><strong><i class="fa fa-info-circle"></i> Status:</strong> ${order.status}</p>
                    </div>
                `;
        container.appendChild(div);

        const viewBtn = div.querySelector('.view-btn');
        const details = div.querySelector('.order-details');
        viewBtn.addEventListener('click', () => {
            const isExpanded = details.classList.contains('expanded');
            details.classList.toggle('expanded');
            viewBtn.innerHTML = isExpanded ? '<i class="fa fa-eye"></i> View Details' : '<i class="fa fa-eye-slash"></i> Hide Details';
        });
    });
}

function formatCurrency(amount) {
    return (amount || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

/*******************************
 *  Cart functions
 *******************************/
function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItemsDiv = $('#cart-items');
    cartItemsDiv.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="small" style="text-align:center;padding:20px;">Your cart is empty 😊<br>Add some plants!</div>';
        $('#cart-total').textContent = formatCurrency(0);
        updateCartBadge(0);
        return;
    }
    cart.forEach((item, index) => {
        total += (item.price * (item.quantity || 1));
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
                    <img src="${item.image || 'https://via.placeholder.com/150'}" alt="${item.name}">
                    <div class="item-meta">
                        <div style="display:flex;justify-content:space-between;align-items:center">
                            <strong>${item.name}</strong>
                            <div class="small">₹${formatCurrency(item.price)}</div>
                        </div>
                        <div class="small">Size: ${item.size || '-'}</div>
                        <div class="small">Qty: ${item.quantity || 1}</div>
                    </div>
                    <div class="item-actions">
                        <button class="btn ghost remove-btn small" style="background: #e74c3c; color: white;"><i class="fa fa-trash"></i> Remove</button>
                        <button class="btn order-btn small" style="background: #27ae60; color: white;"><i class="fa fa-shopping-bag"></i> Order Now</button>
                    </div>
                `;
        el.querySelector('.remove-btn').addEventListener('click', () => {
            removeItem(index);
        });
        el.querySelector('.order-btn').addEventListener('click', () => {
            placeOrder(index);
        });
        cartItemsDiv.appendChild(el);
    });
    $('#cart-total').textContent = formatCurrency(total);
    $('#cartCount').textContent = `${cart.length} item(s)`;
    updateCartBadge(cart.length);
}

function updateCartBadge(count) {
    const badge = $('#cartCountBadge');
    if (count > 0) {
        badge.textContent = count;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}

function removeItem(idx) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(idx, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    showToast('Item removed from cart', 'info');
}

// function placeOrder(index) {
//     let cart = JSON.parse(localStorage.getItem('cart') || '[]');
//     const selectedProduct = cart[index];
//     if (!selectedProduct) return showToast('Product not found', 'danger');
//     const user = getCurrentUser();
//     if (!user) return showToast('Please login to place order', 'danger');
//     const orders = JSON.parse(localStorage.getItem('orders') || '[]');
//     const order = {
//         orderId: 'ORD' + Date.now(),
//         products: [selectedProduct],
//         totalAmount: selectedProduct.price * (selectedProduct.quantity || 1),
//         name: (user.firstName || '') + ' ' + (user.lastName || ''),
//         phone: user.phone || '',
//         address: user.address || '',
//         orderTime: new Date().toLocaleString(),
//         status: 'Placed'
//     };
//     orders.push(order);
//     localStorage.setItem('orders', JSON.stringify(orders));
//     cart.splice(index, 1);
//     localStorage.setItem('cart', JSON.stringify(cart));
//     showToast(`Order placed for ${selectedProduct.name}!`, 'success');
//     loadCart();
//     loadOrders();
// }

// function placeAllOrders() {
//     let cart = JSON.parse(localStorage.getItem('cart') || '[]');
//     if (cart.length === 0) return showToast('Cart is empty', 'danger');
//     const user = getCurrentUser();
//     if (!user) return showToast('Please login to place order', 'danger');
//     const orders = JSON.parse(localStorage.getItem('orders') || '[]');
//     const order = {
//         orderId: 'ORD' + Date.now(),
//         products: [...cart],
//         totalAmount: cart.reduce((s, i) => s + (i.price * (i.quantity || 1)), 0),
//         name: (user.firstName || '') + ' ' + (user.lastName || ''),
//         phone: user.phone || '',
//         address: user.address || '',
//         orderTime: new Date().toLocaleString(),
//         status: 'Placed'
//     };
//     orders.push(order);
//     localStorage.setItem('orders', JSON.stringify(orders));
//     localStorage.setItem('cart', JSON.stringify([]));
//     showToast('All items ordered successfully! ', 'success');
//     loadCart();
//     loadOrders();
// }

function showLoginPopup() {
    // अगर पहले से popup खुला है तो नया मत बनाओ
    if (document.querySelector(".popup-overlay")) return;

    const popup = document.createElement("div");
    popup.className = "popup-overlay";
    popup.innerHTML = `
    <div class="popup-box">
      <h3>Login Required</h3>
      <div class="note">Please login to continue your order.</div>
      <div class="btn-row">
        <button class="btn main" id="loginNowBtn">Login Now</button>
        <button class="btn ghost" id="cancelLoginBtn">Cancel</button>
      </div>
    </div>
  `;
    document.body.appendChild(popup);

    const style = document.createElement("style");
    style.innerHTML = `
    .popup-overlay {
      position: fixed; inset: 0;
      background: rgba(255,255,255,0.4);
      backdrop-filter: blur(10px);
      display: flex; align-items: center; justify-content: center;
      z-index: 9999; animation: fadeIn .2s ease;
    }
    @keyframes fadeIn {from{opacity:0}to{opacity:1}}
    .popup-box {
      background: rgba(255,255,255,0.8);
      border-radius: 16px;
      box-shadow: 0 8px 30px rgba(0,0,0,0.08);
      padding: 24px 28px;
      text-align: center;
      max-width: 320px; width: 90%;
    }
    .popup-box h3 {margin:0 0 8px; color:#111;}
    .popup-box .note {color:#555; font-size:14px; margin-bottom:16px;}
    .btn-row {display:flex; gap:10px; justify-content:center;}
    .btn {padding:10px 16px;border:none;border-radius:8px;cursor:pointer;font-size:14px}
    .btn.main {background:#27ae60;color:#fff}
    .btn.ghost {background:transparent;border:1px solid rgba(0,0,0,0.15);color:#333}
  `;
    document.head.appendChild(style);

    document.getElementById("loginNowBtn").onclick = () => {
        const profileBtn = document.querySelector('.menu-item[data-action="profile"]');
        if (profileBtn) profileBtn.click();
        popup.remove(); // popup बंद कर देना
    };

    document.getElementById("cancelLoginBtn").onclick = () => popup.remove();
}

// function placeOrder(index) {
//     let cart = JSON.parse(localStorage.getItem('cart') || '[]');
//     const selectedProduct = cart[index];
//     if (!selectedProduct) return showToast('Product not found', 'danger');

//     const user = getCurrentUser();
//     if (!user) return showLoginPopup();

//     const orders = JSON.parse(localStorage.getItem('orders') || '[]');
//     const order = {
//         orderId: 'ORD' + Date.now(),
//         products: [selectedProduct],
//         totalAmount: selectedProduct.price * (selectedProduct.quantity || 1),
//         name: (user.firstName || '') + ' ' + (user.lastName || ''),
//         phone: user.phone || '',
//         address: user.address || '',
//         orderTime: new Date().toLocaleString(),
//         status: 'Placed'
//     };
//     orders.push(order);
//     localStorage.setItem('orders', JSON.stringify(orders));
//     cart.splice(index, 1);
//     localStorage.setItem('cart', JSON.stringify(cart));
//     showToast(`Order placed for ${selectedProduct.name}!`, 'success');
//     loadCart();
//     loadOrders();
// }

// function placeAllOrders() {
//     let cart = JSON.parse(localStorage.getItem('cart') || '[]');
//     if (cart.length === 0) return showToast('Cart is empty', 'danger');

//     const user = getCurrentUser();
//     if (!user) return showLoginPopup();

//     const orders = JSON.parse(localStorage.getItem('orders') || '[]');
//     const order = {
//         orderId: 'ORD' + Date.now(),
//         products: [...cart],
//         totalAmount: cart.reduce((s, i) => s + (i.price * (i.quantity || 1)), 0),
//         name: (user.firstName || '') + ' ' + (user.lastName || ''),
//         phone: user.phone || '',
//         address: user.address || '',
//         orderTime: new Date().toLocaleString(),
//         status: 'Placed'
//     };
//     orders.push(order);
//     localStorage.setItem('orders', JSON.stringify(orders));
//     localStorage.setItem('cart', JSON.stringify([]));
//     showToast('All items ordered successfully! ', 'success');
//     loadCart();
//     loadOrders();
// }

// ===== ORDER BUTTONS =====
function placeOrder(index) {
    const user = getCurrentUser();
    if (!user) return showLoginPopup();

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const selectedProduct = cart[index];
    localStorage.setItem("orderProduct", JSON.stringify(selectedProduct));
    localStorage.removeItem("orderProducts");
    window.location.href = "checkout.html";
}

function placeAllOrders() {
    const user = getCurrentUser();
    if (!user) return showLoginPopup();

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (!cart.length) return alert("Your cart is empty!");
    localStorage.setItem("orderProducts", JSON.stringify(cart));
    localStorage.removeItem("orderProduct");
    window.location.href = "checkout.html";
}

renderCart();



// // Order all button
$('#orderAllBtn').addEventListener('click', placeAllOrders);
$('#cartIcon').addEventListener('click', () => { showSection('cart'); loadCart(); });

/*******************************
 *  Addresses logic with Modal and Sync
 *******************************/
function syncProfileToAddress() {
    const user = getCurrentUser();
    if (!user || !user.address || user.address === 'N/A') return;
    let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    const profileStr = user.address;
    const match = addresses.some(a => `${a.address}, ${a.city}, ${a.state} - ${a.pincode}` === profileStr);
    if (match) return;
    const lastDash = profileStr.lastIndexOf(' - ');
    if (lastDash === -1) return;
    const pincode = profileStr.slice(lastDash + 3).trim();
    const before = profileStr.slice(0, lastDash).trim();
    const parts = before.split(', ');
    if (parts.length < 2) return;
    const state = parts.pop().trim();
    const city = parts.pop().trim();
    const address = parts.join(', ').trim();
    const profileAddr = {
        id: `profile-${user.uid || user.email.replace(/[@.]/g, '-')}`,
        type: 'Home',
        fullName: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'User',
        phone: user.phone || '',
        pincode,
        city,
        state,
        address,
        instructions: '',
        isDefault: addresses.length === 0
    };
    addresses.unshift(profileAddr);
    localStorage.setItem('addresses', JSON.stringify(addresses));
}

$('#addNewAddressBtn').addEventListener('click', () => {
    editingAddressId = null;
    $('#addressModalTitle').innerHTML = '<i class="fa fa-plus"></i> Add New Address';
    $('#addressFormElement').reset();
    $('#city').value = '';
    $('#state').value = '';
    openModal('addressModal');
});

$('#closeAddressModal, #cancelAddressBtn').addEventListener('click', () => {
    closeModal('addressModal');
    resetAddressForm();
});

// Pincode auto-fill for address modal
$('#pincode').addEventListener('keyup', function () {
    const val = this.value.trim();
    if (val.length === 6 && !isNaN(val)) {
        fetch(`https://api.postalpincode.in/pincode/${val}`)
            .then(r => r.json())
            .then(data => {
                if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice.length) {
                    const po = data[0].PostOffice[0];
                    $('#city').value = po.District || '';
                    $('#state').value = po.State || '';
                } else {
                    $('#city').value = '';
                    $('#state').value = '';
                }
            })
            .catch(err => {
                $('#city').value = '';
                $('#state').value = '';
            });
    }
});

$('#addressFormElement').addEventListener('submit', function (e) {
    e.preventDefault();
    const addressData = {
        id: editingAddressId || 'addr-' + Date.now(),
        type: $('#addressType').value,
        fullName: $('#fullName').value.trim(),
        phone: $('#phone').value.trim(),
        pincode: $('#pincode').value.trim(),
        city: $('#city').value.trim(),
        state: $('#state').value.trim(),
        address: $('#address').value.trim(),
        instructions: $('#instructions').value.trim(),
        isDefault: $('#setDefault').checked
    };
    if (!validateAddress(addressData)) return;
    saveAddress(addressData);
    closeModal('addressModal');
    loadAddresses();
});

function loadAddresses() {
    syncProfileToAddress();
    const addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    const addressesList = $('#addressesList');
    const noAddresses = $('#noAddresses');
    addressesList.innerHTML = '';
    if (addresses.length === 0) {
        noAddresses.style.display = 'block';
        return;
    }
    noAddresses.style.display = 'none';
    addresses.forEach(a => {
        const div = document.createElement('div');
        div.className = 'address-card';
        div.innerHTML = `
                    <div style="display:flex;justify-content:space-between;align-items:center">
                        <div><strong><i class="fa fa-user"></i> ${a.fullName}</strong><div class="small"><i class="fa fa-tag"></i> ${a.type}</div></div>
                        <div>${a.isDefault ? '<span class="badge"><i class="fa fa-star"></i> Default</span>' : ''}</div>
                    </div>
                    <div class="small" style="margin-top:8px"><i class="fa fa-map-marker-alt"></i> ${a.address}, ${a.city}, ${a.state} - ${a.pincode}</div>
                    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap;">
                        <button class="btn ghost edit-address" data-id="${a.id}"><i class="fa fa-edit"></i> Edit</button>
                        ${!a.isDefault ? `<button class="btn ghost set-default" data-id="${a.id}"><i class="fa fa-star"></i> Set Default</button>` : ''}
                        <button class="btn ghost delete-address" data-id="${a.id}"><i class="fa fa-trash"></i> Delete</button>
                    </div>
                `;
        addressesList.appendChild(div);
    });

    $$('.edit-address').forEach(btn => btn.addEventListener('click', () => editAddress(btn.dataset.id)));
    $$('.set-default').forEach(btn => btn.addEventListener('click', () => setDefaultAddress(btn.dataset.id)));
    $$('.delete-address').forEach(btn => btn.addEventListener('click', () => deleteAddress(btn.dataset.id)));
}

function saveAddress(addressData) {
    let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    if (addressData.isDefault) {
        addresses = addresses.map(addr => ({ ...addr, isDefault: false }));
    }
    if (editingAddressId) {
        const idx = addresses.findIndex(a => a.id === editingAddressId);
        if (idx !== -1) addresses[idx] = addressData;
    } else {
        addresses.push(addressData);
    }
    localStorage.setItem('addresses', JSON.stringify(addresses));
    showToast(editingAddressId ? 'Address updated' : 'Address saved', 'success');
    if (addressData.isDefault) {
        const user = getCurrentUser();
        if (user) {
            user.address = `${addressData.address}, ${addressData.city}, ${addressData.state} - ${addressData.pincode}`;
            user.phone = addressData.phone;
            setCurrentUser(user);
            loadProfile();
        }
    }
}

function editAddress(id) {
    const addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    const a = addresses.find(x => x.id === id);
    if (!a) return;
    $('#addressType').value = a.type;
    $('#fullName').value = a.fullName;
    $('#phone').value = a.phone;
    $('#pincode').value = a.pincode;
    $('#city').value = a.city;
    $('#state').value = a.state;
    $('#address').value = a.address;
    $('#instructions').value = a.instructions || '';
    $('#setDefault').checked = !!a.isDefault;
    editingAddressId = id;
    $('#addressModalTitle').innerHTML = '<i class="fa fa-edit"></i> Edit Address';
    openModal('addressModal');
}

function setDefaultAddress(id) {
    let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    addresses = addresses.map(a => ({ ...a, isDefault: a.id === id }));
    localStorage.setItem('addresses', JSON.stringify(addresses));
    loadAddresses();
    showToast('Default address set', 'success');
    const addr = addresses.find(a => a.id === id);
    if (addr) {
        const user = getCurrentUser();
        if (user) {
            user.address = `${addr.address}, ${addr.city}, ${addr.state} - ${addr.pincode}`;
            user.phone = addr.phone;
            setCurrentUser(user);
            loadProfile();
        }
    }
}

function deleteAddress(id) {
    if (!confirm('Delete this address?')) return;
    let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
    addresses = addresses.filter(a => a.id !== id);
    localStorage.setItem('addresses', JSON.stringify(addresses));
    loadAddresses();
    showToast('Address removed', 'info');
}

function resetAddressForm() {
    document.getElementById('addressFormElement').reset();
    $('#city').value = '';
    $('#state').value = '';
    editingAddressId = null;
}

function validateAddress(addressData) {
    if (!/^[a-zA-Z\s]{2,}$/.test(addressData.fullName)) { showToast('Valid name required', 'danger'); return false; }
    if (!/^[0-9]{10}$/.test(addressData.phone)) { showToast('10 digit phone required', 'danger'); return false; }
    if (!/^[0-9]{6}$/.test(addressData.pincode)) { showToast('6 digit pincode required', 'danger'); return false; }
    if (addressData.address.length < 10) { showToast('Complete address (min 10 chars)', 'danger'); return false; }
    return true;
}

/*******************************
 *  Seed demo data
 *******************************/
// $('#addSampleData').addEventListener('click', () => {
//     const demoCart = [
//         { name: 'Money Plant', price: 249, quantity: 1, size: 'Medium', image: 'https://images.unsplash.com/photo-1524594154906-9a8c35f1a6b5?q=80&w=600&auto=format&fit=crop' },
//         { name: 'Snake Plant', price: 399, quantity: 1, size: 'Large', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=600&auto=format&fit=crop' }
//     ];
//     localStorage.setItem('cart', JSON.stringify(demoCart));

//     const demoAddresses = [
//         { id: 'addr-demo-1', type: 'Home', fullName: 'Prince Demo', phone: '9876501234', pincode: '110001', city: 'New Delhi', state: 'Delhi', address: 'Demo colony', instructions: 'Leave at door', isDefault: true }
//     ];
//     localStorage.setItem('addresses', JSON.stringify(demoAddresses));

//     const demoOrders = [
//         { orderId: 'ORD1001', products: [demoCart[0]], totalAmount: 249, name: 'Prince Demo', phone: '9876501234', address: 'Demo colony', orderTime: new Date().toLocaleString(), status: 'Delivered' }
//     ];
//     localStorage.setItem('orders', JSON.stringify(demoOrders));

//     if (!getCurrentUser()) {
//         const demoUser = {
//             firstName: 'Prince',
//             lastName: 'Demo',
//             phone: '9876501234',
//             address: 'Demo colony, New Delhi, Delhi - 110001',
//             email: 'demo@example.com',
//             uid: 'demo-1',
//             profileImage: null
//         };
//         setCurrentUser(demoUser);
//     }

//     showToast('Demo data seeded! 🌱', 'success');
//     loadCart();
//     loadAddresses();
//     loadOrders();
//     loadProfile();
// });

/*******************************
 *  Profile menu & other events
 *******************************/
$('#profileIcon').addEventListener('click', (e) => {
    e.stopPropagation();
    profileMenu.classList.toggle('show');
});

document.addEventListener('click', () => profileMenu.classList.remove('show'));

document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = el.dataset.action;
        if (act && sections[act]) {
            showSection(act);
        }
        if (act === 'profile') loadProfile();
        if (act === 'orders') loadOrders();
        if (act === 'cart') loadCart();
        if (act === 'addresses') loadAddresses();
        profileMenu.classList.remove('show');
    });
});

// Sidebar nav
navItems.forEach(n => {
    n.addEventListener('click', () => {
        const section = n.dataset.section;
        showSection(section);
        if (section === 'orders') loadOrders();
        if (section === 'cart') loadCart();
        if (section === 'addresses') loadAddresses();
    });
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    loadCart();
    const user = getCurrentUser();
    if (!user) {
        $$('.profile-menu .menu-item:not(#logoutMenuItem)').forEach(mi => mi.style.display = 'block');
        $('#logoutMenuItem').style.display = 'none';
    }
});

// Expose globals
window.getCurrentUser = getCurrentUser;
window.setCurrentUser = setCurrentUser;
window.loadProfile = loadProfile;
window.uploadProfilePhoto = uploadProfilePhoto;
window.placeAllOrders = placeAllOrders;
window.logoutUser = () => openModal('logoutModal');