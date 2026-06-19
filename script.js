const formulario = document.querySelector('#formulario-contato');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    if (!validarCampos()) {
        return;
    }

    const botao = formulario.querySelector('button');
    const status = document.querySelector('#formulario-status');

    botao.disabled = true;
    botao.textContent = 'Enviando...';
    status.textContent = '';

    setTimeout(() => {
        status.textContent = 'Mensagem enviada com sucesso!';
        alert('Mensagem enviada com sucesso!');
        botao.disabled = false;
        botao.textContent = 'Enviar mensagem';
        formulario.reset();
    }, 1000);
});

const validarEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

const validarCampos = () => {
    const nome = formulario.querySelector('#nome').value.trim();
    const email = formulario.querySelector('#email').value.trim();
    const mensagem = formulario.querySelector('#mensagem').value.trim();

    const error = document.querySelector('#formulario-erro');

    if (!nome || !email || !mensagem) {
        error.textContent = 'Por favor, preencha todos os campos.';
        return false;
    }

    if (!validarEmail.test(email)) {
        error.textContent = 'Endereço de email inválido.';
        return false;
    }

    return true;
};
