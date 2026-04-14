const DATA_FILE = "products.json";
const CREATOR_WHATSAPP_NUMBER = "50557150793";
const CREATOR_MESSAGE = "Hola, vi este catalogo y quiero uno para mi negocio.";

const homeView = document.getElementById("home-view");
const detailView = document.getElementById("detail-view");
const productGrid = document.getElementById("product-grid");
const backBtn = document.getElementById("back-btn");
const creatorContactLink = document.getElementById("creator-contact-link");

const detailSeries = document.getElementById("detail-series");
const detailName = document.getElementById("detail-name");
const detailPrice = document.getElementById("detail-price");
const detailDescription = document.getElementById("detail-description");
const detailOrder = document.getElementById("detail-order");
const carouselStage = document.getElementById("carousel-stage");
const carouselDots = document.getElementById("carousel-dots");
const imageLightbox = document.getElementById("image-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

let whatsappNumber = "";
let products = [];
let currentProductId = null;
let carouselIndex = 0;
let carouselTimer = null;

const formatPrice = (value) =>
    new Intl.NumberFormat("es-NI", { style: "currency", currency: "NIO", maximumFractionDigits: 2 }).format(value);

const buildWhatsAppLink = (productName) => {
    const message = encodeURIComponent(`Hola, quiero pedir el producto: ${productName}. Lo vi en el catalogo digital.`);
    const cleanNumber = whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${cleanNumber}?text=${message}`;
};

function setupCreatorContactLink() {
    if (!creatorContactLink) return;
    const encodedMessage = encodeURIComponent(CREATOR_MESSAGE);
    creatorContactLink.href = `https://wa.me/${CREATOR_WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

function renderProducts() {
    productGrid.innerHTML = products
        .map(
            (product) => `
                <article class="card" data-id="${product.id}" role="button" tabindex="0" aria-label="Ver detalle de ${product.name}">
                    <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                    <div class="card-body">
                        <h3 class="card-title">${product.name}</h3>
                        <p class="card-price">${formatPrice(product.price)}</p>
                        <div class="actions">
                            <button class="btn btn-secondary view-btn" data-id="${product.id}" type="button">Ver detalle</button>
                            <a class="btn btn-primary" href="${buildWhatsAppLink(product.name)}" target="_blank" rel="noopener">Pedir</a>
                        </div>
                    </div>
                </article>
            `
        )
        .join("");

    document.querySelectorAll(".card").forEach((card) => {
        card.addEventListener("click", (event) => {
            if (event.target.closest("a")) return;
            const id = Number(card.dataset.id);
            openDetail(id);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            const id = Number(card.dataset.id);
            openDetail(id);
        });
    });

    document.querySelectorAll(".view-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const id = Number(button.dataset.id);
            openDetail(id);
        });
    });
}

function clearCarouselTimer() {
    if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null;
    }
}

function renderCarousel(product) {
    carouselStage.innerHTML = product.images
        .map((image, index) => `<img src="${image}" alt="${product.name} vista ${index + 1}" class="${index === 0 ? "active" : ""}">`)
        .join("");

    carouselDots.innerHTML = product.images
        .map(
            (_, index) =>
                `<button class="dot ${index === 0 ? "active" : ""}" data-index="${index}" type="button" aria-label="Imagen ${index + 1}"></button>`
        )
        .join("");

    carouselIndex = 0;

    carouselDots.querySelectorAll(".dot").forEach((dot) => {
        dot.addEventListener("click", () => {
            carouselIndex = Number(dot.dataset.index);
            updateCarousel();
            restartCarousel();
        });
    });

    restartCarousel();
}

function updateCarousel() {
    const images = carouselStage.querySelectorAll("img");
    const dots = carouselDots.querySelectorAll(".dot");

    images.forEach((img, index) => img.classList.toggle("active", index === carouselIndex));
    dots.forEach((dot, index) => dot.classList.toggle("active", index === carouselIndex));
}

function restartCarousel() {
    clearCarouselTimer();
    const activeProduct = products.find((product) => product.id === currentProductId);
    if (!activeProduct || activeProduct.images.length < 2) return;

    carouselTimer = setInterval(() => {
        carouselIndex = (carouselIndex + 1) % activeProduct.images.length;
        updateCarousel();
    }, 2800);
}

function openLightbox(src, alt) {
    if (!imageLightbox || !lightboxImage) return;
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    imageLightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    if (!imageLightbox || !lightboxImage) return;
    imageLightbox.classList.add("hidden");
    lightboxImage.src = "";
    lightboxImage.alt = "";
    document.body.style.overflow = "";
}

function openDetail(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    currentProductId = product.id;
    detailSeries.textContent = product.series;
    detailName.textContent = product.name;
    detailPrice.textContent = formatPrice(product.price);
    detailDescription.textContent = product.description;
    detailOrder.href = buildWhatsAppLink(product.name);
    renderCarousel(product);

    homeView.classList.add("hidden");
    detailView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showLoadError() {
    productGrid.innerHTML = "<p class=\"intro\">No fue posible cargar el catalogo. Revisa el archivo products.json.</p>";
}

async function loadCatalogData() {
    try {
        const response = await fetch(DATA_FILE, { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        whatsappNumber = data.whatsappNumber || "";
        products = Array.isArray(data.products) ? data.products : [];

        if (!whatsappNumber || !products.length) {
            throw new Error("Datos incompletos");
        }

        renderProducts();
    } catch (error) {
        console.error("Error cargando products.json:", error);
        showLoadError();
    }
}

backBtn.addEventListener("click", () => {
    clearCarouselTimer();
    detailView.classList.add("hidden");
    homeView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        clearCarouselTimer();
    } else if (!detailView.classList.contains("hidden")) {
        restartCarousel();
    }
});

carouselStage.addEventListener("click", (event) => {
    const image = event.target.closest("img");
    if (!image) return;
    openLightbox(image.src, image.alt || detailName.textContent || "Imagen del producto");
});

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (imageLightbox) {
    imageLightbox.addEventListener("click", (event) => {
        if (event.target === imageLightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && imageLightbox && !imageLightbox.classList.contains("hidden")) {
        closeLightbox();
    }
});

loadCatalogData();
setupCreatorContactLink();
