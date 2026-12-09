
// ======================================
// 1. BIRTHDAY COUNTDOWN
// ======================================

// CHANGE THIS DATE TO BIBI'S EXACT BIRTHDAY.
// Format: YYYY-MM-DDTHH:MM:SS
const birthdayDate = new Date("2026-12-14T00:00:00");

function updateCountdown() {
    const now = new Date();
    const difference = birthdayDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdownMessage").textContent =
            "It's your special day, Bibi! Happy Birthday! ❤️";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    document.getElementById("countdownMessage").textContent =
        "I can't wait to celebrate you! 💗";
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ======================================
// 2. BACKGROUND MUSIC
// ======================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function () {
    try {
        if (music.paused) {
            await music.play();
            musicButton.classList.add("playing");
            musicButton.textContent = "♫";
            musicButton.setAttribute("aria-label", "Pause music");
        } else {
            music.pause();
            musicButton.classList.remove("playing");
            musicButton.textContent = "♫";
            musicButton.setAttribute("aria-label", "Play music");
        }
    } catch (error) {
        console.error("Music could not be played:", error);
    }
});


// ======================================
// 3. FLOATING HEARTS
// ======================================

const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 700);


// ======================================
// 4. INTERACTIVE BIRTHDAY CAKE
// ======================================

const wishButton = document.getElementById("wishButton");
const relightButton = document.getElementById("relightButton");
const wishMessage = document.getElementById("wishMessage");

wishButton.addEventListener("click", function () {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(function (flame) {
        flame.classList.add("out");
    });

    wishMessage.textContent =
        "Your wish is on its way, Bibi! May all your dreams come true! ❤️";

    wishButton.disabled = true;
    wishButton.style.opacity = "0.5";

    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 100);
    }
});

relightButton.addEventListener("click", function () {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(function (flame) {
        flame.classList.remove("out");
    });

    wishMessage.textContent =
        "The candles are shining again! Make another wish, Bibi! 💗";

    wishButton.disabled = false;
    wishButton.style.opacity = "1";
});



// ======================================
// 5. PHOTO ERROR HANDLING
// ======================================

document.querySelectorAll(".photo-card img").forEach(function (photo) {
    photo.addEventListener("error", function () {
        photo.style.background = "#ffe2ec";
        photo.alt = "Add your photo to the images folder";
    });
});

// ======================================
// 6. OPEN THE ROMANTIC SURPRISE
// ======================================

const openSurprise = document.getElementById("openSurprise");
const welcomeOverlay = document.getElementById("welcomeOverlay");

openSurprise.addEventListener("click", function () {

    welcomeOverlay.classList.add("hidden");

    // Try to start music after her click
    music.play().then(function () {
        musicButton.classList.add("playing");
    }).catch(function () {
        // She can still start music using the music button.
    });

});

// ======================================
// 7. INTERACTIVE PHOTO GALLERY
// ======================================

const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
const closeViewer = document.getElementById("closeViewer");

document.querySelectorAll(".photo-card").forEach(function (card) {

    card.addEventListener("click", function () {

        const photo = card.querySelector("img");
        const caption = card.querySelector("figcaption");

        viewerImage.src = photo.src;
        viewerCaption.textContent = caption.textContent;

        photoViewer.classList.add("active");
    });

});

function hidePhotoViewer() {
    photoViewer.classList.remove("active");
    viewerImage.src = "";
}

closeViewer.addEventListener("click", hidePhotoViewer);

photoViewer.addEventListener("click", function (event) {
    if (event.target === photoViewer) {
        hidePhotoViewer();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hidePhotoViewer();
    }
});
