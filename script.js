/* =========================================================
   RADICAL29 STUDIO
   PORTAFOLIO DE MARCA
   JAVASCRIPT PRINCIPAL
========================================================= */


/* =========================================================
   1. APARICIÓN DE SECCIONES AL HACER SCROLL
========================================================= */

const sections = document.querySelectorAll(".process-section");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }

        });

    },
    {
        threshold: 0.12
    }
);

sections.forEach((section) => {
    observer.observe(section);
});


/* =========================================================
   2. NAVEGACIÓN ACTIVA
========================================================= */

const navItems = document.querySelectorAll(".nav-item");

const sectionIds = [
    "investigacion",
    "brief",
    "concepto",
    "idea",
    "manual",
    "sketch",
    "wireframe",
    "mockup",
    "prototipo"
];

const observedSections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);


const navigationObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                navItems.forEach((item) => {
                    item.classList.remove("active");
                });

                const activeItem = document.querySelector(
                    `.nav-item[href="#${entry.target.id}"]`
                );

                if (activeItem) {
                    activeItem.classList.add("active");
                }

            }

        });

    },
    {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
    }
);


observedSections.forEach((section) => {
    navigationObserver.observe(section);
});


/* =========================================================
   3. MOVIMIENTO SUAVE DE LA IMAGEN PRINCIPAL
========================================================= */

const character = document.querySelector(".auren-image");

if (character) {

    document.addEventListener("mousemove", (event) => {

        const x = (event.clientX / window.innerWidth - 0.5);
        const y = (event.clientY / window.innerHeight - 0.5);

        const moveX = x * 18;
        const moveY = y * 18;

        character.style.setProperty(
            "--mouse-x",
            `${moveX}px`
        );

        character.style.setProperty(
            "--mouse-y",
            `${moveY}px`
        );

    });

}


/* =========================================================
   4. PARALLAX DEL HERO
========================================================= */

const heroNumber = document.querySelector(".hero-number");
const characterStage = document.querySelector(".character-stage");

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY;

    if (heroNumber) {

        heroNumber.style.transform =
            `translateY(${scrollPosition * 0.18}px)`;

    }

    if (characterStage) {

        characterStage.style.transform =
            `translateY(calc(-50% + ${scrollPosition * 0.08}px))`;

    }

});


/* =========================================================
   5. MOVIMIENTO DE LAS LUCES CON EL CURSOR
========================================================= */

const lightOne = document.querySelector(".light-one");
const lightTwo = document.querySelector(".light-two");

document.addEventListener("mousemove", (event) => {

    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;

    if (lightOne) {

        lightOne.style.transform =
            `translate(${x * 40}px, ${y * 30}px)`;

    }

    if (lightTwo) {

        lightTwo.style.transform =
            `translate(${-x * 30}px, ${-y * 20}px)`;

    }

});


/* =========================================================
   6. PARALLAX DE LAS PARTÍCULAS
========================================================= */

const particles = document.querySelectorAll(".particle");

document.addEventListener("mousemove", (event) => {

    const x =
        event.clientX / window.innerWidth - 0.5;

    const y =
        event.clientY / window.innerHeight - 0.5;


    particles.forEach((particle, index) => {

        const intensity = (index + 1) * 8;

        particle.style.transform =
            `translate(
                ${x * intensity}px,
                ${y * intensity}px
            )`;

    });

});


/* =========================================================
   7. NAVEGACIÓN SUAVE
========================================================= */

navItems.forEach((item) => {

    item.addEventListener("click", (event) => {

        event.preventDefault();

        const targetId =
            item.getAttribute("href");

        const target =
            document.querySelector(targetId);

        if (!target) return;

        const top =
            target.getBoundingClientRect().top
            + window.scrollY
            - 80;

        window.scrollTo({
            top: top,
            behavior: "smooth"
        });

    });

});


/* =========================================================
   8. EFECTO DE MOVIMIENTO DEL TÍTULO
========================================================= */

const chromeTitle =
    document.querySelector(".chrome-title");

if (chromeTitle) {

    document.addEventListener("mousemove", (event) => {

        const x =
            (event.clientX / window.innerWidth - 0.5);

        const y =
            (event.clientY / window.innerHeight - 0.5);

        chromeTitle.style.transform =
            `translate(
                ${x * 8}px,
                ${y * 5}px
            )`;

    });

}


/* =========================================================
   9. EFECTO DE PROFUNDIDAD PARA LOS PDF
========================================================= */

const pdfContainers =
    document.querySelectorAll(".pdf-container");

pdfContainers.forEach((pdf) => {

    pdf.addEventListener("mousemove", (event) => {

        const rect =
            pdf.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / centerY) * -1.5;

        const rotateY =
            ((x - centerX) / centerX) * 1.5;

        pdf.style.transform =
            `perspective(1200px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-5px)`;

    });


    pdf.addEventListener("mouseleave", () => {

        pdf.style.transform =
            "perspective(1200px) rotateX(0) rotateY(0) translateY(0)";

    });

});


/* =========================================================
   10. DETECCIÓN DEL INICIO DE LA PÁGINA
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/* =========================================================
   11. EFECTO DE ENTRADA DEL HERO
========================================================= */

const heroContent =
    document.querySelector(".hero-content");

const heroStage =
    document.querySelector(".character-stage");

if (heroContent) {

    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(30px)";

    setTimeout(() => {

        heroContent.style.transition =
            "opacity 1.2s ease, transform 1.2s ease";

        heroContent.style.opacity = "1";
        heroContent.style.transform =
            "translateY(0)";

    }, 300);

}


if (heroStage) {

    heroStage.style.opacity = "0";
    heroStage.style.transform =
        "translateY(-50%) scale(0.9)";

    setTimeout(() => {

        heroStage.style.transition =
            "opacity 1.5s ease, transform 1.5s ease";

        heroStage.style.opacity = "1";
        heroStage.style.transform =
            "translateY(-50%) scale(1)";

    }, 500);

}


/* =========================================================
   12. PREVENIR ERROR SI NO EXISTE ALGÚN ELEMENTO
========================================================= */

console.log(
    "RADICAL29 STUDIO — Portafolio cargado correctamente."
);