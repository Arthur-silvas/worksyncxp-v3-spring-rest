document.addEventListener("DOMContentLoaded", function () {


    // PROTEÇÃO DA PÁGINA


    const funcionarioId    = sessionStorage.getItem("funcionarioId");
    const funcionarioCargo = sessionStorage.getItem("funcionarioCargo");

    if (!funcionarioId) {
        window.location.href = "login.html";
        return;
    }

    const horaEntrada    = document.getElementById("horaEntrada");
    const horaSaida      = document.getElementById("horaSaida");
    const horaTrabalhada = document.getElementById("horaTrabalhada");
    const btnFinalizar   = document.querySelector(".btn-light");


    // REGISTRAR PONTO


    btnFinalizar.addEventListener("click", function (e) {
        e.preventDefault();

        if (!horaEntrada.value) {
            alert("Por favor, informe o horário de entrada");
            horaEntrada.focus();
            return;
        }

        if (!horaSaida.value) {
            alert("Por favor, informe o horário de saída");
            horaSaida.focus();
            return;
        }

        const payload = {
            dataRegistro: new Date().toISOString().split("T")[0], // data atual yyyy-MM-dd
            horaEntrada:  horaEntrada.value + ":00",              // "08:00" -> "08:00:00"
            horaSaida:    horaSaida.value   + ":00"
        };


        fetch(`http://localhost:8080/api/ponto?funcionarioId=${parseInt(funcionarioId)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })

        .then(response => {
            if (!response.ok) throw new Error("Erro ao registrar ponto");
            return response.json();
        })
        
        .then(data => {
            console.log("Ponto salvo:", data);

            // exibe o que o back-end calculou no campo horaTrabalhada
            horaTrabalhada.value = data.tempoCorrido;
            alert(`Ponto registrado! Horas extras: ${data.horasExtra}`);

            horaEntrada.value = "";
            horaSaida.value   = "";
        })
        .catch(error => {
            console.error("Erro:", error);
            alert("Erro: " + error.message);
        });
    });
});