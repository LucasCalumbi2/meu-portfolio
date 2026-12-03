const botaoSobre = document.getElementById("botao-sobre");
const textoExtra = document.getElementById("texto-extra");
botaoSobre.addEventListener("click", function() {
    const mostrarTexto = textoExtra.hidden;
    textoExtra.hidden = !mostrarTexto;
    botaoSobre.textContent = mostrarTexto
        ? "Ver menos"
        : "Ver mais sobre mim";
    botaoSobre.setAttribute("aria-expanded", mostrarTexto);
});