// -> adicionar item no carrinho
async function addItem(userCart, item) {
    userCart.push(item);
}

// -> deletar item do carrinho (remove pelo nome)
async function deleteItem(userCart, name) {
    const index = userCart.findIndex(item => item.name === name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// -> remover um item - diminui a quantidade de um item
async function removeItem(userCart, index) {
    if (userCart[index]) {
        if (userCart[index].quantity > 1) {
            userCart[index].quantity -= 1;
        } else {
            userCart.splice(index, 1);
        }
    }
}

// -> calcular o total do carrinho
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    console.log("Total do carrinho:", result);
    return result;
}
