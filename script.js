const primaryNavigation = document.getElementById("primary-navigation");
const mobileNavOverlay = document.getElementById("overlay");
const mobileMenuOpen = document.getElementById("mobile-menu-open");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const firstNavLink = document.querySelector(".nav-link");

// ========================================= //
//  QUANTITY INPUT LOGIC (Plus & Minus Icon) //
// ========================================= //

const quantity = document.getElementById('quantity');
const btnDecrement = document.querySelector('.minus');
const btnIncrement = document.querySelector('.plus');

btnDecrement.addEventListener('click', () => {
    quantity.stepDown();
});

btnIncrement.addEventListener('click', () => {
    quantity.stepUp();
});

// ========================================= //
//  RESPONSIVE HEADER NAVIGATION LOGIC       //
// ========================================= //

const toggleNavigation = () => {
    primaryNavigation.classList.toggle("active");
    mobileNavOverlay.classList.toggle("active");

    const isExpanded = mobileMenuOpen.getAttribute("aria-expanded") === "true";
    mobileMenuOpen.setAttribute("aria-expanded", !isExpanded);

    if(primaryNavigation.classList.contains("active")) {
        primaryNavigation.removeAttribute("inert");
        setTimeout(() => firstNavLink.focus(), 50);
    } else {
        primaryNavigation.setAttribute("inert", "");
        mobileMenuOpen.focus();
    }
};

const mediaQuery = window.matchMedia('(min-width: 48em)');
const headerLeft = document.querySelector('.header-left');

function handleNavPlacement(e) {
    if (e.matches) {
        if (primaryNavigation && headerLeft) {
            headerLeft.appendChild(primaryNavigation);

            primaryNavigation.removeAttribute("inert");
        }
    } else {
        if (primaryNavigation) {
            document.body.appendChild(primaryNavigation);

            if(!primaryNavigation.classList.contains("active")) {
                primaryNavigation.setAttribute("inert", "");
            }
        }
    }
}

handleNavPlacement(mediaQuery);

mediaQuery.addEventListener('change', handleNavPlacement);

mobileMenuOpen.addEventListener("click", toggleNavigation);
mobileMenuClose.addEventListener("click", toggleNavigation);

// ========================================= //
//  CART DROPDOWN LOGIC                      //
// ========================================= //

const cartBtn = document.getElementById('cart-btn');
const cartContainer = document.querySelector('.cart-dropdown-container');
const cartDropdownMenu = document.getElementById('cart-dropdown-menu');

cartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = cartContainer.classList.toggle('active');
    
    cartBtn.setAttribute('aria-expanded', isActive);
});

window.addEventListener('click', () => {
    if (cartContainer.classList.contains('active')) {
        cartContainer.classList.remove('active');
        cartBtn.setAttribute('aria-expanded', 'false');
    }
});

// ========================================= //
//  PRODUCT IMAGE UPDATE LOGIC               //
// ========================================= //

const imageElement = document.getElementById('main-product-image');
const desktopThumbBtns = document.querySelectorAll('.thumbnail-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const productImages = [
    {
        src: "assets/images/image-product-1.jpg",
        alt: "Fall Limited Edition Sneakers showing the side progile resting on two white stones"
    },
    {
        src: "assets/images/image-product-2.jpg",
        alt: "Pair of white, beige, and orange sneakers displayed on white stones with dry branches in front"
    },
    {
        src: "assets/images/image-product-3.jpg",
        alt: "Single sneaker resting on a stack of white stones with an orange background"
    },
    {
        src: "assets/images/image-product-4.jpg",
        alt: "Side profile of a single sneaker balanced horizontally on stacked white stones with an orange background"
    }
];

let currentIndex = 0;

function updateProductImage() {
    const currentProduct = productImages[currentIndex];

    imageElement.src = currentProduct.src;
    imageElement.alt = currentProduct.alt;

    desktopThumbBtns.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-current', 'false');
    });

    if(desktopThumbBtns[currentIndex]) {
        desktopThumbBtns[currentIndex].classList.add('active');
        desktopThumbBtns[currentIndex].setAttribute('aria-current', 'true');
    }
}

desktopThumbBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        currentIndex = index;
        updateProductImage();
    });
});

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if(currentIndex >= productImages.length) {
        currentIndex = 0;
    }

    updateProductImage();
});

prevBtn.addEventListener('click', () => {
    currentIndex--;

    if(currentIndex < 0) {
        currentIndex = productImages.length - 1;
    }

    updateProductImage();
});

// ========================================= //
//  ADD TO CART LOGIC WITH BADGE             //
// ========================================= //
const addToCartForm = document.querySelector(".add-to-cart-form");
const cartBadge = document.getElementById('cart-badge');
const cartFilledBody = document.getElementById('cart-filled-body');
const cartEmptyBody = document.getElementById('cart-empty-body');

const quantityInput = document.getElementById('quantity');

let totalCartItems = 0;

addToCartForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const quantityValue = parseInt(quantityInput.value);

    if (quantityValue <= 0) return;

    const productName = document.querySelector('.product-title').textContent;
    const priceText = document.querySelector('.current-price').textContent;
    const productPrice = parseFloat(priceText.replace('$', ''));
    const productThumbnail = 'assets/images/image-product-1-thumbnail.jpg';

    totalCartItems += quantityValue;
    const totalPrice = (productPrice * totalCartItems).toFixed(2);

    cartBadge.textContent = totalCartItems;
    cartBadge.style.display = 'inline-block';

    cartBtn.setAttribute('aria-label', `Shopping cart, ${totalCartItems} items`);

    cartFilledBody.innerHTML = `
        <div class="cart-item">
            <img src="${productThumbnail}" alt="${productName} preview" class="cart-item-img">
            <div class="cart-item-detail">
                <p class="cart-item-title">${productName}</p>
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

    cartEmptyBody.style.display = 'none';
    cartFilledBody.style.display = 'block';

    const deleteBtn = document.getElementById('delete-item-btn');
    deleteBtn.addEventListener('click', () => {
        totalCartItems = 0;

        cartBadge.style.display = 'none';
        cartBadge.textContent = '0';

        cartFilledBody.innerHTML = '';
        cartFilledBody.style.display = 'none';
        cartEmptyBody.style.display = 'block';

        cartBtn.setAttribute('aria-label', 'Shopping cart, 0 items');
    });
});

// ========================================= //
// LIGHTBOX LOGIC                            //
// ========================================= //

const lightboxModal = document.getElementById('lightbox-modal');
const lightboxCloseBtn = document.getElementById('lightbox-close');
const lightboxMainImg = document.getElementById('lightbox-main-image');
const lightboxPrevBtn = document.getElementById('lightbox-prev');
const lightboxNextBtn = document.getElementById('lightbox-next');
const lightboxThumbBtns = document.querySelectorAll('.lightbox-thumb-btn');

const desktopMainImg = document.getElementById('main-product-image');
const pageWrapper = document.getElementById('page-wrapper');

let lightboxIndex = 0;

// Open Lightbox
desktopMainImg.addEventListener('click', () => {
    if (window.innerWidth >= 768) {
        lightboxModal.classList.add('active');
        if (typeof pageWrapper !== 'undefined') pageWrapper.setAttribute('inert', ''); 
        lightboxIndex = currentIndex;
        updateLightboxImage();
    }
});

// Lightbox keyboard listener for enter and spacebar
desktopMainImg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); // Prevents the Spacebar from scrolling the page down
        
        if (window.innerWidth >= 768) {
            lightboxModal.classList.add('active');
            if (typeof pageWrapper !== 'undefined') pageWrapper.setAttribute('inert', ''); 
            lightboxIndex = currentIndex;
            updateLightboxImage();
        }
    }
});

// Close Lightbox
lightboxCloseBtn.addEventListener('click', () => {
    lightboxModal.classList.remove('active');
    pageWrapper.removeAttribute('inert');
});

// Navigate Lightbox
function updateLightboxImage() {
    // Update main image source and alt text
    lightboxMainImg.src = productImages[lightboxIndex].src;
    lightboxMainImg.alt = productImages[lightboxIndex].alt;

    // Update active state on thumbnails
    lightboxThumbBtns.forEach(btn => btn.classList.remove('active'));
    lightboxThumbBtns[lightboxIndex].classList.add('active');
}

lightboxNextBtn.addEventListener('click', () => {
    lightboxIndex++;
    if (lightboxIndex >= productImages.length) {
        lightboxIndex = 0;
    }
    updateLightboxImage();
});

lightboxPrevBtn.addEventListener('click', () => {
    lightboxIndex--;
    if (lightboxIndex < 0) {
        lightboxIndex = productImages.length - 1;
    }
    updateLightboxImage();
});

// Click Lightbox Thumbnails to change image
lightboxThumbBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        lightboxIndex = index;
        updateLightboxImage();
    });
});


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close Mobile Nav
        if (primaryNavigation.classList.contains('active')) {
            toggleNavigation();
        }
        
        // Close Cart Dropdown
        if (cartContainer.classList.contains('active')) {
            cartContainer.classList.remove('active');
            cartBtn.setAttribute('aria-expanded', 'false');
        }

        // Close Lightbox
        if (lightboxModal.classList.contains('active')) {
            lightboxModal.classList.remove('active');
            
            // Remove inert from the page wrapper
            if (typeof pageWrapper !== 'undefined') {
                pageWrapper.removeAttribute('inert');
            }
            
            //  Return keyboard focus back to the main image
            desktopMainImg.focus();
        }
    }
});




