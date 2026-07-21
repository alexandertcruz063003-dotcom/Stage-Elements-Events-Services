/*=====================================
    STAGE ELEMENTS
    MAIN JAVASCRIPT
=====================================*/

// Sticky Navbar
const navbar = document.querySelector(".navbar");
const navLinks = Array.from(document.querySelectorAll(".navbar nav a[href^='#']"));
const navSections = [
    { hash: "#top", element: document.querySelector(".hero") },
    { hash: "#about", element: document.querySelector("#about") },
    { hash: "#services", element: document.querySelector("#services") },
    { hash: "#portfolio", element: document.querySelector("#portfolio") },
    { hash: "#contact", element: document.querySelector("#contact") }
].filter(item => item.element);

function setActiveNavLink(hash) {
    navLinks.forEach(link => {
        link.classList.toggle("active-nav", link.getAttribute("href") === hash);
    });
}

function updateActiveNavLink() {
    const scrollPosition = window.scrollY + (navbar?.offsetHeight || 0) + 60;
    let activeHash = "#top";

    navSections.forEach(section => {
        if (scrollPosition >= section.element.offsetTop) {
            activeHash = section.hash;
        }
    });

    setActiveNavLink(activeHash);
}

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(5,5,5,.92)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
    } else {
        navbar.style.background = "rgba(0,0,0,.35)";
        navbar.style.boxShadow = "none";
    }

    updateActiveNavLink();
});

window.addEventListener("load", updateActiveNavLink);

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });

    });
});

// Hero Fade
window.addEventListener("load", () => {

    document.querySelector(".hero-content").style.opacity = 1;

});

// Counter Animation
const counters = document.querySelectorAll(".stats h2");

let started = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    if (window.scrollY > stats.offsetTop - 500 && !started) {

        counters.forEach(counter => {

            const target = parseInt(counter.innerText);

            let count = 0;

            const speed = target / 80;

            const update = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target;

                }

            }

            update();

        });

        started = true;

    }

});

// Featured Events Modal
const portfolioModal = document.querySelector(".portfolio-modal");
const portfolioModalImage = document.querySelector(".portfolio-modal-media img");
const portfolioModalTitle = document.querySelector("#portfolioModalTitle");
const portfolioModalText = document.querySelector(".portfolio-modal-content p");
const portfolioModalPrev = document.querySelector(".portfolio-modal-prev");
const portfolioModalNext = document.querySelector(".portfolio-modal-next");
const portfolioCards = document.querySelectorAll(".portfolio-card");
const portfolioModalClose = document.querySelector(".portfolio-modal-close");

let activePortfolioImages = [];
let activePortfolioIndex = 0;

function renderPortfolioImage() {
    if (!portfolioModalImage || activePortfolioImages.length === 0) {
        return;
    }

    const currentImage = activePortfolioImages[activePortfolioIndex];
    portfolioModalImage.src = currentImage;
}

function setPortfolioImage(index) {
    if (!activePortfolioImages.length) return;

    const total = activePortfolioImages.length;
    activePortfolioIndex = (index + total) % total;
    renderPortfolioImage();
}

function closePortfolioModal() {
    if (!portfolioModal) return;

    portfolioModal.classList.remove("is-open");
    portfolioModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

portfolioCards.forEach(card => {
    const openCard = () => {
        const images = (card.dataset.images || card.dataset.image || card.querySelector("img")?.src || "")
            .split(",")
            .map(image => image.trim())
            .filter(Boolean);
        const title = card.dataset.title || "Featured Event";
        const description = card.dataset.description || "";

        if (portfolioModalTitle) {
            portfolioModalTitle.textContent = title;
        }

        if (portfolioModalText) {
            portfolioModalText.textContent = description;
        }

        activePortfolioImages = images;
        activePortfolioIndex = 0;
        renderPortfolioImage();

        portfolioModal.classList.add("is-open");
        portfolioModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    };

    card.addEventListener("click", openCard);
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openCard();
        }
    });
});

if (portfolioModalClose) {
    portfolioModalClose.addEventListener("click", closePortfolioModal);
}

if (portfolioModalPrev) {
    portfolioModalPrev.addEventListener("click", () => setPortfolioImage(activePortfolioIndex - 1));
}

if (portfolioModalNext) {
    portfolioModalNext.addEventListener("click", () => setPortfolioImage(activePortfolioIndex + 1));
}

if (portfolioModal) {
    portfolioModal.addEventListener("click", event => {
        if (event.target.matches("[data-close='true']")) {
            closePortfolioModal();
        }
    });
}

window.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePortfolioModal();
    }
});

// Reveal Animation
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

// Back To Top Button
const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.className = "top-btn";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.classList.add("active");

    }else{

        topButton.classList.remove("active");

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/*=====================================
PACKAGE NAVIGATION
=====================================*/

const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");

if (dropdown && dropdownToggle && dropdownMenu) {

    // Mobile / Tablet Toggle
    dropdownToggle.addEventListener("click", function (e) {

        if (window.innerWidth <= 992) {

            e.stopPropagation();

            dropdown.classList.toggle("active");

        }

    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (e) {

        if (!dropdown.contains(e.target)) {

            dropdown.classList.remove("active");

        }

    });

}

/*=====================================
ACTIVE PACKAGE HIGHLIGHT
=====================================*/

const packageSections = document.querySelectorAll(".package-section");
const packageLinks = document.querySelectorAll(".dropdown-menu a");

if (packageSections.length && packageLinks.length) {

    const packageObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                packageLinks.forEach(link => {

                    link.classList.remove("active");

                    const href = link.getAttribute("href");

                    if (href && href.includes(entry.target.id)) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {

        threshold: 0.45

    });

    packageSections.forEach(section => {

        packageObserver.observe(section);

    });

}