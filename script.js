function sayYes() {
    document.getElementById("loveMessage").innerHTML =
        "You just made my heart do a happy dance 💃🤍<br><br>" +
        "Thank you for choosing me, Dhanush.<br>" +
        "I promise endless love, laughs, and a lifetime of us 💕";
}

function sayObviously() {
    document.getElementById("loveMessage").innerHTML =
        "As you should 😌❤️<br><br>" +
        "You are my today, my tomorrow, and every silly little moment in between.<br><br>" +
        "Happy Valentine’s Day, my forever, Dhanush 🤍✨";

    document.getElementById("ring").classList.add("show");
}

function unlockForever() {
    alert("Forever starts with us ♾️🤍");
}

window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
        const letter = document.getElementById("loveLetter");
        letter.classList.add("show");

        setTimeout(() => {
            document.querySelector(".signature").classList.add("show");
        }, 1000);
    }
});
