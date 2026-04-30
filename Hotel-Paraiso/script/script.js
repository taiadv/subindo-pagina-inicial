// FUNÇÃO GLOBAL PARA TODOS OS FORMULÁRIOS
function salvarFormulario(event) {

    event.preventDefault();

    let form = event.target;

    // pega TODOS os campos
    let campos = form.querySelectorAll("input, select, textarea");

    for (let campo of campos) {
        if (campo.value.trim() === "") {
            alert("Preencha todos os campos!");
            campo.focus();
            return;
        }
    }

    alert("Enviado com sucesso!");

    form.reset();
}

// VOLTAR
function voltar() {
    window.location.href = "principal.html";
}

//CHAMANDO BIBLIOTECA para cada Variável

let cpf = document.getElementById('cpf');
if (cpf) {
  IMask(cpf, { mask: '000.000.000-00' });
}

let rg = document.getElementById('rg');
if (rg) {
  IMask(rg, { mask: '000.000.000-0' });
}

let telefone = document.getElementById('telefone');
if (telefone) {
  IMask(telefone, { mask: '(00)00000-0000' });
}