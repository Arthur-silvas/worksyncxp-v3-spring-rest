document.addEventListener('DOMContentLoaded', function () {

    const funcionarioId     = sessionStorage.getItem('funcionarioId');
    const funcionarioCargo  = sessionStorage.getItem('funcionarioCargo');
    const isCadastroPublico = !funcionarioId;

    // redireciona só se tiver sessão mas só se não for cadastro público
    // cadastro público não tem sessão [sessionStorege]

    if (!isCadastroPublico && !funcionarioId) {
        window.location.href = 'login.html';
        return;
    }

    const params   = new URLSearchParams(window.location.search);
    const editId   = params.get('id');
    const isEdicao = editId !== null;

    document.getElementById('titulo').textContent = isEdicao
        ? 'Editar Funcionário'
        : 'Cadastro de Funcionário';

    const btnSubmit = document.querySelector('button[type="submit"]');
    btnSubmit.textContent = isEdicao ? 'Salvar Alterações' : 'Finalizar Cadastro';

    
    // REFERÊNCIAS

    const form          = document.querySelector('form');
    const nomeInput     = document.getElementById('nome');
    const dataNasc      = document.getElementById('dataNascimento');
    const rgInput       = document.getElementById('rg');
    const cpfInput      = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');
    const emailInput    = document.getElementById('email');
    const enderecoInput = document.getElementById('endereco');
    const registroExame = document.getElementById('registroExame');
    const selectCargo   = document.getElementById('cargo');



    // ESCONDE CAMPO CARGO NO CADASTRO PÚBLICO
    // remove o required para não bloquear o submit


    if (isCadastroPublico) {
        selectCargo.closest('.col-12').style.display = 'none';
        selectCargo.removeAttribute('required'); // sem isso o submit fica bloqueado
    }


    // MÁSCARAS


    cpfInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = value;
    });


    rgInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{2})(\d{3})(\d{3})(\d{1})$/, '$1.$2.$3-$4');
        e.target.value = value;
    });
    

    telefoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length <= 10) {
            value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        } else {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        }
        e.target.value = value;
    });


    // CARREGAR CARGOS NO SELECT
    // cadastro público não carrega pois o campo está escondido


    function carregarCargos(cargoIdSelecionado = null) {
        fetch('http://localhost:8080/api/cargo')
        .then(response => response.json())
        .then(data => {
            selectCargo.innerHTML = '<option selected disabled value="">Selecione...</option>';
            data.forEach(cargo => {
                const option = document.createElement('option');
                option.value = cargo.id;
                option.textContent = cargo.cargo;
                if (cargoIdSelecionado && cargo.id === cargoIdSelecionado) {
                    option.selected = true;
                }
                selectCargo.appendChild(option);
            });
        })
        .catch(error => console.error('Erro ao carregar cargos:', error));
    }


    // MODO EDIÇÃO — preenche os campos


    if (isEdicao) {
        fetch(`http://localhost:8080/api/funcionario/${editId}`)
        .then(response => {
            if (!response.ok) throw new Error('Funcionário não encontrado');
            return response.json();
        })
        .then(data => {
            console.log('Funcionário para edição:', data);
            nomeInput.value     = data.nome;
            rgInput.value       = data.rg;
            cpfInput.value      = data.cpf;
            telefoneInput.value = data.telefone;
            emailInput.value    = data.email;
            enderecoInput.value = data.endereco;
            dataNasc.value      = data.dataNasc;
            if (data.registroExame) registroExame.value = data.registroExame;
            carregarCargos(data.cargo?.id);
        })
        .catch(error => {
            console.error('Erro ao carregar funcionário:', error);
            alert('Não foi possível carregar os dados do funcionário.');
        });
    } else if (!isCadastroPublico) {
        // cadastro novo pelo gerente — carrega cargos normalmente
        carregarCargos();
    }
    // cadastro público não carrega cargos pois o campo está escondido


    // VALIDAÇÃO E ENVIO


    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const campos = form.querySelectorAll('input[required], select[required]');
        let valido = true;

        campos.forEach(campo => {
            if (!campo.value || campo.value === '') {
                campo.classList.add('is-invalid');
                valido = false;
            } else {
                campo.classList.remove('is-invalid');
                campo.classList.add('is-valid');
            }
        });

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            valido = false;
        }


        const hoje       = new Date();
        const nascimento = new Date(dataNasc.value);
        const idade      = hoje.getFullYear() - nascimento.getFullYear();
        if (idade < 18) {
            dataNasc.classList.add('is-invalid');
            alert('Funcionário deve ter no mínimo 18 anos');
            valido = false;
        }


        if (!valido) return;

        const payload = {
            nome:          nomeInput.value,
            rg:            rgInput.value,
            cpf:           cpfInput.value,
            telefone:      telefoneInput.value,
            email:         emailInput.value,
            endereco:      enderecoInput.value,
            dataNasc:      dataNasc.value,
            registroExame: registroExame.value
        };



        // público  - /cadastro-publico sem cargoId
        // gerente  - /funcionario?cargoId=X
        // edição   - /funcionario/{id}?cargoId=X


        let url, method;

        if (isCadastroPublico) {
            url    = `http://localhost:8080/api/funcionario/cadastro-publico`;
            method = 'POST';
        } else if (isEdicao) {
            url    = `http://localhost:8080/api/funcionario/${editId}?cargoId=${parseInt(selectCargo.value)}`;
            method = 'PUT';
        } else {
            url    = `http://localhost:8080/api/funcionario?cargoId=${parseInt(selectCargo.value)}`;
            method = 'POST';
        }

        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })

        .then(response => {
            if (!response.ok) {
                return response.text().then(msg => { throw new Error(msg); });
            }
            return response.json();
        })
        
        .then(data => {
            console.log('Funcionário salvo:', data);
            alert(isEdicao ? 'Dados atualizados com sucesso!' : 'Cadastro realizado com sucesso!');
            window.location.href = isCadastroPublico ? 'login.html' : 'funcionarios.html';
        })
        .catch(error => {
            console.error('Erro:', error);
            alert(error.message);
        });
    });
});