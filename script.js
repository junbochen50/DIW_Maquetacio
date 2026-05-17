/*control de vid*/
const video = document.getElementById("video");

document.getElementById("play").onclick = () => video.play();
document.getElementById("pause").onclick = () => video.pause();
document.getElementById("vol").onclick = () => video.muted = false;
document.getElementById("mute").onclick = () => video.muted = true;

window.onscroll = function() {
    if (document.documentElement.scrollTop > 50) {
        document.querySelector(".header").style.padding = "0.3rem";
    } else {
        document.querySelector(".header").style.padding = "1rem";
    }
};

/*scroll*/
window.addEventListener("scroll", () => {
    const rect = video.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        video.play();
    }
});
