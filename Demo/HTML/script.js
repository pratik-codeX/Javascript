const contactButton = document.querySelector("#contact-btn");
const message = document.querySelector("#message");

contactButton.addEventListener("click",function (){
    message.textContent="Thanks for visiting my profile!";
});