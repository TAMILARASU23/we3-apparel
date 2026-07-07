/* ==========================================================================
   we 3 E-Commerce Frontend Logic
   ========================================================================== */

// 1. PRODUCT CATALOG DATA
const products = [
  {
    id: "we3-m-ts-1",
    name: "Classic Heavyweight Tee",
    category: "men",
    type: "tshirt",
    price: 1299,
    originalPrice: 1799,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800",
    description: "Crafted from 240 GSM organic combed cotton, our Heavyweight Tee features a structured drape and a clean crewneck collar. Pre-shrunk for the perfect fit that lasts.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Off-White", hex: "#f5f5f0" },
      { name: "Charcoal Black", hex: "#1e1e1e" },
      { name: "Olive Drab", hex: "#4b5320" }
    ],
    rating: 4.8,
    reviewsCount: 128,
    badge: "Best Seller"
  },
  {
    id: "we3-m-pl-1",
    name: "Structured Pique Polo",
    category: "men",
    type: "polo",
    price: 1899,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800",
    description: "Designed for a seamless transition from morning meetings to evening dinners. Made with fine double-knit pique cotton with subtle side slits and structured collars.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Navy Blue", hex: "#1a2c42" },
      { name: "Heather Grey", hex: "#a8a9ad" },
      { name: "Pure White", hex: "#ffffff" }
    ],
    rating: 4.9,
    reviewsCount: 96,
    badge: "Premium"
  },
  {
    id: "we3-m-tt-1",
    name: "WE3 Premium Olive Waffle Vest",
    category: "men",
    type: "tanktop",
    price: 249,
    originalPrice: 499,
    image: "assets/images/Sleeveless Tshirt for Men _ Tank Top for Men\'s _ Vest for Man Waffle Vest.jpg",
    description: "Form-fitting waffle textured vest for men in premium olive green. Made with lightweight fabric for ultimate breathability and style.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Olive Green", hex: "#708238" }
    ],
    rating: 4.8,
    reviewsCount: 245,
    badge: "Under 250"
  },
  {
    id: "we3-m-tt-2",
    name: "Gym Graphic Navy Tank",
    category: "men",
    type: "tanktop",
    price: 299,
    originalPrice: 499,
    image: "assets/images/6gpNW.jpg",
    description: "Eat Sleep Gym Repeat premium printed tank top in deep navy blue. Crafted from soft durable cotton knits designed for intense workout routines.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Navy Blue", hex: "#1b2c42" }
    ],
    rating: 4.7,
    reviewsCount: 182,
    badge: "Gym Wear"
  },
  {
    id: "we3-m-tt-3",
    name: "Spotlight Athletic Tank",
    category: "men",
    type: "tanktop",
    price: 399,
    originalPrice: 699,
    image: "assets/images/Gemini_Generated_Image_65jw7t65jw7t65jw.png",
    description: "High-performance solid navy athletic tank top. Fits perfectly to highlight structure, engineered with sweat-wicking knit fibers.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Navy Blue", hex: "#1b2c42" }
    ],
    rating: 4.9,
    reviewsCount: 110,
    badge: "Best Seller"
  },
  {
    id: "we3-m-tt-4",
    name: "Spider-Man Graphic Black Vest",
    category: "men",
    type: "tanktop",
    price: 449,
    originalPrice: 799,
    image: "assets/images/Gemini_Generated_Image_6oq7j86oq7j86oq7.png",
    description: "Limited edition custom Spider-Man printed black vest. Features premium graphic print on front, crafted from breathable cotton jersey.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Jet Black", hex: "#000000" }
    ],
    rating: 4.8,
    reviewsCount: 154,
    badge: "Exclusive"
  },
  {
    id: "we3-m-tt-5",
    name: "Never Give Up Graphic Tank",
    category: "men",
    type: "tanktop",
    price: 349,
    originalPrice: 599,
    image: "assets/images/Gemini_Generated_Image_77f3mv77f3mv77f3.png",
    description: "Never Give Up graphic navy tank top with stylish silver foil printing. Encourages and motivates you to push past limits.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Navy Blue", hex: "#1b2c42" }
    ],
    rating: 4.8,
    reviewsCount: 92,
    badge: "Motivational"
  },
  {
    id: "we3-m-tt-6",
    name: "Motivational Print Close-up Tank",
    category: "men",
    type: "tanktop",
    price: 349,
    originalPrice: 599,
    image: "assets/images/Gemini_Generated_Image_n2xj5kn2xj5kn2xj.png",
    description: "Detail design of our motivational tank line. Heavy texture silver screen-print that doesn't crack or peel under wear.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Navy Blue", hex: "#1b2c42" }
    ],
    rating: 4.7,
    reviewsCount: 78,
    badge: "Gym Wear"
  },
  {
    id: "we3-m-tt-7",
    name: "Spider-Man Ribbed Black Vest",
    category: "men",
    type: "tanktop",
    price: 449,
    originalPrice: 799,
    image: "assets/images/Gemini_Generated_Image_nri6wcnri6wcnri6.png",
    description: "Special ribbed knit variation of the Spider-Man vest. Ribbed fabric offers excellent stretch comfort and premium styling.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Jet Black", hex: "#000000" }
    ],
    rating: 4.9,
    reviewsCount: 167,
    badge: "Special Edition"
  },
  {
    id: "we3-m-tt-8",
    name: "Never Give Up Mannequin Display",
    category: "men",
    type: "tanktop",
    price: 349,
    originalPrice: 599,
    image: "assets/images/Gemini_Generated_Image_nt4fybnt4fybnt4f.png",
    description: "Classic fit display of our motivational gym tank. Clean crew neckline and deep armholes designed for full mobility.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Navy Blue", hex: "#1b2c42" }
    ],
    rating: 4.8,
    reviewsCount: 88,
    badge: "Core Essential"
  },
  {
    id: "we3-m-tt-9",
    name: "Never Give Up Flat Lay Tank",
    category: "men",
    type: "tanktop",
    price: 299,
    originalPrice: 499,
    image: "assets/images/Gemini_Generated_Image_qm78l9qm78l9qm78.png",
    description: "Minimalist flat lay display of our motivational graphic tank. Highly breathable, lightweight cotton-poly blend fabric.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Navy Blue", hex: "#1b2c42" }
    ],
    rating: 4.6,
    reviewsCount: 47,
    badge: "Basic"
  },
  {
    id: "we3-w-ts-1",
    name: "Oversized Boyfriend Tee",
    category: "women",
    type: "tshirt",
    price: 1199,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800",
    description: "The ultimate relaxed tee. Crafted from lightweight, ultra-soft Pima cotton. Dropped shoulders and an effortless silhouette that styles easily with denim.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sand Beige", hex: "#e1cfb4" },
      { name: "Powder Pink", hex: "#f3e1e1" },
      { name: "Washed Black", hex: "#2b2b2b" }
    ],
    rating: 4.7,
    reviewsCount: 154,
    badge: "Trending"
  },
  {
    id: "we3-w-pl-1",
    name: "Cropped Knit Polo",
    category: "women",
    type: "polo",
    price: 1799,
    originalPrice: 2299,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800",
    description: "A playful, modern take on the vintage golf polo. Knitted with breathable cotton yarn in a cropped boxy cut. Completed with shell buttons.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Sage Green", hex: "#9caf88" },
      { name: "Lemon Yellow", hex: "#fff3cd" },
      { name: "Lilac Lavender", hex: "#e2d1f0" }
    ],
    rating: 4.5,
    reviewsCount: 83,
    badge: "Limited"
  },
  {
    id: "we3-w-tt-1",
    name: "High-Neck Ribbed Tank",
    category: "women",
    type: "tanktop",
    price: 799,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800",
    description: "A versatile wardrobe staple with a flattering high-cut neckline and ribbed knit texture. Offers secure, supportive hug and premium stretch retention.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Off-White", hex: "#fbfbf9" },
      { name: "Mocha Brown", hex: "#6e5a4f" },
      { name: "Forest Green", hex: "#1e3322" }
    ],
    rating: 4.8,
    reviewsCount: 192,
    badge: "Core Essential"
  },
  {
    id: "we3-k-ts-1",
    name: "Kids Cotton Pocket Tee",
    category: "kids",
    type: "tshirt",
    price: 699,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=800",
    description: "Super soft, itch-free cotton t-shirt with a contrasting front pocket. Sturdy double-stitched seams designed to handle daily play and endless laundry cycles.",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Mustard Yellow", hex: "#e5a93b" },
      { name: "Sky Blue", hex: "#a4c2e6" },
      { name: "Mint Green", hex: "#b4d8c8" }
    ],
    rating: 4.7,
    reviewsCount: 45,
    badge: "Kid-Friendly"
  },
  {
    id: "we3-k-pl-1",
    name: "Kids Smart Cotton Polo",
    category: "kids",
    type: "polo",
    price: 999,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800",
    description: "Smart, classic polo shirt made with 100% breathable organic cotton. Durable collar that doesn't roll, soft flat-locked seams to prevent skin irritation.",
    sizes: ["5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Crimson Red", hex: "#b82631" },
      { name: "Classic Navy", hex: "#132238" },
      { name: "Bright White", hex: "#ffffff" }
    ],
    rating: 4.8,
    reviewsCount: 39,
    badge: "Smart Wear"
  },
  {
    id: "we3-k-tt-1",
    name: "Kids Active Summer Tank",
    category: "kids",
    type: "tanktop",
    price: 599,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?q=80&w=800",
    description: "Keep them cool and active all summer long. Made with ultra-soft, lightweight jersey cotton that draws moisture away. Soft neck line and tags printed directly on fabric.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    colors: [
      { name: "Teal Green", hex: "#008080" },
      { name: "Heather Grey", hex: "#cacbcd" },
      { name: "Coral Orange", hex: "#ff7f50" }
    ],
    rating: 4.6,
    reviewsCount: 27,
    badge: "Cool Comfort"
  },
  {
    id: "we3-m-ts-2",
    name: "Luxury Heavyweight Tee - Black",
    category: "men",
    type: "tshirt",
    price: 1399,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800",
    description: "Limited edition heavyweight tee in pitch black. Structured shoulders, high neck crew collar, and crafted from 280 GSM luxury loopback cotton. Pre-shrunk.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pitch Black", hex: "#000000" }
    ],
    rating: 4.9,
    reviewsCount: 72,
    badge: "Exclusive"
  },
  {
    id: "we3-w-pl-2",
    name: "Linen Relaxed Polo",
    category: "women",
    type: "polo",
    price: 1899,
    originalPrice: 2599,
    image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800",
    description: "An airy linen-cotton blend polo shirt with an open neck (buttonless placket). Slouchy boyfriend silhouette makes it perfect for resort wear or hot afternoons.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Oatmeal Linen", hex: "#dcd6cd" },
      { name: "Sage Green", hex: "#9caf88" }
    ],
    rating: 4.7,
    reviewsCount: 58,
    badge: "New Release"
  },
  {
    id: "we3-k-tt-2",
    name: "Kids Playroom Striped Tank",
    category: "kids",
    type: "tanktop",
    price: 649,
    originalPrice: 849,
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800",
    description: "A fun striped tank top featuring classic sailor stripes. Made from durable interlock cotton that stretches as kids jump, crawl, and play.",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Blue Stripe", hex: "#4b6c96" },
      { name: "Red Stripe", hex: "#bd4a4a" }
    ],
    rating: 4.8,
    reviewsCount: 31,
    badge: "Playroom Pack"
  }
];

// 2. STATE INITIALIZATION
let state = {
  currentCategory: "all", // "all", "men", "women", "kids"
  currentType: "all",     // "all", "tshirt", "polo", "tanktop"
  searchQuery: "",
  sortBy: "featured",     // "featured", "price-low", "price-high", "name-asc"
  cart: JSON.parse(localStorage.getItem("we3_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("we3_wishlist")) || []
};

// 3. DOM ELEMENTS
const DOM = {
  announcementBar: document.getElementById("announcementBar"),
  mainHeader: document.getElementById("mainHeader"),
  navLinks: document.getElementById("navLinks"),
  navItems: document.querySelectorAll(".nav-item"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  navCloseBtn: document.getElementById("navCloseBtn"),
  
  searchTrigger: document.getElementById("searchTrigger"),
  searchOverlay: document.getElementById("searchOverlay"),
  searchInput: document.getElementById("searchInput"),
  searchClearBtn: document.getElementById("searchClearBtn"),
  searchCloseBtn: document.getElementById("searchCloseBtn"),
  
  heroSection: document.getElementById("heroSection"),
  heroLearnMore: document.getElementById("heroLearnMore"),
  
  typeFilters: document.getElementById("typeFilters"),
  filterPills: document.querySelectorAll(".filter-pill"),
  productCount: document.getElementById("productCount"),
  sortSelect: document.getElementById("sortSelect"),
  
  activeFiltersSummary: document.getElementById("activeFiltersSummary"),
  activePillsList: document.getElementById("activePillsList"),
  clearAllFiltersBtn: document.getElementById("clearAllFiltersBtn"),
  
  productsGrid: document.getElementById("productsGrid"),
  
  // Cart Drawer
  cartTrigger: document.getElementById("cartTrigger"),
  cartBadge: document.getElementById("cartBadge"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartDrawerOverlay: document.getElementById("cartDrawerOverlay"),
  cartCloseBtn: document.getElementById("cartCloseBtn"),
  cartCountHeader: document.getElementById("cartCountHeader"),
  shippingProgressContainer: document.getElementById("shippingProgressContainer"),
  shippingProgressText: document.getElementById("shippingProgressText"),
  shippingProgressBarFill: document.getElementById("shippingProgressBarFill"),
  cartItemsWrapper: document.getElementById("cartItemsWrapper"),
  cartEmptyState: document.getElementById("cartEmptyState"),
  cartItemsList: document.getElementById("cartItemsList"),
  cartFooter: document.getElementById("cartFooter"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartShipping: document.getElementById("cartShipping"),
  cartTotal: document.getElementById("cartTotal"),
  cartStartShopping: document.getElementById("cartStartShopping"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  
  // Wishlist Drawer
  wishlistTrigger: document.getElementById("wishlistTrigger"),
  wishlistBadge: document.getElementById("wishlistBadge"),
  wishlistDrawer: document.getElementById("wishlistDrawer"),
  wishlistDrawerOverlay: document.getElementById("wishlistDrawerOverlay"),
  wishlistCloseBtn: document.getElementById("wishlistCloseBtn"),
  wishlistCountHeader: document.getElementById("wishlistCountHeader"),
  wishlistItemsWrapper: document.getElementById("wishlistItemsWrapper"),
  wishlistEmptyState: document.getElementById("wishlistEmptyState"),
  wishlistItemsList: document.getElementById("wishlistItemsList"),
  
  // Product Detail Modal
  productModalOverlay: document.getElementById("productModalOverlay"),
  productModalCloseBtn: document.getElementById("productModalCloseBtn"),
  productModalContent: document.getElementById("productModalContent"),
  
  // Checkout Modal
  checkoutModalOverlay: document.getElementById("checkoutModalOverlay"),
  checkoutModalCloseBtn: document.getElementById("checkoutModalCloseBtn"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutItemsList: document.getElementById("checkoutItemsList"),
  checkoutSubtotal: document.getElementById("checkoutSubtotal"),
  checkoutShipping: document.getElementById("checkoutShipping"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  checkoutOrderTotal: document.getElementById("checkoutOrderTotal"),
  submitOrderBtn: document.getElementById("submitOrderBtn"),
  
  // Success Modal
  orderSuccessModalOverlay: document.getElementById("orderSuccessModalOverlay"),
  successCloseBtn: document.getElementById("successCloseBtn"),
  successOrderId: document.getElementById("successOrderId"),
  successEmail: document.getElementById("successEmail"),
  
  // Footer Links
  categoryLinks: document.querySelectorAll(".category-link"),
  typeLinks: document.querySelectorAll(".type-link"),
  newsletterForm: document.getElementById("newsletterForm")
};

// 4. EVENT LISTENERS SETUP
function initEventListeners() {
  // Sticky Header on Scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      DOM.mainHeader.classList.add("scrolled");
    } else {
      DOM.mainHeader.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggles
  DOM.mobileMenuBtn.addEventListener("click", () => DOM.navLinks.classList.add("active"));
  DOM.navCloseBtn.addEventListener("click", () => DOM.navLinks.classList.remove("active"));

  // Category Filter Navigation
  DOM.navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      DOM.navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      DOM.navLinks.classList.remove("active");
      
      const category = item.getAttribute("data-category");
      state.currentCategory = category;
      
      // Auto-update Hero Banner content based on category
      updateHeroContent(category);
      
      renderApp();
      scrollToShop();
    });
  });

  // Type Filters (Tshirts, Polos, Tanks)
  DOM.typeFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    
    DOM.filterPills.forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    
    state.currentType = btn.getAttribute("data-type");
    renderApp();
  });

  // Sorting
  DOM.sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderApp();
  });

  // Search trigger & overlay handling
  DOM.searchTrigger.addEventListener("click", () => {
    DOM.searchOverlay.classList.add("active");
    setTimeout(() => DOM.searchInput.focus(), 100);
  });
  DOM.searchCloseBtn.addEventListener("click", closeSearch);
  DOM.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    if (state.searchQuery.trim().length > 0) {
      DOM.searchClearBtn.classList.add("visible");
    } else {
      DOM.searchClearBtn.classList.remove("visible");
    }
    renderApp();
  });
  DOM.searchClearBtn.addEventListener("click", () => {
    DOM.searchInput.value = "";
    state.searchQuery = "";
    DOM.searchClearBtn.classList.remove("visible");
    DOM.searchInput.focus();
    renderApp();
  });

  // Cart Drawer Toggles
  DOM.cartTrigger.addEventListener("click", openCart);
  DOM.cartCloseBtn.addEventListener("click", closeCart);
  DOM.cartDrawerOverlay.addEventListener("click", closeCart);
  DOM.cartStartShopping.addEventListener("click", () => {
    closeCart();
    scrollToShop();
  });

  // Wishlist Drawer Toggles
  DOM.wishlistTrigger.addEventListener("click", openWishlist);
  DOM.wishlistCloseBtn.addEventListener("click", closeWishlist);
  DOM.wishlistDrawerOverlay.addEventListener("click", closeWishlist);

  // Modal Closures
  DOM.productModalOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.productModalOverlay) closeProductModal();
  });
  DOM.productModalCloseBtn.addEventListener("click", closeProductModal);

  DOM.checkoutModalOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.checkoutModalOverlay) closeCheckoutModal();
  });
  DOM.checkoutModalCloseBtn.addEventListener("click", closeCheckoutModal);

  // Checkout Initiation
  DOM.checkoutBtn.addEventListener("click", openCheckout);

  // Checkout Form Submission (API Connection)
  DOM.checkoutForm.addEventListener("submit", handleCheckoutSubmit);

  // Order Success Close
  DOM.successCloseBtn.addEventListener("click", () => {
    DOM.orderSuccessModalOverlay.classList.remove("active");
  });

  // Clear Filters Button
  DOM.clearAllFiltersBtn.addEventListener("click", clearAllFilters);

  // Footer Category / Type Links
  DOM.categoryLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = link.getAttribute("data-category");
      state.currentCategory = cat;
      
      // Sync navbar state
      DOM.navItems.forEach(n => {
        if (n.getAttribute("data-category") === cat) n.classList.add("active");
        else n.classList.remove("active");
      });
      
      updateHeroContent(cat);
      renderApp();
      scrollToShop();
    });
  });

  DOM.typeLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const type = link.getAttribute("data-type");
      state.currentType = type;
      
      // Sync filter pill state
      DOM.filterPills.forEach(p => {
        if (p.getAttribute("data-type") === type) p.classList.add("active");
        else p.classList.remove("active");
      });
      
      renderApp();
      scrollToShop();
    });
  });

  // Hero Learn More Scroll
  DOM.heroLearnMore.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToShop();
  });

  // Newsletter Sign Up
  DOM.newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = DOM.newsletterForm.querySelector("input").value;
    alert(`Thank you for subscribing! We've sent details to: ${email}`);
    DOM.newsletterForm.reset();
  });
}

// 5. HELPER ACTIONS
function closeSearch() {
  DOM.searchOverlay.classList.remove("active");
  DOM.searchInput.value = "";
  state.searchQuery = "";
  DOM.searchClearBtn.classList.remove("visible");
  renderApp();
}

function openCart() {
  DOM.cartDrawer.classList.add("active");
  DOM.cartDrawerOverlay.classList.add("active");
  renderCart();
}

function closeCart() {
  DOM.cartDrawer.classList.remove("active");
  DOM.cartDrawerOverlay.classList.remove("active");
}

function openWishlist() {
  DOM.wishlistDrawer.classList.add("active");
  DOM.wishlistDrawerOverlay.classList.add("active");
  renderWishlist();
}

function closeWishlist() {
  DOM.wishlistDrawer.classList.remove("active");
  DOM.wishlistDrawerOverlay.classList.remove("active");
}

function closeProductModal() {
  DOM.productModalOverlay.classList.remove("active");
}

function closeCheckoutModal() {
  DOM.checkoutModalOverlay.classList.remove("active");
}

function scrollToShop() {
  DOM.shopSection.scrollIntoView({ behavior: "smooth" });
}

function clearAllFilters() {
  state.currentCategory = "all";
  state.currentType = "all";
  state.searchQuery = "";
  state.sortBy = "featured";
  
  // Sync UI elements
  DOM.navItems.forEach(n => {
    if (n.getAttribute("data-category") === "all") n.classList.add("active");
    else n.classList.remove("active");
  });
  DOM.filterPills.forEach(p => {
    if (p.getAttribute("data-type") === "all") p.classList.add("active");
    else p.classList.remove("active");
  });
  DOM.sortSelect.value = "featured";
  DOM.searchInput.value = "";
  DOM.searchClearBtn.classList.remove("visible");
  
  updateHeroContent("all");
  renderApp();
}

function updateHeroContent(category) {
  const content = {
    all: {
      tag: "NEW SEASON 2026",
      title: "we 3 / ESSENTIALS",
      subtitle: "Designed for comfort. Curated for style. Crafted for everyone. Explore our range of premium T-shirts, Polos, and Tank Tops.",
      image: "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?q=80&w=1600"
    },
    men: {
      tag: "we 3 / MEN",
      title: "MASCULINE MINIMALISM",
      subtitle: "Tailored structures, refined colors, and heavy cotton knits. Premium wardrobe essentials designed for the modern man.",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600"
    },
    women: {
      tag: "we 3 / WOMEN",
      title: "EFFORTLESS ELEGANCE",
      subtitle: "Soft combed cotton textures, relaxed boyfriend silhouettes, and cropped knits. Sophisticated ease for everyday life.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600"
    },
    kids: {
      tag: "we 3 / KIDS",
      title: "PLAYROOM COMFORT",
      subtitle: "100% organic cotton, itch-free seams, and high durable fabrics. Bright details and cozy styles for your little ones.",
      image: "https://images.unsplash.com/photo-1471286174240-e67d29adb53b?q=80&w=1600"
    }
  };
  
  const activeData = content[category] || content.all;
  DOM.heroSection.style.backgroundImage = `url('${activeData.image}')`;
  DOM.heroSection.querySelector(".hero-tag").textContent = activeData.tag;
  DOM.heroSection.querySelector(".hero-title").textContent = activeData.title;
  DOM.heroSection.querySelector(".hero-subtitle").textContent = activeData.subtitle;
}

// 6. CART MANAGEMENT LOGIC
function addToCart(productId, size, color, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  // Check if item with exact same id, size, and color already in cart
  const existingIndex = state.cart.findIndex(
    item => item.id === productId && item.selectedSize === size && item.selectedColor === color
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      type: product.type,
      selectedSize: size,
      selectedColor: color,
      quantity: quantity
    });
  }

  saveCart();
  updateBadges();
  openCart();
  
  // UI Micro-interaction feedback on the button if called from elsewhere
  showToast("Added to Cart!");
}

function updateCartQuantity(index, delta) {
  state.cart[index].quantity += delta;
  
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  
  saveCart();
  updateBadges();
  renderCart();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  saveCart();
  updateBadges();
  renderCart();
}

function saveCart() {
  localStorage.setItem("we3_cart", JSON.stringify(state.cart));
}

// 7. WISHLIST MANAGEMENT LOGIC
function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showToast("Added to wishlist!");
  }
  
  saveWishlist();
  updateBadges();
  renderApp(); // Rerender cards to reflect favorite heart changes
}

function saveWishlist() {
  localStorage.setItem("we3_wishlist", JSON.stringify(state.wishlist));
}

function updateBadges() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  DOM.cartBadge.textContent = totalCartItems;
  DOM.cartBadge.style.display = totalCartItems > 0 ? "flex" : "none";
  
  const totalWishlistItems = state.wishlist.length;
  DOM.wishlistBadge.textContent = totalWishlistItems;
  DOM.wishlistBadge.style.display = totalWishlistItems > 0 ? "flex" : "none";
}

// Toast Notification
function showToast(message) {
  let toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
  
  // Style toast dynamically
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "2rem",
    right: "2rem",
    backgroundColor: "#121212",
    color: "#fff",
    padding: "1rem 2rem",
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "0.85rem",
    fontWeight: "600",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    zIndex: "9999",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    opacity: "0",
    transform: "translateY(20px)",
    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
  });
  
  document.body.appendChild(toast);
  
  // Animation entry
  setTimeout(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  }, 10);
  
  // Removal
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// 8. DATA RENDERING FUNCTIONALITIES

// Render Products Grid
function renderProducts() {
  DOM.productsGrid.innerHTML = "";
  
  // Apply Filter Logic
  let filtered = products.filter(p => {
    const categoryMatch = state.currentCategory === "all" || p.category === state.currentCategory;
    const typeMatch = state.currentType === "all" || p.type === state.currentType;
    const searchMatch = state.searchQuery === "" || 
                        p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                        p.description.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                        p.type.toLowerCase().includes(state.searchQuery.toLowerCase());
    return categoryMatch && typeMatch && searchMatch;
  });
  
  // Sort Logic
  if (state.sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  DOM.productCount.textContent = `Showing ${filtered.length} of ${products.length} products`;
  
  // Update Filter Summary Bar visibility and content
  updateFilterSummaryUI();

  if (filtered.length === 0) {
    DOM.productsGrid.innerHTML = `
      <div class="shop-empty-state" style="grid-column: 1 / -1; text-align: center; padding: 5rem 2rem;">
        <i class="fa-solid fa-shirt" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1.5rem;"></i>
        <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 0.5rem;">No products found</h3>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Try adjusting your filters or search keywords.</p>
        <button class="btn btn-primary" onclick="clearAllFilters()">Clear Filters</button>
      </div>
    `;
    return;
  }
  
  // Render cards
  filtered.forEach(p => {
    const isFav = state.wishlist.includes(p.id);
    const card = document.createElement("article");
    card.className = "product-card";
    
    // Check if on sale
    const discount = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
    const badgeHTML = p.badge ? `<span class="product-card-badge">${p.badge}</span>` : 
                     (discount > 0 ? `<span class="product-card-badge sale">-${discount}%</span>` : '');

    card.innerHTML = `
      <div class="product-card-img-wrapper">
        ${badgeHTML}
        <button class="wishlist-card-btn ${isFav ? 'favorited' : ''}" data-id="${p.id}" aria-label="Add to Wishlist">
          <i class="fa-regular fa-heart"></i>
        </button>
        <img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-card-actions">
          <button class="btn btn-primary btn-block btn-quick-view" data-id="${p.id}">
            Quick View <i class="fa-solid fa-eye" style="margin-left: 0.5rem;"></i>
          </button>
        </div>
      </div>
      <div class="product-card-body">
        <span class="product-card-category">${p.category} / ${p.type}</span>
        <h3 class="product-card-title">${p.name}</h3>
        <div class="product-card-price-row">
          <span class="product-card-price">₹${p.price.toLocaleString("en-IN")}</span>
          ${p.originalPrice ? `<span class="product-card-price-old">₹${p.originalPrice.toLocaleString("en-IN")}</span>` : ''}
        </div>
        <div class="product-card-sizes">
          ${p.sizes.map(s => `<span class="size-tag">${s}</span>`).join("")}
        </div>
      </div>
    `;
    
    // Event listener for Card Clicks (excluding button actions)
    card.querySelector(".product-card-img-wrapper").addEventListener("click", (e) => {
      if (!e.target.closest(".wishlist-card-btn") && !e.target.closest(".btn-quick-view")) {
        openProductModal(p.id);
      }
    });
    
    card.querySelector(".btn-quick-view").addEventListener("click", () => openProductModal(p.id));
    
    card.querySelector(".wishlist-card-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(p.id);
    });
    
    DOM.productsGrid.appendChild(card);
  });
}

function updateFilterSummaryUI() {
  DOM.activePillsList.innerHTML = "";
  const hasActiveFilters = state.currentCategory !== "all" || state.currentType !== "all" || state.searchQuery !== "";
  
  if (!hasActiveFilters) {
    DOM.activeFiltersSummary.style.display = "none";
    return;
  }
  
  DOM.activeFiltersSummary.style.display = "flex";
  
  if (state.currentCategory !== "all") {
    createFilterPill("Category: " + state.currentCategory, () => {
      state.currentCategory = "all";
      DOM.navItems.forEach(n => {
        if (n.getAttribute("data-category") === "all") n.classList.add("active");
        else n.classList.remove("active");
      });
      updateHeroContent("all");
      renderApp();
    });
  }
  
  if (state.currentType !== "all") {
    createFilterPill("Type: " + state.currentType, () => {
      state.currentType = "all";
      DOM.filterPills.forEach(p => {
        if (p.getAttribute("data-type") === "all") p.classList.add("active");
        else p.classList.remove("active");
      });
      renderApp();
    });
  }
  
  if (state.searchQuery !== "") {
    createFilterPill(`Search: "${state.searchQuery}"`, () => {
      state.searchQuery = "";
      DOM.searchInput.value = "";
      DOM.searchClearBtn.classList.remove("visible");
      renderApp();
    });
  }
}

function createFilterPill(text, onRemove) {
  const pill = document.createElement("div");
  pill.className = "active-pill";
  pill.innerHTML = `
    <span>${text}</span>
    <button aria-label="Remove filter"><i class="fa-solid fa-xmark"></i></button>
  `;
  pill.querySelector("button").addEventListener("click", onRemove);
  DOM.activePillsList.appendChild(pill);
}

// Render Cart Drawer Contents
function renderCart() {
  DOM.cartItemsList.innerHTML = "";
  
  if (state.cart.length === 0) {
    DOM.cartEmptyState.style.display = "flex";
    DOM.cartFooter.style.display = "none";
    DOM.shippingProgressContainer.style.display = "none";
    DOM.cartCountHeader.textContent = "0";
    return;
  }
  
  DOM.cartEmptyState.style.display = "none";
  DOM.cartFooter.style.display = "block";
  DOM.shippingProgressContainer.style.display = "block";
  
  const totalQuantity = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  DOM.cartCountHeader.textContent = totalQuantity;
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  DOM.cartSubtotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  
  // Shipping thresholds
  const shippingThreshold = 999;
  if (subtotal >= shippingThreshold) {
    DOM.shippingProgressText.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--success-color)"></i> Congratulations! You unlocked <strong>FREE Shipping</strong>!`;
    DOM.shippingProgressBarFill.style.width = "100%";
    DOM.cartShipping.textContent = "FREE";
    DOM.cartTotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  } else {
    const diff = shippingThreshold - subtotal;
    DOM.shippingProgressText.innerHTML = `Add <strong>₹${diff.toLocaleString("en-IN")}</strong> more for <strong>FREE Shipping</strong>!`;
    const percent = Math.min((subtotal / shippingThreshold) * 100, 100);
    DOM.shippingProgressBarFill.style.width = `${percent}%`;
    DOM.cartShipping.textContent = "₹99.00";
    DOM.cartTotal.textContent = `₹${(subtotal + 99).toLocaleString("en-IN")}`;
  }
  
  state.cart.forEach((item, index) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
      <div class="cart-item-img-wrapper">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.name}</h4>
        <p class="cart-item-meta">Size: ${item.selectedSize} / Color: ${item.selectedColor}</p>
        <div class="cart-item-qty-row">
          <div class="qty-selector">
            <button class="qty-btn dec-qty-btn" data-index="${index}"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-qty-btn" data-index="${index}"><i class="fa-solid fa-plus"></i></button>
          </div>
          <span class="cart-item-price">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
        </div>
      </div>
      <button class="cart-item-remove-btn" data-index="${index}" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
    `;
    
    cartItem.querySelector(".dec-qty-btn").addEventListener("click", () => updateCartQuantity(index, -1));
    cartItem.querySelector(".inc-qty-btn").addEventListener("click", () => updateCartQuantity(index, 1));
    cartItem.querySelector(".cart-item-remove-btn").addEventListener("click", () => removeFromCart(index));
    
    DOM.cartItemsList.appendChild(cartItem);
  });
}

// Render Wishlist Drawer Contents
function renderWishlist() {
  DOM.wishlistItemsList.innerHTML = "";
  
  const favoritedProducts = products.filter(p => state.wishlist.includes(p.id));
  DOM.wishlistCountHeader.textContent = favoritedProducts.length;
  
  if (favoritedProducts.length === 0) {
    DOM.wishlistEmptyState.style.display = "flex";
    return;
  }
  
  DOM.wishlistEmptyState.style.display = "none";
  
  favoritedProducts.forEach(p => {
    const wItem = document.createElement("div");
    wItem.className = "wishlist-item";
    wItem.innerHTML = `
      <div class="wishlist-item-img-wrapper">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="wishlist-item-info">
        <h4 class="wishlist-item-title">${p.name}</h4>
        <p class="wishlist-item-meta">${p.category} / ${p.type}</p>
        <div class="wishlist-item-action-row">
          <span class="wishlist-item-price">₹${p.price.toLocaleString("en-IN")}</span>
          <button class="btn btn-primary btn-quick-view-wish" data-id="${p.id}" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;">
            View Item
          </button>
        </div>
      </div>
      <button class="wishlist-item-remove-btn" data-id="${p.id}" aria-label="Remove favorited"><i class="fa-solid fa-trash-can"></i></button>
    `;
    
    wItem.querySelector(".btn-quick-view-wish").addEventListener("click", () => {
      closeWishlist();
      openProductModal(p.id);
    });
    
    wItem.querySelector(".wishlist-item-remove-btn").addEventListener("click", () => {
      toggleWishlist(p.id);
      renderWishlist();
    });
    
    DOM.wishlistItemsList.appendChild(wItem);
  });
}

// Render Product Detail Modal
function openProductModal(productId) {
  const p = products.find(p => p.id === productId);
  if (!p) return;

  // Rating stars generator
  const fullStars = Math.floor(p.rating);
  const halfStar = p.rating % 1 !== 0;
  let starsHTML = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) starsHTML += '<i class="fa-solid fa-star"></i>';
    else if (i === fullStars + 1 && halfStar) starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
    else starsHTML += '<i class="fa-regular fa-star"></i>';
  }

  DOM.productModalContent.innerHTML = `
    <div class="product-modal-image-side">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="product-modal-details-side">
      <span class="modal-product-tag">${p.category} / ${p.type}</span>
      <h2 class="modal-product-title">${p.name}</h2>
      
      <div class="modal-product-rating">
        ${starsHTML}
        <span class="rating-text">(${p.reviewsCount} verified reviews)</span>
      </div>

      <div class="modal-product-price">
        ₹${p.price.toLocaleString("en-IN")}
        ${p.originalPrice ? `<span class="product-card-price-old" style="margin-left: 1rem; font-size: 1.1rem;">₹${p.originalPrice.toLocaleString("en-IN")}</span>` : ''}
      </div>

      <p class="modal-product-description">${p.description}</p>

      <form id="modalProductForm">
        <!-- Size Selector -->
        <div class="selector-section">
          <span class="selector-label">Select Size</span>
          <div class="size-selector-pills">
            ${p.sizes.map((s, idx) => `
              <input type="radio" name="modalSize" id="mSize_${s}" value="${s}" ${idx === 0 ? 'checked' : ''} class="size-pill-input">
              <label for="mSize_${s}" class="size-pill-label">${s}</label>
            `).join("")}
          </div>
        </div>

        <!-- Color Selector -->
        <div class="selector-section">
          <span class="selector-label">Select Color: <strong id="modalColorValue">${p.colors[0].name}</strong></span>
          <div class="color-selector-circles">
            ${p.colors.map((c, idx) => `
              <input type="radio" name="modalColor" id="mColor_${c.name}" value="${c.name}" ${idx === 0 ? 'checked' : ''} class="color-circle-input" data-hex="${c.hex}">
              <label for="mColor_${c.name}" class="color-circle-label" style="background-color: ${c.hex};" title="${c.name}"></label>
            `).join("")}
          </div>
        </div>

        <!-- Quantity & Add to Cart -->
        <div class="modal-actions-row">
          <div class="qty-selector">
            <button type="button" class="qty-btn" id="mDecQty"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val" id="mQtyVal">1</span>
            <button type="button" class="qty-btn" id="mIncQty"><i class="fa-solid fa-plus"></i></button>
          </div>
          <button type="submit" class="btn btn-primary">
            Add to Bag <i class="fa-solid fa-bag-shopping" style="margin-left: 0.5rem;"></i>
          </button>
        </div>
      </form>
    </div>
  `;

  // Attach dynamic event listeners for product form elements
  const modalForm = document.getElementById("modalProductForm");
  const colorRadios = modalForm.querySelectorAll('input[name="modalColor"]');
  const colorValLabel = document.getElementById("modalColorValue");
  
  colorRadios.forEach(radio => {
    radio.addEventListener("change", (e) => {
      colorValLabel.textContent = e.target.value;
    });
  });

  // Quantity controls
  const decBtn = document.getElementById("mDecQty");
  const incBtn = document.getElementById("mIncQty");
  const qtyLabel = document.getElementById("mQtyVal");
  let modalQty = 1;

  decBtn.addEventListener("click", () => {
    if (modalQty > 1) {
      modalQty--;
      qtyLabel.textContent = modalQty;
    }
  });

  incBtn.addEventListener("click", () => {
    modalQty++;
    qtyLabel.textContent = modalQty;
  });

  // Add to cart submit
  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedSize = modalForm.querySelector('input[name="modalSize"]:checked').value;
    const selectedColor = modalForm.querySelector('input[name="modalColor"]:checked').value;
    
    addToCart(p.id, selectedSize, selectedColor, modalQty);
    closeProductModal();
  });

  // Display the modal
  DOM.productModalOverlay.classList.add("active");
}

// 9. CHECKOUT SCREEN AND ORDER SUBMISSION

// Setup Checkout Details
function openCheckout() {
  closeCart();
  
  DOM.checkoutItemsList.innerHTML = "";
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingPrice = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shippingPrice;
  
  DOM.checkoutSubtotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  DOM.checkoutShipping.textContent = shippingPrice === 0 ? "FREE" : `₹${shippingPrice.toLocaleString("en-IN")}`;
  DOM.checkoutTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  DOM.checkoutOrderTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  
  state.cart.forEach(item => {
    const checkItem = document.createElement("div");
    checkItem.className = "checkout-item";
    checkItem.innerHTML = `
      <div class="checkout-item-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="checkout-item-details">
        <h4 class="checkout-item-title">${item.name}</h4>
        <p class="checkout-item-meta">Size: ${item.selectedSize} / Qty: ${item.quantity}</p>
      </div>
      <span class="checkout-item-price">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
    `;
    DOM.checkoutItemsList.appendChild(checkItem);
  });
  
  DOM.checkoutModalOverlay.classList.add("active");
}

// Handle Order Submission
function handleCheckoutSubmit(e) {
  e.preventDefault();
  
  const submitBtn = DOM.submitOrderBtn;
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".spinner");
  
  // Disable button and display spinner
  submitBtn.disabled = true;
  btnText.style.display = "none";
  spinner.style.display = "inline-flex";
  
  const payload = {
    items: state.cart,
    shippingDetails: {
      email: document.getElementById("checkoutEmail").value,
      firstName: document.getElementById("checkoutFirstName").value,
      lastName: document.getElementById("checkoutLastName").value,
      address: document.getElementById("checkoutAddress").value,
      city: document.getElementById("checkoutCity").value,
      zip: document.getElementById("checkoutZip").value
    }
  };

  // Perform Server API request
  fetch("/api/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  })
  .then(res => {
    if (!res.ok) throw new Error("API Network error");
    return res.json();
  })
  .then(data => {
    if (data.success) {
      handleOrderSuccess(data.orderId, payload.shippingDetails.email);
    } else {
      alert("Order placement failed: " + data.message);
    }
  })
  .catch(err => {
    console.warn("Express server offline, simulating local order creation...", err);
    // Fallback order handling to make front-end function standalone in case the node server script isn't running
    setTimeout(() => {
      const mockOrderId = "WE3-" + Math.floor(100000 + Math.random() * 900000);
      handleOrderSuccess(mockOrderId, payload.shippingDetails.email);
    }, 1500);
  })
  .finally(() => {
    // Re-enable submit button
    submitBtn.disabled = false;
    btnText.style.display = "inline-flex";
    spinner.style.display = "none";
  });
}

function handleOrderSuccess(orderId, email) {
  // Clear cart state
  state.cart = [];
  saveCart();
  updateBadges();
  
  // Close Checkout Modal
  closeCheckoutModal();
  
  // Setup success popup content
  DOM.successOrderId.textContent = orderId;
  DOM.successEmail.textContent = email;
  
  // Open success popup
  DOM.orderSuccessModalOverlay.classList.add("active");
  
  // Reset Form
  DOM.checkoutForm.reset();
}

// 10. APP ENTRY POINT
function renderApp() {
  renderProducts();
}

// Initialize on Load
document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  updateBadges();
  renderApp();
});
