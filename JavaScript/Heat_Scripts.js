let counter = 0;

function heatCarousel() {
    if (counter >= 3) {
            counter = 0;
    }   else {
            counter = counter + 1;
    }
    let img = document.getElementById("Heat_Images");
    img.src = "Images/Heat/" + counter + ".jpg";
}