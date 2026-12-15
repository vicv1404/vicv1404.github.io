let counter = 0;

function warningCarousel() {
    if (counter >= 3) {
            counter = 0;
    }   else {
            counter = counter + 1;
    }
    let img = document.getElementById("Warning_Images");
    img.src = "Images/Warning/" + counter + ".jpg";
}