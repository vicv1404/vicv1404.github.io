let counter = 0;

function fearCarousel() {
    if (counter >= 4) {
            counter = 0;
    }   else {
            counter = counter + 1;
    }
    let img = document.getElementById("Fear_Images");
    img.src = "Images/Fear/" + counter + ".jpg";
}