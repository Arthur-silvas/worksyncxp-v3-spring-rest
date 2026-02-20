document.addEventListener("DOMContentLoaded", function () {


  // PROTEÇÃO DA PÁGINA


  const funcionarioId = sessionStorage.getItem("funcionarioId");
  const funcionarioCargo = sessionStorage.getItem("funcionarioCargo");

  if (!funcionarioId) {
    window.location.href = "login.html";
    return;
  }

  const form = document.querySelector("form");
  const assunto = document.getElementById("assunto");
  const ocorrencia = document.getElementById("ocorrencia");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valido = true;


    // Validações — sem alterações
    if (!assunto.value.trim() || assunto.value.length < 3) {
      assunto.classList.add("is-invalid");
      valido = false;
    } else {
      assunto.classList.remove("is-invalid");
      assunto.classList.add("is-valid");
    }
    

    if (!ocorrencia.value.trim() || ocorrencia.value.length < 20) {
      ocorrencia.classList.add("is-invalid");
      alert("A descrição da ocorrência deve ter pelo menos 20 caracteres");
      valido = false;
    } else {
      ocorrencia.classList.remove("is-invalid");
      ocorrencia.classList.add("is-valid");
    }

    if (!valido) return;


    // PAYLOAD — funcionarioId vem da sessão,
    // data_geracao o back-end gera, não enviamos



    const payload = {
      descricao:
        "Assunto: " +
        assunto.value.trim() +
        "\n\nOcorrência: " +
        ocorrencia.value.trim(),
    };

    fetch(
      `http://localhost:8080/api/relatorio?funcionarioId=${funcionarioId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    )
      .then((response) => {
        if (!response.ok) throw new Error("Erro ao registrar relatório");
        return response.json();
      })
      .then((data) => {
        console.log("Relatório salvo:", data);
        alert("Relatório registrado com sucesso!");
        form.reset();
        assunto.classList.remove("is-valid");
        ocorrencia.classList.remove("is-valid");
        carregarRelatorios();
      })
      .catch((error) => {
        console.error("Erro:", error);
        alert("Não foi possível registrar o relatório. Tente novamente.");
      });
  });


  function carregarRelatorios() {
    // usa o endpoint filtrado passando o ID da sessão
    fetch(`http://localhost:8080/api/relatorio/funcionario/${funcionarioId}`)
      .then((response) => response.json())
      .then((data) => {
        console.log("Primeiro relatório:", data[0]);

        const tbody = document.getElementById("tabelaRelatorios");
        tbody.innerHTML = "";

        if (data.length === 0) {
          tbody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center text-muted py-3">Nenhum relatório registrado</td>
                </tr>`;
          return;
        }

        data.forEach((relatorio) => {
          const dataFormatada = new Date(relatorio.dataGeracao)
            .toLocaleString("pt-BR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });

          const tr = document.createElement("tr");
          tr.innerHTML = `
                <td>${funcionarioId}</td>
                <td>${relatorio.descricao}</td>
                <td>${dataFormatada}</td>
            `;
          tbody.appendChild(tr);
        });
      })
      .catch((error) => console.error("Erro ao carregar relatórios:", error));
  }

  carregarRelatorios();
});
