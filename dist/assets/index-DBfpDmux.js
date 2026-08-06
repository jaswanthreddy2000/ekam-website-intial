(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const s of c.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(n){if(n.ep)return;n.ep=!0;const c=i(n);fetch(n.href,c)}})();const v=[{id:"neem",title:"Neem Soap",category:"detox",price:120,badge:"Skin Healing",tagline:"Antibacterial & Purifying",image:"./images/soap_neem.png",ingredients:"Pure Neem Leaf Extract, Cold-Pressed Neem Oil, Extra Virgin Olive Oil, Coconut Oil, Natural Lye",benefits:"Strong antibacterial protection, soothes skin rashes, and heals blemishes."},{id:"rose-petal",title:"Rose Petal Soap",category:"nourishing",price:120,badge:"Sensory Bliss",tagline:"Hydrating & Soothing",image:"./images/soap_rose.png",ingredients:"Organic Rose Petal Water, French Pink Clay, Geranium Oil, Olive Oil, Cocoa Butter, Natural Lye",benefits:"Calms dry or irritated skin, tightens pores, and leaves a delicate rose aroma."},{id:"aloe-vera",title:"Aloe Vera Soap",category:"gentle",price:120,badge:"100% Organic Aloe",tagline:"Cooling & Hydrating",image:"./images/soap_aloe.png",ingredients:"Fresh hand-scooped Aloe Vera Gel, Organic Jojoba Oil, Sweet Almond Oil, Shea Butter, Natural Lye",benefits:"Deeply hydrates skin cells and provides soothing cooling relief to sensitive skin."},{id:"sandalwood",title:"Sandalwood Soap",category:"gentle",price:120,badge:"Ayurvedic Glow",tagline:"Purifying & Radiant",image:"./images/soap_sandalwood.png",ingredients:"Pure Sandalwood Extract, Sandalwood Essential Oil, Sweet Almond Oil, Kaolin Clay, Cocoa Butter, Natural Lye",benefits:"Promotes a clear, radiant complexion and matches traditional Ayurvedic healing rituals."},{id:"manjista",title:"Manjista Soap",category:"nourishing",price:120,badge:"Ayurvedic Detox",tagline:"Skin-Purifying & Radiant",image:"./images/soap_manjista.png",ingredients:"Coconut Oil, Olive Oil, Castor Oil, Manjista Powder, Shea Butter, Cocoa Butter, Natural Lye, Essential Oils",benefits:"Natural detoxifying and skin-purifying properties, promoting a clear and healthy complexion."}],$={manjista:{name:"Manjistha",scientific:"Rubia cordifolia",desc:"Manjistha is a revered Ayurvedic herb known for its natural detoxifying and skin-purifying properties. This handcrafted soap helps promote a clear, healthy, and radiant complexion.",benefits:["Naturally detoxifies and purifies skin cells","Promotes a clear, healthy, and radiant complexion","Soothes skin inflammation and balances oil production"]},aloe:{name:"Fresh Aloe Vera",scientific:"Aloe barbadensis miller",desc:"Directly sourced from organic farms, the inner gel of the aloe leaf is hand-scooped to retain maximum nutrient density for deep, cooling relief.",benefits:["Provides intensive hydration without a greasy residue","Soothes sunburns, minor cuts, and skin redness","Packed with vitamins A, C, and E to fight free radicals"]},turmeric:{name:"Organic Turmeric",scientific:"Curcuma longa",desc:"Used for centuries in ancient wellness traditions, our golden turmeric root powder is a potent cell rejuvenator that restores your natural complexion.",benefits:["Imparts a natural, healthy glow to dull skin","Powerful anti-inflammatory properties reduce puffiness","Helps fade dark spots, hyperpigmentation, and acne scars"]},neem:{name:"Healing Neem Oil",scientific:"Azadirachta indica",desc:"Sourced from the seeds of the neem tree, this oil is a rich, bioactive skin guardian that purifies, protects, and conditions highly sensitive skins.",benefits:["Strong antibacterial, antifungal, and antimicrobial protection","Soothes chronic dry skin conditions like eczema and psoriasis","Rich in fatty acids to support healthy skin elasticity"]},honey:{name:"Raw Forest Honey",scientific:"Mel",desc:"Unfiltered and organic, our honey is gathered from wild forest hives. It is a natural humectant that seals in moisture for smooth, supple skin.",benefits:["Attracts and retains moisture in the skin barrier","Naturally antibacterial to gently clarify pores","Enzymes help to soften skin texture and calm irritation"]},coconut:{name:"Extra Virgin Coconut Oil",scientific:"Cocos nucifera",desc:"Cold-pressed coconut oil forms the moisturizing foundation of our soaps, yielding a rich, luxurious lather that cleanses without stripping.",benefits:["Creates a protective barrier to lock in skin moisture","Rich in lauric acid, offering mild antimicrobial benefits","Deeply nourishes skin cells with healthy fatty acids"]}};let o=JSON.parse(localStorage.getItem("ekam_cart"))||[],l=JSON.parse(localStorage.getItem("ekam_wishlist"))||[],f="all",d="";const a={body:document.body,header:document.querySelector("header"),themeToggle:document.getElementById("theme-toggle"),menuToggle:document.getElementById("menu-toggle"),navMenu:document.getElementById("nav-menu"),navLinks:document.querySelectorAll(".nav-link"),productsGrid:document.getElementById("products-grid"),filterButtons:document.querySelectorAll(".filter-btn"),searchInput:document.getElementById("search-input"),cartToggleBtn:document.getElementById("cart-toggle-btn"),cartDrawer:document.getElementById("cart-drawer"),cartOverlay:document.getElementById("cart-overlay"),cartCloseBtn:document.getElementById("cart-close-btn"),cartItemsContainer:document.getElementById("cart-items-container"),cartBadge:document.getElementById("cart-badge"),cartSubtotal:document.getElementById("cart-subtotal"),checkoutBtn:document.getElementById("cart-checkout-btn"),ingredientItems:document.querySelectorAll(".ingredient-item"),ingredientCard:document.getElementById("ingredient-card"),faqCards:document.querySelectorAll(".faq-card"),orderForm:document.getElementById("order-form"),formOrderSummary:document.getElementById("form-order-summary"),summaryList:document.getElementById("summary-items-list"),summaryTotal:document.getElementById("summary-total-price"),orderDetailsInput:document.getElementById("order-details"),modalOverlay:document.getElementById("modal-overlay"),modalCloseBtn:document.getElementById("modal-close-btn"),notification:document.getElementById("notification"),processSteps:document.querySelectorAll(".process-step"),processImage:document.getElementById("process-current-image")};function m(){localStorage.setItem("ekam_cart",JSON.stringify(o)),b(),I(),p()}function b(){const e=o.reduce((t,i)=>t+i.qty,0);a.cartBadge.textContent=e,a.cartBadge.style.display=e>0?"flex":"none"}function x(e){const t=v.find(r=>r.id===e);if(!t)return;const i=o.find(r=>r.id===e);i?i.qty+=1:o.push({id:t.id,title:t.title,price:t.price,image:t.image,qty:1}),m(),u(`${t.title} added to your cart!`)}function E(e){o=o.filter(t=>t.id!==e),m()}function h(e,t){const i=o.find(r=>r.id===e);i&&(i.qty+=t,i.qty<=0?E(e):m())}function L(){return o.reduce((e,t)=>e+t.price*t.qty,0)}function I(){if(o.length===0){a.cartItemsContainer.innerHTML=`
      <div class="cart-empty-message">
        <i class="fas fa-shopping-basket"></i>
        <p>Your bathing basket is empty</p>
      </div>
    `,a.cartSubtotal.textContent="₹0",a.checkoutBtn.style.display="none";return}a.checkoutBtn.style.display="block",a.cartSubtotal.textContent=`₹${L()}`,a.cartItemsContainer.innerHTML=o.map(e=>`
    <div class="cart-item">
      <img src="${e.image}" alt="${e.title}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${e.title}</h4>
        <p class="cart-item-price">₹${e.price}</p>
        <div class="cart-item-controls">
          <div class="cart-qty-selector">
            <button class="cart-qty-btn decrease-qty" data-id="${e.id}">-</button>
            <span class="cart-qty-value">${e.qty}</span>
            <button class="cart-qty-btn increase-qty" data-id="${e.id}">+</button>
          </div>
          <button class="cart-item-remove" data-id="${e.id}">
            <i class="far fa-trash-alt"></i> Remove
          </button>
        </div>
      </div>
    </div>
  `).join(""),document.querySelectorAll(".increase-qty").forEach(e=>{e.addEventListener("click",()=>h(e.dataset.id,1))}),document.querySelectorAll(".decrease-qty").forEach(e=>{e.addEventListener("click",()=>h(e.dataset.id,-1))}),document.querySelectorAll(".cart-item-remove").forEach(e=>{e.addEventListener("click",()=>E(e.dataset.id))})}function g(e){e?(I(),a.cartDrawer.classList.add("active"),a.cartOverlay.classList.add("active"),a.body.style.overflow="hidden"):(a.cartDrawer.classList.remove("active"),a.cartOverlay.classList.remove("active"),a.body.style.overflow="auto")}function p(){const e=document.getElementById("order-submit-btn"),t=document.getElementById("enquiry-submit-btn"),i=document.querySelector('input[name="subject"]'),r=document.getElementById("address");if(o.length===0){a.formOrderSummary.style.display="block",a.summaryList.innerHTML=`
      <li style="color: var(--text-light); text-align: center; padding: 0.5rem 0; font-style: italic;">
        No items in basket. Submitting as general enquiry.
      </li>
    `,a.summaryTotal.textContent="₹0",a.orderDetailsInput.value="Mode: General Enquiry (Empty Cart)",e&&(e.style.display="none"),t&&(t.style.display="block"),i&&(i.value="New General Enquiry - Ekam Organics"),r&&r.removeAttribute("required");return}a.formOrderSummary.style.display="block",a.summaryList.innerHTML=o.map(s=>`
    <li style="display: flex; justify-content: space-between;">
      <span>${s.qty}x ${s.title}</span>
      <span>₹${s.price*s.qty}</span>
    </li>
  `).join("");const n=L();a.summaryTotal.textContent=`₹${n}`;const c=o.map(s=>`${s.qty}x ${s.title} (₹${s.price} ea) = ₹${s.price*s.qty}`).join(`
`);a.orderDetailsInput.value=`Order Details:
${c}

Grand Total: ₹${n}`,e&&(e.style.display="block"),t&&(t.style.display="none"),i&&(i.value="New Soap Order - Ekam Organics"),r&&r.setAttribute("required","")}function T(e){const t=l.indexOf(e);t>-1?(l.splice(t,1),u("Item removed from wishlist")):(l.push(e),u("Item added to wishlist!")),localStorage.setItem("ekam_wishlist",JSON.stringify(l)),y()}function u(e){a.notification.querySelector("span").textContent=e,a.notification.classList.add("active"),setTimeout(()=>{a.notification.classList.remove("active")},3e3)}function y(){const e=v.filter(t=>{const i=f==="all"||t.category===f,r=t.title.toLowerCase().includes(d.toLowerCase())||t.ingredients.toLowerCase().includes(d.toLowerCase())||t.benefits.toLowerCase().includes(d.toLowerCase());return i&&r});if(e.length===0){a.productsGrid.innerHTML=`
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-light);">
        <i class="fas fa-search" style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary-sage); opacity: 0.5;"></i>
        <p>No soaps matched your search or selection.</p>
      </div>
    `;return}a.productsGrid.innerHTML=e.map(t=>{const i=l.includes(t.id);return`
      <div class="product-card reveal active">
        ${t.badge?`<span class="product-tag">${t.badge}</span>`:""}
        <div class="product-image-wrapper">
          <img src="${t.image}" alt="${t.title}" loading="lazy">
          <button class="product-wishlist-btn ${i?"active":""}" data-id="${t.id}">
            <i class="${i?"fas":"far"} fa-heart"></i>
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${t.category}</span>
          <h3 class="product-title">${t.title}</h3>
          <p class="product-details">
            <strong>Benefits:</strong> ${t.benefits}<br>
            <strong>Ingredients:</strong> ${t.ingredients}
          </p>
          <div class="product-meta">
            <span class="product-price">₹${t.price.toFixed(2)}</span>
            <button class="product-add-btn add-to-cart-btn" data-id="${t.id}">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `}).join(""),document.querySelectorAll(".add-to-cart-btn").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation(),x(t.dataset.id)})}),document.querySelectorAll(".product-wishlist-btn").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation(),T(t.dataset.id)})})}a.filterButtons.forEach(e=>{e.addEventListener("click",()=>{a.filterButtons.forEach(t=>t.classList.remove("active")),e.classList.add("active"),f=e.dataset.category,y()})});a.searchInput.addEventListener("input",e=>{d=e.target.value,y()});function A(e){const t=$[e];t&&(a.ingredientCard.classList.add("fade-out"),setTimeout(()=>{a.ingredientCard.innerHTML=`
      <h3>${t.name}</h3>
      <span class="ingredient-scientific">${t.scientific}</span>
      <p class="ingredient-desc">${t.desc}</p>
      <ul class="ingredient-benefits-list">
        ${t.benefits.map(i=>`
          <li>
            <i class="fas fa-seedling"></i>
            <span>${i}</span>
          </li>
        `).join("")}
      </ul>
    `,a.ingredientCard.classList.remove("fade-out"),a.ingredientCard.classList.add("fade-in"),setTimeout(()=>{a.ingredientCard.classList.remove("fade-in")},400)},400))}a.ingredientItems.forEach(e=>{e.addEventListener("click",()=>{a.ingredientItems.forEach(t=>t.classList.remove("active")),e.classList.add("active"),A(e.dataset.ingredient)})});a.processSteps.forEach(e=>{e.addEventListener("click",()=>{a.processSteps.forEach(i=>i.classList.remove("active")),e.classList.add("active");const t=e.dataset.image;a.processImage.style.opacity=0,setTimeout(()=>{a.processImage.src=t,a.processImage.style.opacity=1},300)})});a.faqCards.forEach(e=>{const t=e.querySelector(".faq-header"),i=e.querySelector(".faq-body");t.addEventListener("click",()=>{const r=e.classList.contains("open");a.faqCards.forEach(n=>{n.classList.remove("open"),n.querySelector(".faq-body").style.maxHeight=null}),r||(e.classList.add("open"),i.style.maxHeight=i.scrollHeight+"px")})});a.orderForm.addEventListener("submit",function(e){e.preventDefault();const t=o.length===0,i=t?document.getElementById("enquiry-submit-btn"):document.getElementById("order-submit-btn"),r=i?i.innerHTML:"Submit";i&&(i.disabled=!0,i.innerHTML='<i class="fas fa-spinner fa-spin"></i> Submitting...');const n=document.getElementById("name").value,c=document.getElementById("email").value,s=document.getElementById("phone").value,k=document.getElementById("address")?document.getElementById("address").value:"N/A",B=document.getElementById("message").value,w=a.orderDetailsInput.value,C=t?"New General Enquiry - Ekam Organics":"New Soap Order - Ekam Organics",q=`Name: ${n}
Email: ${c}
Phone: ${s}
Address: ${k}

Custom Requests/Notes:
${B}

${w}`;{const O=`mailto:pvenkatabhargav@gmail.com?subject=${encodeURIComponent(C)}&body=${encodeURIComponent(q)}`;window.location.href=O,o.length>0&&(o=[],m()),a.orderForm.reset(),p(),i&&(i.disabled=!1,i.innerHTML=r),a.modalOverlay.classList.add("active");return}});a.modalCloseBtn.addEventListener("click",()=>{a.modalOverlay.classList.remove("active"),a.body.style.overflow="auto"});window.addEventListener("scroll",()=>{window.scrollY>50?a.header.classList.add("scrolled"):a.header.classList.remove("scrolled")});function N(){const e=localStorage.getItem("ekam_theme")||"light";document.documentElement.setAttribute("data-theme",e),S(e)}function S(e){const t=a.themeToggle.querySelector("i");e==="dark"?t.className="fas fa-sun":t.className="fas fa-moon"}a.themeToggle.addEventListener("click",()=>{const t=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",t),localStorage.setItem("ekam_theme",t),S(t),u(`${t.charAt(0).toUpperCase()+t.slice(1)} mode active`)});a.cartToggleBtn.addEventListener("click",()=>g(!0));a.cartCloseBtn.addEventListener("click",()=>g(!1));a.cartOverlay.addEventListener("click",()=>g(!1));a.checkoutBtn.addEventListener("click",()=>{g(!1),document.getElementById("place-order-section").scrollIntoView({behavior:"smooth"})});a.menuToggle.addEventListener("click",()=>{a.menuToggle.classList.toggle("active");const e=a.navMenu.classList.toggle("active");a.body.style.overflow=e?"hidden":"auto"});a.navLinks.forEach(e=>{e.addEventListener("click",()=>{a.menuToggle.classList.remove("active"),a.navMenu.classList.remove("active"),a.body.style.overflow="auto"})});const P={root:null,threshold:.1,rootMargin:"0px 0px -50px 0px"},M=new IntersectionObserver((e,t)=>{e.forEach(i=>{i.isIntersecting&&(i.target.classList.add("active"),t.unobserve(i.target))})},P);window.addEventListener("DOMContentLoaded",()=>{N(),y(),b(),p(),document.querySelectorAll(".reveal").forEach(e=>M.observe(e))});
