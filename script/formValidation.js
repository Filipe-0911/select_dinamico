// Espera o carregamento da página
(() => {
    'use strict'

    // Seleciona todos os formulários que precisam de validação
    const forms = document.querySelectorAll('.needs-validation')

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
                const el = form.querySelectorAll(".ts-control");

                el.forEach(input => {
                    input.classList.add("is-invalid");
                    input.style = "border: 1px solid var(--bs-form-invalid-border-color) !important";
                });
            }
            
            form.classList.add('was-validated')
        }, false)
    })
})()
document.addEventListener("DOMContentLoaded", function () {
    setTimeout(() => {
    document.querySelectorAll("input").forEach((el, index) => {
        el.classList.add("form-control");
        el.required = true;
    });
}, 500)})


