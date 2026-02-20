document.addEventListener('DOMContentLoaded', function () {


    const form       = document.querySelector('form');
    const emailInput = document.getElementById('email');
    const cpfInput   = document.getElementById('cpf');


    // Máscara de CPF — sem alterações
    cpfInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length <= 11) {
            value = value.replace(/(\d{3})(\d)/,      '$1.$2');
            value = value.replace(/(\d{3})(\d)/,      '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        }
    });


    function validarCPF(cpf) {
        return cpf.replace(/[^\d]/g, '').length === 11;
    }

    function validarEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valido = true;

        // Validações visuais — sem alterações
        if (!validarEmail(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            valido = false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
        }

        if (!validarCPF(cpfInput.value)) {
            cpfInput.classList.add('is-invalid');
            valido = false;
        } else {
            cpfInput.classList.remove('is-invalid');
            cpfInput.classList.add('is-valid');
        }

        if (!valido) return; // interrompe se inválido


        // PAYLOAD — envia email e cpf com máscara,


        const payload = {
            email: emailInput.value,
            cpf:   cpfInput.value
        };

        fetch('http://localhost:8080/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })

        .then(response => {
            if (!response.ok) throw new Error('Email ou CPF incorretos');
            return response.json();
        })
        
        .then(data => {
             console.log('data do login:', data);
            sessionStorage.setItem('funcionarioId',   data.id);
            sessionStorage.setItem('funcionarioCargo', data.cargo);

            // redireciona após salvar a sessão
            window.location.href = 'tela_inicial.html';
        })
        .catch(error => {
            alert(error.message);
        });
    });
});