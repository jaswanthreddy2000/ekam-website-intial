/* ==========================================================================
   Ekam Premium Soap Website - Logic & Interaction
   ========================================================================== */

// 1. Product Database (Pricing in INR - ₹120 for each blend)
const products = [
  {
    id: 'neem',
    title: 'Neem Soap',
    category: 'detox',
    price: 120,
    badge: 'Skin Healing',
    tagline: 'Antibacterial & Purifying',
    image: './images/soap_neem.png',
    ingredients: 'Pure Neem Leaf Extract, Cold-Pressed Neem Oil, Extra Virgin Olive Oil, Coconut Oil, Natural Lye',
    benefits: 'Strong antibacterial protection, soothes skin rashes, and heals blemishes.'
  },
  {
    id: 'rose-petal',
    title: 'Rose Petal Soap',
    category: 'nourishing',
    price: 120,
    badge: 'Sensory Bliss',
    tagline: 'Hydrating & Soothing',
    image: './images/soap_rose.png',
    ingredients: 'Organic Rose Petal Water, French Pink Clay, Geranium Oil, Olive Oil, Cocoa Butter, Natural Lye',
    benefits: 'Calms dry or irritated skin, tightens pores, and leaves a delicate rose aroma.'
  },
  {
    id: 'aloe-vera',
    title: 'Aloe Vera Soap',
    category: 'gentle',
    price: 120,
    badge: '100% Organic Aloe',
    tagline: 'Cooling & Hydrating',
    image: './images/soap_aloe.png',
    ingredients: 'Fresh hand-scooped Aloe Vera Gel, Organic Jojoba Oil, Sweet Almond Oil, Shea Butter, Natural Lye',
    benefits: 'Deeply hydrates skin cells and provides soothing cooling relief to sensitive skin.'
  },
  {
    id: 'sandalwood',
    title: 'Sandalwood Soap',
    category: 'gentle',
    price: 120,
    badge: 'Ayurvedic Glow',
    tagline: 'Purifying & Radiant',
    image: './images/soap_sandalwood.png',
    ingredients: 'Pure Sandalwood Extract, Sandalwood Essential Oil, Sweet Almond Oil, Kaolin Clay, Cocoa Butter, Natural Lye',
    benefits: 'Promotes a clear, radiant complexion and matches traditional Ayurvedic healing rituals.'
  },
  {
    id: 'manjista',
    title: 'Manjista Soap',
    category: 'nourishing',
    price: 120,
    badge: 'Ayurvedic Detox',
    tagline: 'Skin-Purifying & Radiant',
    image: './images/soap_manjista.png',
    ingredients: 'Coconut Oil, Olive Oil, Castor Oil, Manjista Powder, Shea Butter, Cocoa Butter, Natural Lye, Essential Oils',
    benefits: 'Natural detoxifying and skin-purifying properties, promoting a clear and healthy complexion.'
  }
];

// 2. Nature's Ingredients Database
const ingredientsData = {
  'manjista': {
    name: 'Manjistha',
    scientific: 'Rubia cordifolia',
    desc: 'Manjistha is a revered Ayurvedic herb known for its natural detoxifying and skin-purifying properties. This handcrafted soap helps promote a clear, healthy, and radiant complexion.',
    benefits: [
      'Naturally detoxifies and purifies skin cells',
      'Promotes a clear, healthy, and radiant complexion',
      'Soothes skin inflammation and balances oil production'
    ]
  },
  'aloe': {
    name: 'Fresh Aloe Vera',
    scientific: 'Aloe barbadensis miller',
    desc: 'Directly sourced from organic farms, the inner gel of the aloe leaf is hand-scooped to retain maximum nutrient density for deep, cooling relief.',
    benefits: [
      'Provides intensive hydration without a greasy residue',
      'Soothes sunburns, minor cuts, and skin redness',
      'Packed with vitamins A, C, and E to fight free radicals'
    ]
  },
  'turmeric': {
    name: 'Organic Turmeric',
    scientific: 'Curcuma longa',
    desc: 'Used for centuries in ancient wellness traditions, our golden turmeric root powder is a potent cell rejuvenator that restores your natural complexion.',
    benefits: [
      'Imparts a natural, healthy glow to dull skin',
      'Powerful anti-inflammatory properties reduce puffiness',
      'Helps fade dark spots, hyperpigmentation, and acne scars'
    ]
  },
  'neem': {
    name: 'Healing Neem Oil',
    scientific: 'Azadirachta indica',
    desc: 'Sourced from the seeds of the neem tree, this oil is a rich, bioactive skin guardian that purifies, protects, and conditions highly sensitive skins.',
    benefits: [
      'Strong antibacterial, antifungal, and antimicrobial protection',
      'Soothes chronic dry skin conditions like eczema and psoriasis',
      'Rich in fatty acids to support healthy skin elasticity'
    ]
  },
  'honey': {
    name: 'Raw Forest Honey',
    scientific: 'Mel',
    desc: 'Unfiltered and organic, our honey is gathered from wild forest hives. It is a natural humectant that seals in moisture for smooth, supple skin.',
    benefits: [
      'Attracts and retains moisture in the skin barrier',
      'Naturally antibacterial to gently clarify pores',
      'Enzymes help to soften skin texture and calm irritation'
    ]
  },
  'coconut': {
    name: 'Extra Virgin Coconut Oil',
    scientific: 'Cocos nucifera',
    desc: 'Cold-pressed coconut oil forms the moisturizing foundation of our soaps, yielding a rich, luxurious lather that cleanses without stripping.',
    benefits: [
      'Creates a protective barrier to lock in skin moisture',
      'Rich in lauric acid, offering mild antimicrobial benefits',
      'Deeply nourishes skin cells with healthy fatty acids'
    ]
  }
};

// 3. State Management & Variables
let cart = JSON.parse(localStorage.getItem('ekam_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('ekam_wishlist')) || [];
let activeCategory = 'all';
let searchQuery = '';

// DOM Elements Cache
const elements = {
  body: document.body,
  header: document.querySelector('header'),
  themeToggle: document.getElementById('theme-toggle'),
  menuToggle: document.getElementById('menu-toggle'),
  navMenu: document.getElementById('nav-menu'),
  navLinks: document.querySelectorAll('.nav-link'),
  productsGrid: document.getElementById('products-grid'),
  filterButtons: document.querySelectorAll('.filter-btn'),
  searchInput: document.getElementById('search-input'),
  cartToggleBtn: document.getElementById('cart-toggle-btn'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartOverlay: document.getElementById('cart-overlay'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartItemsContainer: document.getElementById('cart-items-container'),
  cartBadge: document.getElementById('cart-badge'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  checkoutBtn: document.getElementById('cart-checkout-btn'),
  ingredientItems: document.querySelectorAll('.ingredient-item'),
  ingredientCard: document.getElementById('ingredient-card'),
  faqCards: document.querySelectorAll('.faq-card'),
  orderForm: document.getElementById('order-form'),
  formOrderSummary: document.getElementById('form-order-summary'),
  summaryList: document.getElementById('summary-items-list'),
  summaryTotal: document.getElementById('summary-total-price'),
  orderDetailsInput: document.getElementById('order-details'),
  modalOverlay: document.getElementById('modal-overlay'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  notification: document.getElementById('notification'),
  processSteps: document.querySelectorAll('.process-step'),
  processImage: document.getElementById('process-current-image')
};

// ==========================================================================
// 4. Cart & Wishlist Operations
// ==========================================================================

// Save Cart to LocalStorage
function saveCart() {
  localStorage.setItem('ekam_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
  updateFormOrderSummary();
}

// Update Cart Badge Count
function updateCartBadge() {
  const count = cart.reduce((total, item) => total + item.qty, 0);
  elements.cartBadge.textContent = count;
  elements.cartBadge.style.display = count > 0 ? 'flex' : 'none';
}

// Add Item to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }
  saveCart();
  showNotification(`${product.title} added to your cart!`);
}

// Remove Item from Cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

// Update Item Quantity in Cart Drawer
function updateCartQty(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
}

// Calculate Total Cart Price
function calculateCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

// Render Items inside Sliding Cart Drawer
function renderCartDrawer() {
  if (cart.length === 0) {
    elements.cartItemsContainer.innerHTML = `
      <div class="cart-empty-message">
        <i class="fas fa-shopping-basket"></i>
        <p>Your bathing basket is empty</p>
      </div>
    `;
    elements.cartSubtotal.textContent = '₹0';
    elements.checkoutBtn.style.display = 'none';
    return;
  }

  elements.checkoutBtn.style.display = 'block';
  elements.cartSubtotal.textContent = `₹${calculateCartTotal()}`;

  elements.cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.title}</h4>
        <p class="cart-item-price">₹${item.price}</p>
        <div class="cart-item-controls">
          <div class="cart-qty-selector">
            <button class="cart-qty-btn decrease-qty" data-id="${item.id}">-</button>
            <span class="cart-qty-value">${item.qty}</span>
            <button class="cart-qty-btn increase-qty" data-id="${item.id}">+</button>
          </div>
          <button class="cart-item-remove" data-id="${item.id}">
            <i class="far fa-trash-alt"></i> Remove
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Attach event listeners to cart drawer elements
  document.querySelectorAll('.increase-qty').forEach(btn => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.id, 1));
  });

  document.querySelectorAll('.decrease-qty').forEach(btn => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.id, -1));
  });

  document.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
  });
}

// Toggle Cart Sidebar Open/Close
function toggleCart(open) {
  if (open) {
    renderCartDrawer();
    elements.cartDrawer.classList.add('active');
    elements.cartOverlay.classList.add('active');
    elements.body.style.overflow = 'hidden';
  } else {
    elements.cartDrawer.classList.remove('active');
    elements.cartOverlay.classList.remove('active');
    elements.body.style.overflow = 'auto';
  }
}

// Update the checkout summary text inside the Order Form (with Validation and Enquiry Toggle)
function updateFormOrderSummary() {
  const orderSubmitBtn = document.getElementById('order-submit-btn');
  const enquirySubmitBtn = document.getElementById('enquiry-submit-btn');
  const formSubject = document.querySelector('input[name="subject"]');
  const addressInput = document.getElementById('address');

  if (cart.length === 0) {
    elements.formOrderSummary.style.display = 'block';
    elements.summaryList.innerHTML = `
      <li style="color: var(--text-light); text-align: center; padding: 0.5rem 0; font-style: italic;">
        No items in basket. Submitting as general enquiry.
      </li>
    `;
    elements.summaryTotal.textContent = '₹0';
    elements.orderDetailsInput.value = 'Mode: General Enquiry (Empty Cart)';

    // Switch buttons
    if (orderSubmitBtn) orderSubmitBtn.style.display = 'none';
    if (enquirySubmitBtn) enquirySubmitBtn.style.display = 'block';

    // Change email subject to Enquiry
    if (formSubject) formSubject.value = 'New General Enquiry - Ekam Organics';

    // Remove required validation for shipping address in enquiry mode
    if (addressInput) addressInput.removeAttribute('required');
    return;
  }

  elements.formOrderSummary.style.display = 'block';
  elements.summaryList.innerHTML = cart.map(item => `
    <li style="display: flex; justify-content: space-between;">
      <span>${item.qty}x ${item.title}</span>
      <span>₹${item.price * item.qty}</span>
    </li>
  `).join('');

  const total = calculateCartTotal();
  elements.summaryTotal.textContent = `₹${total}`;

  // Formulate order details text for hidden textarea
  const summaryText = cart.map(item => `${item.qty}x ${item.title} (₹${item.price} ea) = ₹${item.price * item.qty}`).join('\n');
  elements.orderDetailsInput.value = `Order Details:\n${summaryText}\n\nGrand Total: ₹${total}`;

  // Switch buttons
  if (orderSubmitBtn) orderSubmitBtn.style.display = 'block';
  if (enquirySubmitBtn) enquirySubmitBtn.style.display = 'none';

  // Change email subject to Order Reservation
  if (formSubject) formSubject.value = 'New Soap Order - Ekam Organics';

  // Restore required validation for shipping address in order mode
  if (addressInput) addressInput.setAttribute('required', '');
}

// Wishlist handling
function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showNotification('Item removed from wishlist');
  } else {
    wishlist.push(productId);
    showNotification('Item added to wishlist!');
  }
  localStorage.setItem('ekam_wishlist', JSON.stringify(wishlist));
  renderProductGrid();
}

// Show Toast Notifications
function showNotification(message) {
  elements.notification.querySelector('span').textContent = message;
  elements.notification.classList.add('active');
  setTimeout(() => {
    elements.notification.classList.remove('active');
  }, 3000);
}

// ==========================================================================
// 5. Products Rendering, Filtering & Searching
// ==========================================================================

function renderProductGrid() {
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.ingredients.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.benefits.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    elements.productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-light);">
        <i class="fas fa-search" style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary-sage); opacity: 0.5;"></i>
        <p>No soaps matched your search or selection.</p>
      </div>
    `;
    return;
  }

  elements.productsGrid.innerHTML = filteredProducts.map(p => {
    const isInWishlist = wishlist.includes(p.id);
    return `
      <div class="product-card reveal active">
        ${p.badge ? `<span class="product-tag">${p.badge}</span>` : ''}
        <div class="product-image-wrapper">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <button class="product-wishlist-btn ${isInWishlist ? 'active' : ''}" data-id="${p.id}">
            <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3 class="product-title">${p.title}</h3>
          <p class="product-details">
            <strong>Benefits:</strong> ${p.benefits}<br>
            <strong>Ingredients:</strong> ${p.ingredients}
          </p>
          <div class="product-meta">
            <span class="product-price">₹${p.price.toFixed(2)}</span>
            <button class="product-add-btn add-to-cart-btn" data-id="${p.id}">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-attach Event Listeners
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.id);
    });
  });

  document.querySelectorAll('.product-wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.id);
    });
  });
}

// Handle Category Filter Click
elements.filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    elements.filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.category;
    renderProductGrid();
  });
});

// Handle Product Search
elements.searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProductGrid();
});

// ==========================================================================
// 6. Interactive Botanical Ingredients
// ==========================================================================

function updateIngredientDisplay(key) {
  const info = ingredientsData[key];
  if (!info) return;

  // Add fade-out transition
  elements.ingredientCard.classList.add('fade-out');

  setTimeout(() => {
    elements.ingredientCard.innerHTML = `
      <h3>${info.name}</h3>
      <span class="ingredient-scientific">${info.scientific}</span>
      <p class="ingredient-desc">${info.desc}</p>
      <ul class="ingredient-benefits-list">
        ${info.benefits.map(b => `
          <li>
            <i class="fas fa-seedling"></i>
            <span>${b}</span>
          </li>
        `).join('')}
      </ul>
    `;
    elements.ingredientCard.classList.remove('fade-out');
    elements.ingredientCard.classList.add('fade-in');

    setTimeout(() => {
      elements.ingredientCard.classList.remove('fade-in');
    }, 400);
  }, 400);
}

elements.ingredientItems.forEach(item => {
  item.addEventListener('click', () => {
    elements.ingredientItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    updateIngredientDisplay(item.dataset.ingredient);
  });
});

// ==========================================================================
// 7. SOAP MAKING PROCESS INTERACTION
// ==========================================================================

elements.processSteps.forEach(step => {
  step.addEventListener('click', () => {
    elements.processSteps.forEach(s => s.classList.remove('active'));
    step.classList.add('active');

    // Smooth image transition
    const newImage = step.dataset.image;
    elements.processImage.style.opacity = 0;
    setTimeout(() => {
      elements.processImage.src = newImage;
      elements.processImage.style.opacity = 1;
    }, 300);
  });
});



// ==========================================================================
// 9. FAQ Accordions
// ==========================================================================

elements.faqCards.forEach(card => {
  const header = card.querySelector('.faq-header');
  const body = card.querySelector('.faq-body');

  header.addEventListener('click', () => {
    const isOpen = card.classList.contains('open');

    // Close all FAQs first for clean accordion style
    elements.faqCards.forEach(c => {
      c.classList.remove('open');
      c.querySelector('.faq-body').style.maxHeight = null;
    });

    if (!isOpen) {
      card.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ==========================================================================
// 10. Email Notification & Form Submission (Web3Forms API)
// ==========================================================================

elements.orderForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Find the active submit button (Order vs Enquiry)
  const isEnquiryMode = cart.length === 0;
  const activeBtn = isEnquiryMode ? 
                    document.getElementById('enquiry-submit-btn') : 
                    document.getElementById('order-submit-btn');
  
  const originalBtnText = activeBtn ? activeBtn.innerHTML : 'Submit';
  if (activeBtn) {
    activeBtn.disabled = true;
    activeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
  }

  const name = document.getElementById('name').value;
  const emailInput = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const address = document.getElementById('address') ? document.getElementById('address').value : 'N/A';
  const customRequests = document.getElementById('message').value;
  const orderDetails = elements.orderDetailsInput.value;

  const emailSubject = isEnquiryMode ? "New General Enquiry - Ekam Organics" : "New Soap Order - Ekam Organics";
  
  // 1. Plain text body fallback for mailto
  const emailBodyText = `Name: ${name}
Email: ${emailInput}
Phone: ${phone}
Address: ${address}

Custom Requests/Notes:
${customRequests}

${orderDetails}`;

  // 2. HTML body formatted for SMTP email
  const emailBodyHTML = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0d8cf; padding: 30px; border-radius: 12px; background-color: #faf6f0; color: #4A221B;">
      <h2 style="color: #4A221B; text-align: center; border-bottom: 2px solid #CBA49D; padding-bottom: 15px; font-family: Georgia, serif; font-size: 24px; font-weight: normal; margin-top: 0;">Ekam Soap Studio</h2>
      <p style="font-size: 15px; line-height: 1.6; margin: 10px 0;">We received a new form submission from your website storefront.</p>
      
      <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; border: 1px solid #eee; margin: 20px 0; box-shadow: 0 4px 10px rgba(0,0,0,0.015);">
        <p style="margin: 8px 0; font-size: 14px;"><strong>Customer Name:</strong> ${name}</p>
        <p style="margin: 8px 0; font-size: 14px;"><strong>Email Address:</strong> <a href="mailto:${emailInput}" style="color: #7C8B76; text-decoration: none;">${emailInput}</a></p>
        <p style="margin: 8px 0; font-size: 14px;"><strong>Phone Number:</strong> <a href="tel:${phone}" style="color: #7C8B76; text-decoration: none;">${phone}</a></p>
        <p style="margin: 8px 0; font-size: 14px;"><strong>Shipping Address:</strong> ${address}</p>
      </div>

      <h3 style="color: #4A221B; font-size: 16px; margin-bottom: 10px; border-bottom: 1px solid #e0d8cf; padding-bottom: 5px;">Reservation/Details List</h3>
      <pre style="background-color: #ffffff; padding: 15px; border-radius: 6px; border: 1px dashed #7C8B76; font-family: monospace; font-size: 13px; line-height: 1.6; color: #4A221B; margin: 0 0 20px 0; overflow-x: auto;">${orderDetails}</pre>
      
      ${customRequests ? `
        <h3 style="color: #4A221B; font-size: 16px; margin-bottom: 10px; border-bottom: 1px solid #e0d8cf; padding-bottom: 5px;">Special Delivery / Custom Requests</h3>
        <p style="font-size: 14px; background-color: #ffffff; padding: 15px; border-radius: 6px; border: 1px solid #eee; margin: 0; line-height: 1.5;">${customRequests}</p>
      ` : ''}

      <div style="text-align: center; margin-top: 35px; font-size: 11px; color: #9E8884; border-top: 1px solid #e0d8cf; padding-top: 15px; letter-spacing: 1px; text-transform: uppercase;">
        <p>This request was sent directly from the Ekam Store online dashboard.</p>
      </div>
    </div>
  `;

  // SMTP Secure Token setup. Generate a Secure Token at https://smtpjs.com/
  // It encrypts your SMTP server settings (host, username, password) behind a secure token.
  const secureToken = "YOUR_SMTPJS_SECURE_TOKEN";

  // Fallback to mailto immediately if token is not configured
  if (secureToken === 'YOUR_SMTPJS_SECURE_TOKEN') {
    const mailtoUrl = `mailto:pvenkatabhargav@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBodyText)}`;
    window.location.href = mailtoUrl;

    if (cart.length > 0) {
      cart = [];
      saveCart();
    }
    elements.orderForm.reset();
    updateFormOrderSummary();

    if (activeBtn) {
      activeBtn.disabled = false;
      activeBtn.innerHTML = originalBtnText;
    }

    elements.modalOverlay.classList.add('active');
    return;
  }

  // Send via SMTP using SmtpJS
  Email.send({
    SecureToken: secureToken,
    To: 'pvenkatabhargav@gmail.com',
    From: 'pvenkatabhargav@gmail.com', // Must be an authenticated sender email on your SMTP server
    Subject: emailSubject,
    Body: emailBodyHTML
  })
    .then(message => {
      if (message === "OK") {
        cart = [];
        saveCart();
        elements.orderForm.reset();
        updateFormOrderSummary();
        elements.modalOverlay.classList.add('active');
      } else {
        // Fallback to mailto if SMTP server returns an error
        console.error('SMTPJS returned error:', message);
        showNotification('SMTP Delivery failed. Opening mail client fallback...');
        
        const mailtoUrl = `mailto:pvenkatabhargav@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBodyText)}`;
        window.location.href = mailtoUrl;

        cart = [];
        saveCart();
        elements.orderForm.reset();
        updateFormOrderSummary();
        elements.modalOverlay.classList.add('active');
      }
    })
    .catch(error => {
      console.error('SMTPJS connection error. Opening mail client fallback:', error);
      
      const mailtoUrl = `mailto:pvenkatabhargav@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBodyText)}`;
      window.location.href = mailtoUrl;

      cart = [];
      saveCart();
      elements.orderForm.reset();
      updateFormOrderSummary();
      elements.modalOverlay.classList.add('active');
    })
    .finally(() => {
      if (activeBtn) {
        activeBtn.disabled = false;
        activeBtn.innerHTML = originalBtnText;
      }
    });
});

elements.modalCloseBtn.addEventListener('click', () => {
  elements.modalOverlay.classList.remove('active');
  elements.body.style.overflow = 'auto';
});

// ==========================================================================
// 11. Global Layout Triggers & Utilities
// ==========================================================================

// Header opacity and sizing on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    elements.header.classList.add('scrolled');
  } else {
    elements.header.classList.remove('scrolled');
  }
});

// Theme Toggle Handler
function initTheme() {
  const savedTheme = localStorage.getItem('ekam_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
  const icon = elements.themeToggle.querySelector('i');
  if (theme === 'dark') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
}

elements.themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('ekam_theme', newTheme);
  updateThemeIcon(newTheme);
  showNotification(`${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode active`);
});

// Drawer toggle trigger binds
elements.cartToggleBtn.addEventListener('click', () => toggleCart(true));
elements.cartCloseBtn.addEventListener('click', () => toggleCart(false));
elements.cartOverlay.addEventListener('click', () => toggleCart(false));

elements.checkoutBtn.addEventListener('click', () => {
  toggleCart(false);
  // Smooth scroll directly to order form
  document.getElementById('place-order-section').scrollIntoView({ behavior: 'smooth' });
});

// Hamburger mobile menu triggers
elements.menuToggle.addEventListener('click', () => {
  elements.menuToggle.classList.toggle('active');
  const isOpen = elements.navMenu.classList.toggle('active');
  elements.body.style.overflow = isOpen ? 'hidden' : 'auto';
});

elements.navLinks.forEach(link => {
  link.addEventListener('click', () => {
    elements.menuToggle.classList.remove('active');
    elements.navMenu.classList.remove('active');
    elements.body.style.overflow = 'auto';
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Initialize everything on window load
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProductGrid();
  updateCartBadge();
  updateFormOrderSummary();

  // Observe elements for animations
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
