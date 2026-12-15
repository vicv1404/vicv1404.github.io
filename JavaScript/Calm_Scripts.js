let counter = 0;

function calmCarousel() {
    if (counter >= 3) {
            counter = 0;
    }   else {
            counter = counter + 1;
    }
    let img = document.getElementById("Calm_Images");
    img.src = "Images/Calm/" + counter + ".jpg";
}