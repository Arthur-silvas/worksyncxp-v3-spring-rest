document.addEventListener('DOMContentLoaded', function() {


    // PROTEÇÃO DA PÁGINA

    const funcionarioId    = sessionStorage.getItem('funcionarioId');
    const funcionarioCargo = sessionStorage.getItem('funcionarioCargo');

    if (!funcionarioId) {
        window.location.href = 'login.html';
        return;
    }


    const form           = document.querySelector('form');
    const inputPesquisa  = document.getElementById('pesquisaCargo');
    const tbody          = document.getElementById('tabelaCargos');


    form.addEventListener('submit', function(e) {
        e.preventDefault(); //Impede recarregamento da página
        
        const termo = inputPesquisa.value.trim();
        

        if (!termo) {
            inputPesquisa.classList.add('is-invalid');
            alert('Digite um cargo para pesquisar');
            return;
        }


        inputPesquisa.classList.remove('is-invalid');
        

        //PESQUISA NO BACK-END


        fetch(`http://localhost:8080/api/cargo/pesquisar?termo=${encodeURIComponent(termo)}`)

        //Verificar status HTTP
        .then(response => {
            if(!response.ok){
                throw new Error('Nenhum cargo encontrado: ' + response.status);
            }
            return response.json(); 
        })


        .then(data => {
            console.log('Resultado da pesquisa:', data);
            
            tbody.innerHTML = '';
            
            if(data.length === 0){
                tbody.innerHTML = `
                    <tr>
                        <td colspan="3" class="text-center">Nenhum cargo encontrado para "${termo}"</td>
                    </tr> `; 
            return; 
            }


            data.forEach(cargo => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${cargo.id}</td>
                    <td>${cargo.cargo}</td>
                    <td>${cargo.funcao}</td>
                    <td>${cargo.nivelAcesso}</td>
                `;
                tbody.appendChild(tr); 
            });

        })

        .catch(error => {
        console.error('Erro na pesquisa:', error);
        alert('Não foi possível realizar a pesquisa. Tente novamente.');
        });

    });

    
    function carregarTodos() {
        fetch('http://localhost:8080/api/cargo')
        .then(response => response.json())
        .then(data => {
            tbody.innerHTML = '';
            data.forEach(cargo => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${cargo.id}</td>
                    <td>${cargo.cargo}</td>
                    <td>${cargo.funcao}</td>
                    <td>${cargo.nivelAcesso}</td>
                    `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error('Erro ao carregar cargos:', error));
    }

    carregarTodos();

});