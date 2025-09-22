const select = document.getElementById("assunto");
const selecionadosDiv = document.getElementById("selecionados");
const limite = 4;

select.addEventListener("change", () => {
    const valor = select.value;
    const texto = select.options[select.selectedIndex].text;
    const categoria = select.options[select.selectedIndex].getAttribute("data-categoria");

    // checa limite
    const totalSelecionados = selecionadosDiv.querySelectorAll("span").length;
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

        selecionadosDiv.appendChild(tag);
    }

    // reseta select
    select.selectedIndex = -1;
});