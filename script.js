const giftBtn = document.getElementById("giftBtn");

giftBtn.addEventListener("click", () => {

    // Small click animation
    giftBtn.style.transform = "scale(0.95)";

    setTimeout(() => {
        giftBtn.style.transform = "scale(1)";
        window.location.href = "pages/message.html";
    }, 250);

});