const GridProdutos = document.getElementsByClassName('products-grid')[0]
const produtos = [
    {
        id: 1,
        name: "Chá Herbal Premium",
        description: "Uma mistura artesanal de ervas calmantes para restaurar seu equilíbrio diário.",
        valor: 45.90,
        tag: "Orgânico"
    },
    {
        id: 2,
        name: "Whey Protein Isolate",
        description: "Pureza máxima e absorção rápida para sua recuperação muscular e performance.",
        valor: 189.90,
        tag: "Puro"
    },
    {
        id: 3,
        name: "Multivitamínico Vitality",
        description: "Fórmula completa com Vitaminas C, D3 e Zinco para fortalecer sua imunidade.",
        valor: 79.90,
        tag: "Bem-estar"
    },
]

GridProdutos.innerHTML = ''

produtos.forEach((prod) => {
    // 1. Formata o valor dinamicamente para Real (BRL)
    const valorFormatado = prod.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

    // 2. Monta o HTML do produto usando as propriedades do objeto 'prod'
    const HTMLproduto = `
        <div class="product">
            <img src="assets/produto${prod.id}.png" alt="${prod.name}">
            <div class="product-info">
                <h3>${prod.name}</h3>
                <p>${prod.description}</p>
                <div class="price">
                    <h4>${valorFormatado}</h4> 
                    <p>${prod.tag}</p>
                </div>
                <div class="container-button">
                    <button><i class="bx bx-cart-alt"></i> Comprar pelo WhatsApp</button>
                </div>
            </div>
        </div>
    `

    // 3. Usa o operator += para ADICIONAR cada produto ao grid
    GridProdutos.innerHTML += HTMLproduto
})