function playMusic() {
    const audio = document.getElementById("bgAudio");

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}
