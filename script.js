// ACCORDION

document.querySelectorAll(".accordion-btn")
.forEach(botao => {

    botao.addEventListener("click", () => {

        const conteudo = botao.nextElementSibling;

        conteudo.style.display =
        conteudo.style.display === "block"
        ? "none"
        : "block";

    });

});

// TEMA

document
.getElementById("toggleTema")
.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

// FONTE

let tamanhoAtual = 16;

document
.getElementById("aumentarFonte")
.addEventListener("click", () => {

    tamanhoAtual += 1;
    document.documentElement.style.fontSize =
    tamanhoAtual + "px";

});

document
.getElementById("diminuirFonte")
.addEventListener("click", () => {

    tamanhoAtual -= 1;

    if(tamanhoAtual < 12){
        tamanhoAtual = 12;
    }

    document.documentElement.style.fontSize =
    tamanhoAtual + "px";

});

// LEITURA POR VOZ

let fala;

document
.getElementById("lerConteudo")
.addEventListener("click", () => {

    const texto =
    document.getElementById("conteudoPrincipal")
    .innerText;

    fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 1;
    fala.pitch = 1;

    speechSynthesis.speak(fala);

});

document
.getElementById("pararLeitura")
.addEventListener("click", () => {

    speechSynthesis.cancel();

});

// FORMULÁRIO

document.querySelector("form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Inscrição enviada com sucesso!"
    );

});

// COMENTÁRIOS

document
.querySelector(".btn-enviar")
.addEventListener("click", () => {

    const comentario =
    document.querySelector("textarea");

    if(comentario.value.trim() !== ""){

        alert(
            "Comentário enviado!"
        );

        comentario.value = "";

    }

});