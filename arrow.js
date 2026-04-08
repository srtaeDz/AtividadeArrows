// esperar o HTML carregar completamente
document.addEventListener("DOMContentLoaded", () => {

    // preços
    const precoGasolina = 6.69;
    const precoEtanol = 5.85;
    const precoDiesel = 6.10;

    // formatar moeda
    const formatarMoeda = (valor) => {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    };

    // função principal
    const atualizarValor = (event) => {
        if (event) event.preventDefault();

        const tipo = document.getElementById("combustivel").value;
        const litrosInput = document.getElementById("litros").value;
        const litros = parseFloat(litrosInput);

        // validações
        if (tipo === "" || litrosInput === "") {
            alert("Preencha todos os campos!");
            return;
        }

        if (isNaN(litros) || litros <= 0) {
            alert("Digite um valor válido!");
            return;
        }

        let precoPorLitro;

        switch (tipo) {
            case "gasolina":
                precoPorLitro = precoGasolina;
                break;
            case "etanol":
                precoPorLitro = precoEtanol;
                break;
            case "diesel":
                precoPorLitro = precoDiesel;
                break;
            default:
                alert("Escolha um combustível!");
                return;
        }

        const total = precoPorLitro * litros;
        document.getElementById("resultado").textContent = formatarMoeda(total);
    };

    // eventos (AGORA FUNCIONA 100%)
    document.getElementById("formCombustivel")
        .addEventListener("submit", atualizarValor);

    document.getElementById("combustivel")
        .addEventListener("change", atualizarValor);

    document.getElementById("litros")
        .addEventListener("input", atualizarValor);

});