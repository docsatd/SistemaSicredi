document.addEventListener("DOMContentLoaded", function () {

    function gerarNumero(digitos) {
        let num = "";
        for (let i = 0; i < digitos; i++) {
            num += Math.floor(Math.random() * 10);
        }
        return num;
    }

    function gerarCodigoSeguranca() {

        const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numeros = "0123456789";

        let caracteres = [];

        // 3 letras obrigatórias
        for (let i = 0; i < 3; i++) {
            caracteres.push(letras[Math.floor(Math.random() * letras.length)]);
        }

        // 6 números
        for (let i = 0; i < 6; i++) {
            caracteres.push(numeros[Math.floor(Math.random() * numeros.length)]);
        }

        // embaralhar
        caracteres.sort(() => Math.random() - 0.5);

        // juntar
        let codigo = caracteres.join("");

        // formatar XXX-XXX-XXX
        return codigo.match(/.{1,3}/g).join("-");
    }

    function formatarData(data) {
        const dia = String(data.getDate()).padStart(2, "0");
        const mes = String(data.getMonth() + 1).padStart(2, "0");
        const ano = data.getFullYear();
        return `${dia}/${mes}/${ano}`;
    }

    function converterInputData(valor) {

        if (!valor) return null;

        const partes = valor.split("-");
        if (partes.length !== 3) return null;

        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    const seloNumero = document.getElementById("selo-numero");
    const seloSeguranca = document.getElementById("selo-seguranca");
    const seloData = document.getElementById("selo-data");
    const inputData = document.getElementById("i-data");

    if (seloNumero) {
        seloNumero.textContent = gerarNumero(5);
    }

    if (seloSeguranca) {
        seloSeguranca.textContent = gerarCodigoSeguranca();
    }

    function atualizarData() {

        if (!seloData) return;

        if (inputData && inputData.value) {

            const dataConvertida = converterInputData(inputData.value);

            if (dataConvertida) {
                seloData.textContent = dataConvertida;
                return;
            }
        }

        const agora = new Date(
            new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" })
        );

        seloData.textContent = formatarData(agora);
    }

    atualizarData();

    if (inputData) {
        inputData.addEventListener("change", atualizarData);
        inputData.addEventListener("input", atualizarData);
    }

});