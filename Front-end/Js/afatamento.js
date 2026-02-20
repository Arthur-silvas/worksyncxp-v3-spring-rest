document.addEventListener('DOMContentLoaded', function () {


    // PROTEÇÃO DA PÁGINA

    const funcionarioId    = sessionStorage.getItem('funcionarioId');
    const funcionarioCargo = sessionStorage.getItem('funcionarioCargo');

    if (!funcionarioId) {
        window.location.href = 'login.html';
        return;
    }


    const tipoAfastamento = document.getElementById('tipoAfastamento');
    const dataInicial     = document.getElementById('dataInicial');
    const dataFinal       = document.getElementById('dataFinal');
    const btnSolicitar    = document.querySelector('.btn-solicitar');
    const btnAprovar      = document.querySelector('.btn-success');
    const tbody           = document.getElementById('lista-afastamentos');


    // CONTROLE DE ACESSO — botão aprovar
    // só visível para gerente


    const isGerente = funcionarioCargo === 'Gerente';
    if (!isGerente) {
        btnAprovar.style.display = 'none';
    }

    
    // CARREGAR HISTÓRICO AO ABRIR A PÁGINA
     
    
    function carregarAfastamentos() {

    // gerente vê todos, funcionário vê só os seus
        const url = isGerente
            ? `http://localhost:8080/api/afastamento`
            : `http://localhost:8080/api/afastamento/funcionario/${parseInt(funcionarioId)}`;

        fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log("Primeiro afastamento:", data[0]);

            tbody.innerHTML = '';

            if (data.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center text-muted py-4">
                            <i>Nenhuma solicitação de afastamento encontrada.</i>
                        </td>
                    </tr>`;
                return;
            }

            data.forEach(afastamento => {
                const inicio = new Date(afastamento.dataInicio)
                    .toLocaleDateString("pt-BR");
                const fim = new Date(afastamento.dataFim)
                    .toLocaleDateString("pt-BR");

                const statusBadge = afastamento.aprovacao
                    ? `<span class="badge bg-success">Aprovado</span>`
                    : `<span class="badge bg-warning text-dark">Pendente</span>`;

                const tr = document.createElement('tr');
                tr.dataset.id = afastamento.id;
                tr.innerHTML = `
                    <td>${afastamento.funcionarioId ?? funcionarioId}</td>
                    <td>${afastamento.tipo}</td>
                    <td>${inicio}</td>
                    <td>${fim}</td>
                    <td>${statusBadge}</td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error('Erro ao carregar afastamentos:', error));
    
    
    }//fim da função carregarAfastamentos()

    carregarAfastamentos();


    // VALIDAÇÃO DE DATA — data final não pode
    // ser anterior à data inicial


    dataInicial.addEventListener('change', function () {
        dataFinal.min = this.value;
    });


    // SOLICITAR AFASTAMENTO


    btnSolicitar.addEventListener('click', function (e) {
        e.preventDefault();
        let valido = true;

        if (!tipoAfastamento.value || tipoAfastamento.value === 'Selecione...') {
            tipoAfastamento.classList.add('is-invalid');
            valido = false;
        } else {
            tipoAfastamento.classList.remove('is-invalid');
        }

        if (!dataInicial.value) {
            dataInicial.classList.add('is-invalid');
            valido = false;
        } else {
            dataInicial.classList.remove('is-invalid');
        }

        if (!dataFinal.value) {
            dataFinal.classList.add('is-invalid');
            valido = false;
        } else {
            dataFinal.classList.remove('is-invalid');
        }

        if (dataInicial.value && dataFinal.value) {
            if (new Date(dataFinal.value) < new Date(dataInicial.value)) {
                dataFinal.classList.add('is-invalid');
                alert('Data final deve ser maior que a data inicial');
                valido = false;
            }
        }

        if (!valido) return;


        // PAYLOAD — aprovacao começa false,
        // o gerente aprova depois


        const payload = {
            tipo:       tipoAfastamento.value,
            dataInicio: dataInicial.value,
            dataFim:    dataFinal.value,
            aprovacao:  false
        };


        fetch(`http://localhost:8080/api/afastamento?funcionarioId=${parseInt(funcionarioId)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })

        .then(response => {
            if (!response.ok) throw new Error('Erro ao solicitar afastamento');
            return response.json();
        })

        .then(data => {
            console.log('Afastamento salvo:', data);
            alert('Solicitação de afastamento enviada com sucesso!');

            // limpa os campos
            tipoAfastamento.value = 'Selecione...';
            dataInicial.value = '';
            dataFinal.value   = '';

            carregarAfastamentos(); // atualiza a tabela
        })

        .catch(error => {
            console.error('Erro:', error);
            alert('Não foi possível enviar a solicitação. Tente novamente.');
        });
    });


    // APROVAR — só gerente chega aqui
    // faz PUT atualizando aprovacao para true


    btnAprovar.addEventListener('click', function (e) {
        e.preventDefault();

        // pega o ID da linha selecionada na tabela
        const linhaSelecionada = tbody.querySelector('tr.table-active');
        if (!linhaSelecionada) {
            alert('Selecione um afastamento na tabela para aprovar');
            return;
        }

        const idAfastamento = linhaSelecionada.dataset.id;

        fetch(`http://localhost:8080/api/afastamento/${idAfastamento}/aprovar`, {
            method: 'PUT'
        })

        .then(response => {
            if (!response.ok) throw new Error('Erro ao aprovar');
            carregarAfastamentos();
        })

        .catch(error => {
            console.error('Erro ao aprovar:', error);
            alert('Não foi possível aprovar o afastamento.');
        });
    });
    

    // clicar na linha seleciona para aprovação
    tbody.addEventListener('click', function (e) {
        const tr = e.target.closest('tr');
        if (!tr) return;
        tbody.querySelectorAll('tr').forEach(r => r.classList.remove('table-active'));
        tr.classList.add('table-active');
    });

});