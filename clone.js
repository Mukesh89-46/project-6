let buyButtons = document.querySelectorAll(".buyBtn");

buyButtons.forEach(function(button){
    button.addEventListener("click", function(){
        let productName = this.parentElement.querySelector("h3").innerText;
        alert(productName + " added to cart!");
    });
});
let learnButton = document.getElementById("learnBtn");
learnButton.addEventListener("click", function() {
    alert("Learn more about the powerful iPhone 15 Pro! Titanium design, A17 Pro chip, only in Four Colour are available, and amazing camera.");
});
