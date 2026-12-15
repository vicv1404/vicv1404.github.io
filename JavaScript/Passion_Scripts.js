let counter = 0;

function passionCarousel() {
    if (counter >= 3) {
            counter = 0;
    }   else {
            counter = counter + 1;
    }
    let img = document.getElementById("Passion_Images");
    img.src = "Images/Passion/" + counter + ".jpg";
}