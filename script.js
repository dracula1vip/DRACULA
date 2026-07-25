const formBox = document.querySelector(".form-box");

window.addEventListener("load", () => {
    formBox.style.opacity = "0";
    formBox.style.transform = "translateY(40px)";

    setTimeout(() => {
        formBox.style.transition = "0.8s ease";
        formBox.style.opacity = "1";
        formBox.style.transform = "translateY(0)";
    }, 200);
});