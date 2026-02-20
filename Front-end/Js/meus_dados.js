document.addEventListener('DOMContentLoaded', function () {

    
    // PROTEÇÃO DA PÁGINA


    const funcionarioId = sessionStorage.getItem('funcionarioId');
    if (!funcionarioId) {
        window.location.href = 'login.html';
        return;
    }


    // BUSCA O FUNCIONÁRIO PELO ID DA SESSÃO
    // GET /api/funcionario/{id}

    fetch(`http://localhost:8080/api/funcionario/${funcionarioId}`)
    .then(response => {
        if (!response.ok) throw new Error('Funcionário não encontrado');
        return response.json();
    })
    .then(data => {
        console.log('Funcionário:', data);

        document.getElementById('nome').textContent     = data.nome;
        document.getElementById('rg').textContent       = data.rg;
        document.getElementById('telefone').textContent = data.telefone;
        document.getElementById('email').textContent    = data.email;
        document.getElementById('cpf').textContent      = data.cpf;
        document.getElementById('endereco').textContent = data.endereco;

        // Data de nascimento — formata de yyyy-MM-dd para dd/MM/yyyy
        const [ano, mes, dia] = data.dataNasc.split('-');
        document.getElementById('dataNasc').textContent = `${dia}/${mes}/${ano}`;

        document.getElementById('cargo').textContent = data.cargo.cargo;
    })
    .catch(error => {
        console.error('Erro ao carregar dados:', error);
        alert('Não foi possível carregar seus dados.');
    });

});