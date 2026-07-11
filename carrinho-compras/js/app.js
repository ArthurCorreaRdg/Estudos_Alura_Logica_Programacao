let totalGeral;
limpar()


function adicionar() {
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;
    let valor = quantidade * valorUnitario;

    if (quantidade > 0){
        let listaCarrinho = document.getElementById('lista-produtos');
        listaCarrinho.innerHTML += `<section class="carrinho__produtos__produto">
                <span class="texto-azul">${quantidade}</span> ${nomeProduto} <span class="texto-azul">R$${valor}</span>
            </section>`;

        totalGeral += valor;

        let campoTotal = document.getElementById('valor-total');
        campoTotal.textContent = `R$${totalGeral}`

        document.getElementById('quantidade').value = 0;
    } else {
        alert(`Ajuste a quantidade de ${nomeProduto}antes de adicioná-lo.`)
    }
}

function limpar() {
    totalGeral = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').innerHTML = `R$${totalGeral}`;
}