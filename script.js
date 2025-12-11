const tituloDaHome = document.getElementById("title-home");
const bgcolorbg2 = document.querySelector(".bg2");

tituloDaHome.innerHTML = "Joao Marcos - Transforme seu futuro.";
tituloDaHome.style.color = "#8f8686ff";
tituloDaHome.setAttribute("style", "color: red, font-size: 80px");

const buttonHome = document.getElementById("btn-home");
buttonHome.addEventListener("click", () => {
    // alert("Você clicou no botão Começar Agora!");
    tituloDaHome.innerHTML = "Seu Futuro começa hoje!!!";
    bgcolorbg2.style.backgroundColor = "red";
});

const secontTitleId = document.getElementById("second-title");
const secondTitleQuery = document.querySelector("#second-title");
console.log("secontTitleId", secontTitleId);
console.log("secondTitleQuery", secondTitleQuery);