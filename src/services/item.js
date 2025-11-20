// Funçao desse arquivo é apenas criar um item e já calcular o seu subtotal

async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => { 
            return (quantity * price) 
        }
    }
}

export default createItem;