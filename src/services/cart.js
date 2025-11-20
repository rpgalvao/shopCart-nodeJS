// precisamos definir o que um carrinho pode fazer

// -> adicionar um item
async function addItem(userCart, item) {
    userCart.push(item);
}

// -> listar os itens do carrinho
async function displayCart(userChart) {
    console.log(`\n🛒 The content of your cart is:`);
    userChart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} | ${item.quantity}x | ${item.price} | Subtotal: R$ ${item.subtotal()}`);
    });
}
// -> excluir um item
async function deleteItem(userCart, itemName) {
    const index = userCart.findIndex((item) => itemName === item.name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// -> remover uma unidade de um item no carrinho
async function removeItem(userCart, item) {
    // encontrar o indice do array do item informado
    let indexFound = userCart.findIndex((prod) => prod.name === item.name);
    
    // se deu erro na busca do indice, avisa o usuário e interrompe o script
    if (indexFound === -1) {
        console.log("Item não encontrado");
        return;
    }

    /* se encontrou o índice, verifica se a quantidade naquele índice é maior do que 1 unidade. 
    Se for, diminui uma unidade */
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    /* se encontrou o índice, verifica se a quantidade naquele índice é igual a 1 unidade. 
    Se for, deletar o item do carrinho */
    if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
    }
}

// -> remover uma quantidade de um item pelo index
/* async function removeItem(userCart, index) {
    let deleteIndex = index - 1;
    if (index >= 0 && index < userCart.length) {
        userCart.splice(deleteIndex, 1);
    }
}
 */
// -> calcular o total do carrinho
async function calculateTotal(userCart) {
    console.log("\n💰 The total of your purchase is:");
    let result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`R$ ${result.toFixed(2)}`);
}

export {
    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    displayCart
}