document.addEventListener("DOMContentLoaded", function () {

    // PROTEÇÃO DA PÁGINA

    const funcionarioId    = sessionStorage.getItem("funcionarioId");
    const funcionarioCargo = sessionStorage.getItem("funcionarioCargo");

    if (!funcionarioId) {
        window.location.href = "login.html";
        return;
    }

    const textarea     = document.getElementById("registroAcao");
    const btnRegistrar = document.querySelector(".btn-registra");
    const tbody        = document.getElementById("tabelaLogs");


    // CARREGAR HISTÓRICO AO ABRIR A PÁGINA


    function carregarLogs() {
        fetch(`http://localhost:8080/api/log/funcionario/${funcionarioId}`)
        .then(response => response.json())
        .then(data => {
            console.log("Primeiro log:", data[0]);

            tbody.innerHTML = "";

            if (data.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="4" class="text-center text-muted py-4">
                            <i>Você ainda não possui logs registrados.</i>
                        </td>
                    </tr>`;
                return;
            }

            data.forEach(log => {
                const dataFormatada = new Date(log.dataHora)
                    .toLocaleString("pt-BR", {
                        day:    "2-digit",
                        month:  "2-digit",
                        year:   "numeric",
                        hour:   "2-digit",
                        minute: "2-digit"
                    });

                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${funcionarioId}</td>
                    <td>${log.acaoFuncionario}</td>
                    <td>${dataFormatada}</td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error("Erro ao carregar logs:", error));
    }

    carregarLogs();


    // REGISTRAR NOVO LOG


    btnRegistrar.addEventListener("click", function (e) {
        e.preventDefault();

        const texto = textarea.value.trim();

        if (!texto) {
            textarea.classList.add("is-invalid");
            alert("Por favor, descreva a ação realizada");
            textarea.focus();
            return;
        }

        if (texto.length < 10) {
            textarea.classList.add("is-invalid");
            alert("A descrição deve ter pelo menos 10 caracteres");
            return;
        }

        textarea.classList.remove("is-invalid");
        textarea.classList.add("is-valid");

        const payload = {
            acaoFuncionario: texto 
        };

        fetch(`http://localhost:8080/api/log?funcionarioId=${funcionarioId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (!response.ok) throw new Error("Erro ao registrar log");
            return response.json();
        })
        .then(data => {
            console.log("Log salvo:", data);
            alert("Log registrado com sucesso!");
            textarea.value = "";
            textarea.classList.remove("is-valid");
            carregarLogs(); // atualiza a tabela após salvar
        })
        .catch(error => {
            console.error("Erro:", error);
            alert("Não foi possível registrar o log. Tente novamente.");
        });
    });

});