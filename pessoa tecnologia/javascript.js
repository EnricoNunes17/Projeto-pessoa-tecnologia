const WHATSAPP_NUMBER = "5511999999999";

const products = [
    // SHAMPOOS
    { 
        id: "v-floc", 
        name: "V-floc 500ml", 
        category: "Shampoo", 
        description: "Lava autos de alta performance e pH neutro. Oferece alta lubrificação para uma lavagem segura e sem riscos.",
        price: 49.90, 
        oldPrice: 59.90, 
        image: "./img/v-floc.jpg" 
    },
    { 
        id: "power-wash", 
        name: "Power Wash 500ml", 
        category: "Shampoo", 
        description: "Shampoo desengraxante com alto poder de limpeza, ideal para sujeiras pesadas e preparação da pintura.",
        price: 45.90, 
        oldPrice: 55.00, 
        image: "./img/pw-wash.jpg" 
    },
    { 
        id: "snow-many", 
        name: "Snow Many 500ml", 
        category: "Shampoo", 
        description: "Gera uma espuma super espessa (Snow Foam) que encapsula a sujeira, facilitando a pré-lavagem.",
        price: 54.90, 
        oldPrice: 65.00, 
        image: "./img/snow-many(1).png" 
    },

    // CERAS
    { 
        id: "sio2-pro", 
        name: "Sio2-Pro", 
        category: "Cera", 
        description: "Selante cerâmico em spray que prolonga a vida útil de vitrificadores e garante brilho e hidrorepelência extremos.",
        price: 89.90, 
        oldPrice: 110.00, 
        image: "./img/sio2-pro.jpg" 
    },
    { 
        id: "tok-final", 
        name: "Tok Final", 
        category: "Cera", 
        description: "Cera líquida com carnaúba pura para manutenção rápida. Deixa um toque aveludado e brilho imediato.",
        price: 39.90, 
        oldPrice: 45.00, 
        image: "./img/carnauba-tok.jpg" 
    },
    { 
        id: "ultra-pro", 
        name: "Ultra Pro", 
        category: "Cera", 
        description: "Cera sintética premium de alta durabilidade para máxima proteção contra intempéries e raios UV.",
        price: 129.90, 
        oldPrice: 150.00, 
        image: "./img/Ultra-pro.jpg" 
    },

    // SELANTES
    { 
        id: "good-shine", 
        name: "Good Shine 500ml", 
        category: "Selante", 
        description: "Renovador e selante para plásticos e borrachas. Devolve o aspecto de novo com proteção duradoura.",
        price: 69.90, 
        oldPrice: 85.00, 
        image: "./img/good-shine.jpg" 
    },
    { 
        id: "shiny", 
        name: "Shiny 500ml", 
        category: "Selante", 
        description: "Renovador de pneus de alta performance. Proporciona brilho molhado, não gruda poeira e dura semanas.",
        price: 59.90, 
        oldPrice: 70.00, 
        image: "./img/shiny(1).jpg" 
    },
    { 
        id: "power-tire", 
        name: "Power Tire 1,5L", 
        category: "Selante", 
        description: "Gel hidratante para pneus em tamanho profissional. Alto rendimento com acabamento acetinado ou brilhante.",
        price: 115.90, 
        oldPrice: 130.00, 
        image: "./img/pw-tire.jpg" 
    },

    // VITRIFICADORES
    { 
        id: "dimension-9h", 
        name: "Dimension 9H+", 
        category: "Vitrificador", 
        description: "Coating de altíssima dureza (9H+). Cria um escudo invisível contra riscos finos e produtos químicos.",
        price: 299.90, 
        oldPrice: 350.00, 
        image: "./img/dimenson9h.jpg" 
    },
    { 
        id: "maxpro-9h3y", 
        name: "Maxpro 9h3y", 
        category: "Vitrificador", 
        description: "Proteção cerâmica avançada com durabilidade de até 3 anos. Efeito super hidrofóbico e brilho espelhado.",
        price: 349.90, 
        oldPrice: 400.00, 
        image: "./img/max-pro.jpg" 
    },
    { 
        id: "v-paint-pro", 
        name: "V-Paint Pro", 
        category: "Vitrificador", 
        description: "Formulado com nanopartículas de silício, sela os poros do verniz garantindo repelência total a água e sujeira.",
        price: 289.90, 
        oldPrice: 320.00, 
        image: "./img/v-paint.jpg" 
    },

    // MASSAS E POLIDORES
    { 
        id: "risco-zero", 
        name: "Massa Risco Zero", 
        category: "Massa", 
        description: "Massa de polir de alta tecnologia. Remove rapidamente arranhões e marcas de lixa sem empastar na boina.",
        price: 45.90, 
        oldPrice: 55.00, 
        image: "./img/riscozero.jpg" 
    },
    { 
        id: "super-polidor", 
        name: "Super Polidor", 
        category: "Massa", 
        description: "Composto polidor de corte rápido, ideal para vernizes duros e restauração profunda da pintura desgastada.",
        price: 54.90, 
        oldPrice: 65.00, 
        image: "./img/superpolidor.jpg" 
    }
];

const state = {
    cart: JSON.parse(localStorage.getItem("brilhoEmFocoCart") || "{}")
};

const productGrid = document.querySelector("[data-products]");
const cartDrawer = document.querySelector(".cart-drawer");
const cartItems = document.querySelector("[data-cart-items]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartSummary = document.querySelector("[data-cart-summary]");
const toast = document.querySelector("[data-toast]");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const formatCurrency = (value) => value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function saveCart() {
    localStorage.setItem("brilhoEmFocoCart", JSON.stringify(state.cart));
}

function getCartEntries() {
    return Object.entries(state.cart)
        .map(([id, quantity]) => {
            const product = products.find((item) => item.id === id);
            return product ? { ...product, quantity } : null;
        })
        .filter(Boolean);
}

function renderProducts(categoryFilter = "Todos") {
    // 1. Filtra a lista de acordo com a categoria escolhida
    const filteredProducts = categoryFilter === "Todos" 
        ? products 
        : products.filter(product => product.category === categoryFilter);

    // 2. Desenha no HTML apenas os produtos filtrados
    productGrid.innerHTML = filteredProducts.map((product) => `
        <article class="product-card reveal">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="rating" aria-label="Avaliação cinco estrelas">★★★★★</div>
                <span class="category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="price-row">
                    <div>
                        <span class="price-old">${formatCurrency(product.oldPrice)}</span>
                        <span class="price-current">${formatCurrency(product.price)}</span>
                    </div>
                    <button class="add-cart" type="button" data-add-cart="${product.id}" aria-label="Adicionar ${product.name} ao carrinho">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 6h15l-1.6 8.1a2 2 0 0 1-2 1.6H9.1a2 2 0 0 1-2-1.7L5.4 3.8H2"></path>
                            <circle cx="9.5" cy="20" r="1.4"></circle>
                            <circle cx="17.5" cy="20" r="1.4"></circle>
                        </svg>
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    // 3. Garante que a animação de surgimento funcione para os novos itens filtrados
    setupRevealAnimation();
}
function renderCart() {
    const entries = getCartEntries();
    const quantity = entries.reduce((total, item) => total + item.quantity, 0);
    const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = quantity;
    cartTotal.textContent = formatCurrency(total);
    cartEmpty.classList.toggle("is-visible", entries.length === 0);
    cartSummary.classList.toggle("is-hidden", entries.length === 0);

    cartItems.innerHTML = entries.map((item) => `
        <article class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h3>${item.name}</h3>
                <p>${formatCurrency(item.price)}</p>
                <div class="quantity-row">
                    <div class="quantity-controls" aria-label="Quantidade de ${item.name}">
                        <button type="button" data-decrease="${item.id}" aria-label="Diminuir quantidade">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-increase="${item.id}" aria-label="Aumentar quantidade">+</button>
                    </div>
                    <button class="remove-item" type="button" data-remove="${item.id}">Remover</button>
                </div>
            </div>
        </article>
    `).join("");
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 2400);
}

function openCart() {
    document.body.classList.add("cart-open");
    cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
    document.body.classList.remove("cart-open");
    cartDrawer.setAttribute("aria-hidden", "true");
}

function closeMenu() {
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
}

function addToCart(productId) {
    state.cart[productId] = (state.cart[productId] || 0) + 1;
    saveCart();
    renderCart();
    const product = products.find((item) => item.id === productId);
    showToast(`${product.name} foi adicionado ao carrinho.`);
    openCart();
}

function updateQuantity(productId, nextQuantity) {
    if (nextQuantity <= 0) {
        delete state.cart[productId];
    } else {
        state.cart[productId] = nextQuantity;
    }

    saveCart();
    renderCart();
}

function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function checkout() {
    const entries = getCartEntries();

    if (entries.length === 0) {
        showToast("Escolha pelo menos um produto antes de finalizar.");
        return;
    }

    const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const productLines = entries.map((item) => `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})`);
    const message = [
        "Olá! Gostaria de finalizar meu pedido na Brilho em Foco:",
        "",
        ...productLines,
        "",
        `Total: ${formatCurrency(total)}`
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener");
}

function setupImageFallbacks() {
    document.addEventListener("error", (event) => {
        const image = event.target;

        if (image.tagName !== "IMG") {
            return;
        }

        image.removeAttribute("src");
        image.alt = `${image.alt} - imagem indisponível`;
        image.style.display = "none";
    }, true);
}

function setupRevealAnimation() {
    const revealItems = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
}

function setupEvents() {
    menuToggle.addEventListener("click", () => {
        const isOpen = document.body.classList.toggle("menu-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.addEventListener("click", (event) => {
        if (event.target.matches("a")) {
            closeMenu();
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => {
            if (link.hasAttribute("data-close-cart")) {
                closeCart();
            }
        });
    });

    document.querySelector(".cart-trigger").addEventListener("click", openCart);
    document.querySelectorAll("[data-close-cart]").forEach((button) => {
        button.addEventListener("click", closeCart);
    });

    cartDrawer.addEventListener("click", (event) => {
        if (event.target === cartDrawer) {
            closeCart();
        }
    });

    productGrid.addEventListener("click", (event) => {
        const addButton = event.target.closest("[data-add-cart]");

        if (addButton) {
            addToCart(addButton.dataset.addCart);
        }
    });

    cartItems.addEventListener("click", (event) => {
        const increaseButton = event.target.closest("[data-increase]");
        const decreaseButton = event.target.closest("[data-decrease]");
        const removeButton = event.target.closest("[data-remove]");

        if (increaseButton) {
            const id = increaseButton.dataset.increase;
            updateQuantity(id, (state.cart[id] || 0) + 1);
        }

        if (decreaseButton) {
            const id = decreaseButton.dataset.decrease;
            updateQuantity(id, (state.cart[id] || 0) - 1);
        }

        if (removeButton) {
            updateQuantity(removeButton.dataset.remove, 0);
        }
    });

    document.querySelector("[data-clear-cart]").addEventListener("click", () => {
        state.cart = {};
        saveCart();
        renderCart();
        showToast("Carrinho limpo.");
    });

    document.querySelector("[data-checkout]").addEventListener("click", checkout);

    document.querySelector("[data-whatsapp]").addEventListener("click", (event) => {
        event.preventDefault();
        const message = "Olá! Gostaria de falar com um especialista da Brilho em Foco.";
        window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeCart();
            closeMenu();
        }
    });
} // <--- AQUI TERMINA A SETUP EVENTS

// AQUI COMEÇA A SETUP FILTERS, DO LADO DE FORA!
function setupFilters() {
    const filterButtons = document.querySelectorAll(".filters-container .btn");
    
    if (!filterButtons.length) return;

    filterButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            filterButtons.forEach(btn => {
                btn.classList.remove("btn-primary");
                btn.classList.add("btn-outline");
            });
            
            const clickedButton = event.target;
            clickedButton.classList.remove("btn-outline");
            clickedButton.classList.add("btn-primary");

            let category = clickedButton.textContent.trim();
            
            if (category === "Shampoos") category = "Shampoo";
            if (category === "Ceras") category = "Cera";
            if (category === "Selantes") category = "Selante";
            if (category === "Vitrificadores") category = "Vitrificador";
            if (category === "Massas") category = "Massa"; 

            renderProducts(category);
        });
    });
}



    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => {
            if (link.hasAttribute("data-close-cart")) {
                closeCart();
            }
        });
    });

    document.querySelector(".cart-trigger").addEventListener("click", openCart);
    document.querySelectorAll("[data-close-cart]").forEach((button) => {
        button.addEventListener("click", closeCart);
    });

    cartDrawer.addEventListener("click", (event) => {
        if (event.target === cartDrawer) {
            closeCart();
        }
    });

    productGrid.addEventListener("click", (event) => {
        const addButton = event.target.closest("[data-add-cart]");

        if (addButton) {
            addToCart(addButton.dataset.addCart);
        }
    });

    cartItems.addEventListener("click", (event) => {
        const increaseButton = event.target.closest("[data-increase]");
        const decreaseButton = event.target.closest("[data-decrease]");
        const removeButton = event.target.closest("[data-remove]");

        if (increaseButton) {
            const id = increaseButton.dataset.increase;
            updateQuantity(id, (state.cart[id] || 0) + 1);
        }

        if (decreaseButton) {
            const id = decreaseButton.dataset.decrease;
            updateQuantity(id, (state.cart[id] || 0) - 1);
        }

        if (removeButton) {
            updateQuantity(removeButton.dataset.remove, 0);
        }
    });

    document.querySelector("[data-clear-cart]").addEventListener("click", () => {
        state.cart = {};
        saveCart();
        renderCart();
        showToast("Carrinho limpo.");
    });

    document.querySelector("[data-checkout]").addEventListener("click", checkout);

    document.querySelector("[data-whatsapp]").addEventListener("click", (event) => {
        event.preventDefault();
        const message = "Olá! Gostaria de falar com um especialista da Brilho em Foco.";
        window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeCart();
            closeMenu();
        }
    });


renderProducts();
renderCart();
setupEvents();
setupImageFallbacks();
setupRevealAnimation();
setupFilters();