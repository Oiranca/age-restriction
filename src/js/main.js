const ticket = 'VIP';

const prices = {
    palomitas: 5,
    refresco: 3,
    combo: 7
};

const calculatePrice = (product, price) => {
    return {
        product,
        price
    };
};

const getSeat = () => {
    return ticket === 'VIP' ? 'A-1-123' : 'C-5-456';
};

const showMovieMessage = (movie) => {
    switch(movie) {
        case 'accion':
            return 'Has elegido una película de acción';
        case 'comedia':
            return 'Has elegido una película de comedia';
        case 'terror':
            return 'Has elegido una película de terror';
        default:
            return '';
    }
};

const verifyAge = (movie, age) => {
    if (movie === 'terror' && age < 18) {
        return {
            valid: false,
            message: 'Lo sentimos, debes tener 18 años o más para ver películas de terror'
        };
    }
    return { valid: true };
};

const showResult = (data) => {
    const result = document.getElementById('result');
    
    result.innerHTML = `
        <h2>Resumen de tu compra</h2>
        <p><strong>Película:</strong> ${data.movieMessage}</p>
        <p><strong>Tipo de boleto:</strong> ${data.ticketType}</p>
        <p><strong>Butaca:</strong> ${data.seat}</p>
        <p><strong>Producto:</strong> ${data.productName}</p>
        <p class="total-price">Precio total: ${data.totalPrice}€</p>
    `;
    
    result.className = 'result show';
};

const showError = (message) => {
    const result = document.getElementById('result');
    
    result.innerHTML = `
        <div class="error">
            <strong>Error:</strong> ${message}
        </div>
    `;
    
    result.className = 'result show';
};

document.getElementById('purchaseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const movie = document.getElementById('movie').value;
    const age = parseInt(document.getElementById('age').value);
    const selectedProduct = document.getElementById('product').value;
    
    const validation = verifyAge(movie, age);
    
    if (!validation.valid) {
        showError(validation.message);
        return;
    }
    
    const movieMessage = showMovieMessage(movie);
    console.log(movieMessage);
    
    const seat = getSeat();
    const ticketMessage = ticket === 'VIP' 
        ? `Tu boleto es VIP, Butaca ${seat}` 
        : `Tu boleto es Regular, Butaca ${seat}`;
    
    console.log(ticketMessage);
    
    const purchase = calculatePrice(selectedProduct, prices[selectedProduct]);
    
    const productName = selectedProduct.charAt(0).toUpperCase() + selectedProduct.slice(1);
    
    showResult({
        movieMessage,
        ticketType: ticket,
        seat,
        productName,
        totalPrice: purchase.price
    });
});
