
const cards = [...document.querySelectorAll(".card")];

const filterButtons = document.querySelectorAll(".filters button");

const lightbox = document.getElementById("lightbox");

const viewerImg = document.getElementById("viewer-img");

const viewerTitle = document.getElementById("viewer-title");

const viewerCount = document.getElementById("viewer-count");

let filteredCards = [...cards];

let currentIndex = 0;


// OPEN IMAGE VIEWER

function openViewer(index) {

    currentIndex = index;

    const card = filteredCards[currentIndex];

    const img = card.querySelector("img");

    const title = card.querySelector("h3");

    viewerImg.src = img.src;

    viewerImg.alt = img.alt;

    viewerTitle.textContent = title.textContent;

    viewerCount.textContent =
        `${currentIndex + 1} / ${filteredCards.length}`;

    lightbox.classList.add("show");

}


// IMAGE CLICK EVENT

cards.forEach(card => {

    card.addEventListener("click", () => {

        openViewer(filteredCards.indexOf(card));

    });

});


// CLOSE VIEWER

document.getElementById("close").addEventListener("click", () => {

    lightbox.classList.remove("show");

});


// NEXT IMAGE

document.getElementById("next").addEventListener("click", () => {

    currentIndex =
        (currentIndex + 1) % filteredCards.length;

    openViewer(currentIndex);

});


// PREVIOUS IMAGE

document.getElementById("prev").addEventListener("click", () => {

    currentIndex =
        (currentIndex - 1 + filteredCards.length) %
        filteredCards.length;

    openViewer(currentIndex);

});


// BACKGROUND CLICK

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.classList.remove("show");

    }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {

        lightbox.classList.remove("show");

    }

    if (event.key === "ArrowRight") {

        document.getElementById("next").click();

    }

    if (event.key === "ArrowLeft") {

        document.getElementById("prev").click();

    }

});


// CATEGORY FILTERING

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        filteredCards = cards.filter(card => {

            const match =
                category === "all" ||
                card.dataset.category === category;

            card.style.display = match ? "block" : "none";

            return match;

        });

    });

});
