document.addEventListener('DOMContentLoaded', function () {
    const elementosTexto = [
        { class: 'banco-cnpj', texto: '01.181.521/0001-55' },

        { class: 'banco-nome', texto: 'Banco Cooperativo Sicredi' },
        { class: 'banco-nome-ALT', texto: 'Banco Cooperativo Sicredi' },

        { class: 'banco-nomeCAPS', texto: 'BANCO COOPERATIVO SICREDI' },
        { class: 'banco-nomeCAPS-ALT', texto: 'BANCO COOPERATIVO SICREDI' },

        { class: 'banco-razaosocial', texto: 'Banco Cooperativo Sicredi S.A.' },
        { class: 'banco-razaosocialCAPS', texto: 'BANCO COOPERATIVO SICREDI S.A.' },
        
        { class: 'banco-comprovante', texto: 'BCO COOPERATIVO SICREDI S.A.' },
        { class: 'banco-agencia', texto: '0001' },
        { class: 'banco-conta', texto: '19172482-7' },

        { class: 'banco-logradouro', texto: 'Avenida Assis Brasil' },
        { class: 'banco-numero', texto: '3940' },
        { class: 'banco-bairro', texto: 'São Sebastião' },
        { class: 'banco-cidade', texto: 'Porto Alegre' },
        { class: 'banco-estado', texto: 'Rio Grande do Sul' },
        { class: 'banco-uf', texto: 'RS' },
        { class: 'banco-cep', texto: '91060-900' },

        { class: 'banco-diretor', texto: 'Celso Ronaldo Raguzzoni' },
    ];

    elementosTexto.forEach(item => {
        const elementos = document.querySelectorAll(`.${item.class}`);
        elementos.forEach(el => {
            el.dataset.originalText = el.textContent;
            el.textContent = item.texto;
        });
    });
});