document.addEventListener('DOMContentLoaded', () => {
    const aprovacao = document.getElementById('aprovacao');
    const contrato = document.getElementById('contrato');
    const comprovante = document.getElementById('comprovante');
    const termo = document.getElementById('termo');
    const declaracao = document.getElementById('declaracao');
    const ordem = document.getElementById('ordem');
    const garantia = document.getElementById('garantia');
    const confirmacao = document.getElementById('confirmacao');

    // Guarda o título original da página
    const tituloOriginal = document.title;

    function configurarTitulo(campoId, gerarTitulo) {
        const campo = document.getElementById(campoId);
        if (!campo) return;

        function atualizarTitulo() {
            if (confirmacao && confirmacao.checked) {
                document.title = gerarTitulo(campo.value);
            } else {
                document.title = tituloOriginal;
            }
        }

        campo.addEventListener('input', atualizarTitulo);

        if (confirmacao) {
            confirmacao.addEventListener('change', atualizarTitulo);
        }

        atualizarTitulo();
    }

    if (aprovacao) {
        configurarTitulo(
            'i-cnpj',
            cnpj => `Banco SICREDI - Aprovação [${cnpj}]`
        );
    } else if (contrato) {
        configurarTitulo(
            'i-razao',
            razao => `Contrato de Crédito [BANCO SICREDI] - ${razao}`
        );
    } else if (comprovante) {
        configurarTitulo(
            'i-cpfcnpj',
            cpfcnpj => `Comprovante - ${cpfcnpj}`
        );
    } else if (termo) {
        configurarTitulo(
            'i-razao',
            razao => `Termo de Responsabilidade [BANCO SICREDI] - ${razao}`
        );
    } else if (declaracao) {
        configurarTitulo(
            'i-razao',
            razao => `Declaração de Quitação de Pendência [BANCO SICREDI e BACEN] - ${razao}`
        );
    } else if (ordem) {
        configurarTitulo(
            'i-razao',
            razao => `Ordem de Pagamento [BANCO SICREDI] - ${razao}`
        );
    } else if (garantia) {
        configurarTitulo(
            'i-cliente',
            cliente => `Garantia de Liberação [BANCO SICREDI] - ${cliente}`
        );
    }
});
