document.addEventListener('DOMContentLoaded', function () {


    // PROTEÇÃO DA PÁGINA + CONTROLE DE ACESSO
    

    const funcionarioId    = sessionStorage.getItem('funcionarioId');
    const funcionarioCargo = sessionStorage.getItem('funcionarioCargo');

    if (!funcionarioId) {
        window.location.href = 'login.html';
        return;
    }


    // Apenas gerente vê os botões de excluir e atualizar
    // Se não for gerente, esconde antes de renderizar qualquer coisa


    const btnAtualizar   = document.getElementById('btnAtualizar');
    const btnExcluir     = document.getElementById('btnExcluir');
    const btnNovoCadastro = document.getElementById('btnNovoCadastro');

    const isGerente = funcionarioCargo === 'Gerente';

    if (!isGerente) {
        btnAtualizar.style.display  = 'none';
        btnExcluir.style.display    = 'none';
        btnNovoCadastro.style.display = 'none';
    }

    // REFERÊNCIAS

    const inputPesquisa = document.getElementById('pesquisaFuncionario');
    const btnPesquisar  = document.querySelector('.btn-dark');
    const tbody         = document.getElementById('tabelaFuncionarios');

    // Variável para guardar o ID do funcionário
    // selecionado na tabela para excluir ou editar
    let idSelecionado = null;


    // CARREGAR TODOS AO ABRIR A PÁGINA


    function carregarTodos() {
        fetch('http://localhost:8080/api/funcionario')
        .then(response => response.json())
        .then(data => {
            console.log('Primeiro funcionário:', data[0]);
            tbody.innerHTML = '';
            data.forEach(func => {
                const tr = document.createElement('tr');
                // marca a linha com o ID para saber qual foi clicada
                tr.dataset.id = func.id;
                tr.innerHTML = `
                    <td>${func.nome}</td>
                    <td>${func.email}</td>
                    <td>${func.telefone}</td>
                    <td>${func.cargo.cargo}</td>
                `;
                // clicar na linha seleciona o funcionário
                tr.addEventListener('click', function () {
                    // remove destaque de linha anterior
                    document.querySelectorAll('tbody tr').forEach(r => r.classList.remove('table-active'));
                    tr.classList.add('table-active');
                    idSelecionado = func.id;
                });
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error('Erro ao carregar funcionários:', error));
    }

    carregarTodos();


    // PESQUISA
  

    btnPesquisar.addEventListener('click', function (e) {
        e.preventDefault();

        const termo = inputPesquisa.value.trim();
        if (!termo) {
            alert('Digite um termo para pesquisar');
            inputPesquisa.focus();
            return;
        }

        fetch(`http://localhost:8080/api/funcionario/pesquisar?termo=${encodeURIComponent(termo)}`)
        .then(response => {
            if (!response.ok) throw new Error('Nenhum resultado');
            return response.json();
        })

        .then(data => {
            tbody.innerHTML = '';
            if (data.length === 0) {
                tbody.innerHTML = `<tr><td colspan="3" class="text-center">Nenhum funcionário encontrado</td></tr>`;
                return;
            }
            data.forEach(func => {
                const tr = document.createElement('tr');
                tr.dataset.id = func.id;
                tr.innerHTML = `
                    <td>${func.nome}</td>
                    <td>${func.email}</td>
                    <td>${func.telefone}</td>
                    <td>${func.cargo.cargo}</td>
                `;
                tr.addEventListener('click', function () {
                    document.querySelectorAll('tbody tr').forEach(r => r.classList.remove('table-active'));
                    tr.classList.add('table-active');
                    idSelecionado = func.id;
                });
                tbody.appendChild(tr);
            });
        })
        .catch(error => {
            console.error('Erro na pesquisa:', error);
            alert('Não foi possível realizar a pesquisa.');
        });
    });


    // EXCLUIR — só chega aqui se for gerente
    // pois o botão está escondido para os demais
   

    btnExcluir.addEventListener('click', function (e) {
        e.preventDefault();

        if (!idSelecionado) {
            alert('Selecione um funcionário na tabela primeiro');
            return;
        }


        if (idSelecionado === parseInt(funcionarioId)) {
        alert('Você não pode excluir seu próprio cadastro.');
        return;
        }


        if (!confirm('Tem certeza que deseja excluir este funcionário?')) return;


        fetch(`http://localhost:8080/api/funcionario/${idSelecionado}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) throw new Error('Erro ao excluir');
            idSelecionado = null;
            carregarTodos(); // recarrega a tabela
        })
        .catch(error => {
            console.error('Erro ao excluir:', error);
            alert('Não foi possível excluir o funcionário.');
        });
    });

    
    // ATUALIZAR — redireciona para tela de edição
    // passando o ID selecionado como parâmetro na URL
    
    
    btnAtualizar.addEventListener('click', function (e) {
        e.preventDefault();

        if (!idSelecionado) {
            alert('Selecione um funcionário na tabela primeiro');
            return;
        }

        // a tela de edição pega o ID da URL para carregar os dados
        window.location.href = `cadastro.html?id=${idSelecionado}`;
    });

    btnNovoCadastro.addEventListener('click', function (e) { 
        e.preventDefault(); 

        window.location.href = 'cadastro.html';
    
    }); 

});s