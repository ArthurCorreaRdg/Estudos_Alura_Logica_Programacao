function comprar(){    
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = Number(document.getElementById('qtd').value);

    if (quantidade <= 0) {
        alert('Informe uma quantidade válida.');
        return;
    }

    validarCompra(tipoIngresso, quantidade);
}

function validarCompra(tipoIngresso, quantidade){
    let quantidadeTipo = parseInt(document.getElementById(`qtd-${tipoIngresso}`).textContent);

    if (quantidadeTipo >= quantidade){
        quantidadeTipo -= quantidade;
        document.getElementById(`qtd-${tipoIngresso}`).textContent = quantidadeTipo;
    }else {
        alert(`A quantidade de ${quantidade} ingressos, não está disponível.`)
    };
}