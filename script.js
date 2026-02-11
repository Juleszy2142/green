let opacity = 0;
let opacity2 = 0;

function increaseOpacity() {
    if (opacity < 1) {
        opacity = Math.min(opacity + 0.05, 1);
        document.getElementById("green").style.opacity = opacity;
    } else {
        opacity2 = Math.min(opacity2 + 0.05, 1);
        document.getElementById("supergreen").style.opacity = opacity2;
    }
}

function decreaseOpacity() {
    if (opacity2 > 0) {
        opacity2 = Math.max(opacity2 - 0.05, 0);
        document.getElementById("supergreen").style.opacity = opacity2;
    } else {
        opacity = Math.max(opacity - 0.05, 0);
        document.getElementById("green").style.opacity = opacity;
    }
}