// ========================================= //
//  DOM ELEMENTS & STATE                     //
// ========================================= //
const DOM = {
    primaryNavigation: document.getElementById("primary-navigation"),
    mobileNavOverlay: document.getElementById("overlay"),
    mobileMenuOpen: document.getElementById("mobile-menu-open"),
    mobileMenuClose: document.getElementById("mobile-menu-close"),
    quantity: document.getElementById('quantity'),
    cartBtn: document.getElementById('cart-btn'),
    cartContainer: document.querySelector('.cart-dropdown-container'),
    cartBadge: document.getElementById('cart-badge'),
    cartFilledBody: document.getElementById('cart-filled-body'),
    cartEmptyBody: document.getElementById('cart-empty-body'),
    lightboxModal: document.getElementById('lightbox-modal'),
    pageWrapper: document.getElementById('page-wrapper'),
    desktopMainImg: document.getElementById('main-product-image')
};

const productImages = [
    { src: "assets/images/image-product-1.jpg", alt: "Fall Limited Edition Sneakers side profile" },
    { src: "assets/images/image-product-2.jpg", alt: "Pair of white, beige, and orange sneakers" },
    { src: "assets/images/image-product-3.jpg", alt: "Single sneaker on white stones" },
    { src: "assets/images/image-product-4.jpg", alt: "Side profile of single sneaker balanced" }
];

let totalCartItems = 0;

// ========================================= //
//  QUANTITY LOGIC                           //
// ========================================= //
document.querySelector('.minus').addEventListener('click', () => DOM.quantity.stepDown());
document.querySelector('.plus').addEventListener('click', () => DOM.quantity.stepUp());

// ========================================= //
//  RESPONSIVE NAVIGATION LOGIC              //
// ========================================= //
const toggleNavigation = () => {
    const isActive = DOM.primaryNavigation.classList.toggle("active");
    DOM.mobileNavOverlay.classList.toggle("active");
    DOM.mobileMenuOpen.setAttribute("aria-expanded", isActive);

    if (isActive) {
        DOM.primaryNavigation.removeAttribute("inert");
        setTimeout(() => document.querySelector(".nav-link")?.focus(), 50);
    } else {
        DOM.primaryNavigation.setAttribute("inert", "");
        DOM.mobileMenuOpen.focus();
    }
};

DOM.mobileMenuOpen.addEventListener("click", toggleNavigation);
DOM.mobileMenuClose.addEventListener("click", toggleNavigation);

const mediaQuery = window.matchMedia('(min-width: 60em)');
const headerLeft = document.querySelector('.header-left');

const handleNavPlacement = (e) => {
    if (e.matches && DOM.primaryNavigation && headerLeft) {
        headerLeft.appendChild(DOM.primaryNavigation);
        DOM.primaryNavigation.removeAttribute("inert");
    } else if (DOM.primaryNavigation) {
        document.body.appendChild(DOM.primaryNavigation);
        if (!DOM.primaryNavigation.classList.contains("active")) {
            DOM.primaryNavigation.setAttribute("inert", "");
        }
    }
};

mediaQuery.addEventListener('change', handleNavPlacement);
handleNavPlacement(mediaQuery);

// ========================================= //
//  CART DROPDOWN LOGIC                      //
// ========================================= //
DOM.cartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = DOM.cartContainer.classList.toggle('active');
    DOM.cartBtn.setAttribute('aria-expanded', isActive);
});

window.addEventListener('click', (e) => {
    if (!DOM.cartContainer.contains(e.target) && DOM.cartContainer.classList.contains('active')) {
        DOM.cartContainer.classList.remove('active');
        DOM.cartBtn.setAttribute('aria-expanded', 'false');
    }
});

// ========================================= //
//  REUSABLE GALLERY LOGIC (DRY)             //
// ========================================= //
function createGallery(mainImgEl, thumbEls, prevBtn, nextBtn) {
    let currentIndex = 0;

    const updateView = () => {
        mainImgEl.src = productImages[currentIndex].src;
        mainImgEl.alt = productImages[currentIndex].alt;

        thumbEls.forEach((btn, idx) => {
            const isMatch = idx === currentIndex;
            btn.classList.toggle('active', isMatch);
            btn.setAttribute('aria-current', isMatch);
        });
    };

    thumbEls.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentIndex = index;
            updateView();
        });
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % productImages.length;
        updateView();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + productImages.length) % productImages.length;
        updateView();
    });

    return {
        getIndex: () => currentIndex,
        setIndex: (idx) => { currentIndex = idx; updateView(); }
    };
}

// Initialize Desktop Gallery
const desktopThumbBtns = document.querySelectorAll('.thumbnail-btn');
const desktopPrevBtn = document.getElementById('prev-btn'); // Assuming mobile view has these
const desktopNextBtn = document.getElementById('next-btn');
const desktopGallery = createGallery(DOM.desktopMainImg, desktopThumbBtns, desktopPrevBtn, desktopNextBtn);

// Initialize Lightbox Gallery
const lightboxThumbBtns = document.querySelectorAll('.lightbox-thumb-btn');
const lightboxGallery = createGallery(
    document.getElementById('lightbox-main-image'), 
    lightboxThumbBtns, 
    document.getElementById('lightbox-prev'), 
    document.getElementById('lightbox-next')
);

// ========================================= //
// LIGHTBOX MODAL LOGIC                      //
// ========================================= //
const openLightbox = () => {
    if (window.innerWidth >= 960) {
        DOM.lightboxModal.classList.add('active');
        if (DOM.pageWrapper) DOM.pageWrapper.setAttribute('inert', ''); 
        // Sync lightbox index with whatever desktop is currently showing
        lightboxGallery.setIndex(desktopGallery.getIndex());
    }
};

DOM.desktopMainImg.addEventListener('click', openLightbox);
DOM.desktopMainImg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox();
    }
});

document.getElementById('lightbox-close').addEventListener('click', () => {
    DOM.lightboxModal.classList.remove('active');
    if (DOM.pageWrapper) DOM.pageWrapper.removeAttribute('inert');
});

// ========================================= //
//  ADD TO CART LOGIC WITH BADGE             //
// ========================================= //
const updateCartUI = () => {
    if (totalCartItems === 0) {
        DOM.cartBadge.style.display = 'none';
        DOM.cartBadge.textContent = '0';
        DOM.cartFilledBody.innerHTML = '';
        DOM.cartFilledBody.style.display = 'none';
        DOM.cartEmptyBody.style.display = 'block';
        DOM.cartBtn.setAttribute('aria-label', 'Shopping cart, 0 items');
    }
};

document.querySelector(".add-to-cart-form").addEventListener('submit', (e) => {
    e.preventDefault();
    const quantityValue = parseInt(DOM.quantity.value);
    if (quantityValue <= 0) return;

    const productPrice = 125.00; // Hardcoded or query it safely
    const productThumbnail = 'assets/images/image-product-1-thumbnail.jpg';
    
    totalCartItems += quantityValue;
    const totalPrice = (productPrice * totalCartItems).toFixed(2);

    DOM.cartBadge.textContent = totalCartItems;
    DOM.cartBadge.style.display = 'inline-block';
    DOM.cartBtn.setAttribute('aria-label', `Shopping cart, ${totalCartItems} items`);

    DOM.cartEmptyBody.style.display = 'none';
    DOM.cartFilledBody.style.display = 'block';
    
    DOM.cartFilledBody.innerHTML = `
        <div class="cart-item">
            <img src="${productThumbnail}" alt="Product preview" class="cart-item-img">
            <div class="cart-item-detail">
                <p class="cart-item-title">Fall Limited Edition Sneakers</p>
                <p class="cart-item-pricing">
                    $${productPrice.toFixed(2)} x ${totalCartItems} <span class="cart-total-price">$${totalPrice}</span>
                </p>
            </div>
            <button class="cart-delete-btn" id="delete-item-btn" aria-label="Delete Item">
                <svg width="14" height="16" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                    <defs>
                        <!-- Ganti id menjadi icon-delete -->
                        <path d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z" id="icon-delete"/>
                    </defs><use fill="#C3CAD9" fill-rule="nonzero" xlink:href="#icon-delete"/>
                </svg>
            </button>
        </div>
        <button class="checkout-btn">Checkout</button>
    `;
});

// Event Delegation for Delete Button (Performance Fix)
DOM.cartFilledBody.addEventListener('click', (e) => {
    if (e.target.closest('#delete-item-btn')) {
        totalCartItems = 0;
        updateCartUI();
    }
});

// ========================================= //
//  GLOBAL ESCAPE KEY LOGIC                  //
// ========================================= //
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (DOM.primaryNavigation.classList.contains('active')) toggleNavigation();
        if (DOM.cartContainer.classList.contains('active')) {
            DOM.cartContainer.classList.remove('active');
            DOM.cartBtn.setAttribute('aria-expanded', 'false');
        }
        if (DOM.lightboxModal.classList.contains('active')) {
            DOM.lightboxModal.classList.remove('active');
            if (DOM.pageWrapper) DOM.pageWrapper.removeAttribute('inert');
            DOM.desktopMainImg.focus();
        }
    }
});