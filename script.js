const pages = document.querySelectorAll(".page");

function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// الضغط على الظرف
const envelope = document.getElementById("envelope");
const openEnvelope = document.getElementById("openEnvelope");

function goToApology() {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(() => {
        showPage("apologyPage");
    }, 600);
}

envelope.addEventListener("click", goToApology);
openEnvelope.addEventListener("click", goToApology);


// الانتقال من الاعتذار إلى رسالة الحب
document.getElementById("openLoveLetter")
    .addEventListener("click", () => {
        showPage("lovePage");
    });


// قلوب متحركة في الخلفية
const backgroundHearts = document.getElementById("backgroundHearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (6 + Math.random() * 7) + "s";

    backgroundHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);
}

setInterval(createHeart, 800);