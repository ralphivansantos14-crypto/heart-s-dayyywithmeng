function openLetter() {
    const music = document.getElementById("bgMusic");
    music.play();
    setTimeout(() => {
        window.location.href = "letter.html";
    }, 800);
}

function revealMessage() {
    document.getElementById("message").style.display = "block";
}

function goGallery() {
    window.location.href = "gallery.html";
}

function goBack() {
    window.location.href = "letter.html";
}