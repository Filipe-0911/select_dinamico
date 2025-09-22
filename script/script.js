const select = document.getElementById("assunto");
const operadoresSelect = document.getElementById("operadores");
const assuntosSelecionados = document.getElementById("assuntos_selecionados");
const operadoresSelecionados = document.getElementById("operadores_selecionados");

select.addEventListener("change", () => {
    const limite = 1;
    const valor = select.value;
    const texto = select.options[select.selectedIndex].text;
    const categoria = select.options[select.selectedIndex].getAttribute("data-categoria");

    // checa limite
    const totalSelecionados = assuntosSelecionados.querySelectorAll("span").length;
    if (totalSelecionados >= limite) {
        alert(`Você só pode escolher até ${limite} assuntos.`);
        select.selectedIndex = -1;
        return;
    }

    // evita duplicados
    if (!document.querySelector(`[data-valor="${valor}"]`)) {
        const tag = document.createElement("span");
        tag.textContent = categoria + " - " + texto + " ✖";
        tag.dataset.valor = valor;
        tag.style.padding = "5px 10px";
        tag.style.margin = "5px";
        tag.style.border = "1px solid #ccc";
        tag.style.borderRadius = "12px";
        tag.style.display = "inline-block";
        tag.style.cursor = "pointer";

        // remover ao clicar
        tag.addEventListener("click", () => tag.remove());

        assuntosSelecionados.appendChild(tag);
    }

    // reseta select
    select.selectedIndex = -1;
});

operadoresSelect.addEventListener("change", () => {
    const limite = 4;
    const valor = operadoresSelect.value;
    const texto = operadoresSelect.options[operadoresSelect.selectedIndex].text;
    const categoria = operadoresSelect.options[operadoresSelect.selectedIndex].getAttribute("data-categoria");

    // checa limite
    const totalSelecionados = operadoresSelecionados.querySelectorAll("span").length;
    if (totalSelecionados >= limite) {
        alert(`Você só pode escolher até ${limite} operadores.`);
        operadoresSelect.selectedIndex = -1;
        return;
    }

    // evita duplicados
    if (!document.querySelector(`[data-valor="${valor}"]`)) {
        const tag = document.createElement("span");
        tag.textContent = categoria + " - " + texto + " ✖";
        tag.dataset.valor = valor;
        tag.style.padding = "5px 10px";
        tag.style.margin = "5px";
        tag.style.border = "1px solid #ccc";
        tag.style.borderRadius = "12px";
        tag.style.display = "inline-block";
        tag.style.cursor = "pointer";

        // remover ao clicar
        tag.addEventListener("click", () => tag.remove());

        operadoresSelecionados.appendChild(tag);
    }

    // reseta select
    operadoresSelect.selectedIndex = -1;
});