// script.js

// Seleções principais
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');
const cartBtn = document.getElementById('cart-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const checkoutBtn = document.getElementById('checkout-btn');

const addressInput = document.getElementById('address');
const addressWarn = document.getElementById('address-warn');

// Variável para armazenar o carrinho
let cart = [];

// Atualiza visual do carrinho no rodapé (contagem e valor total)
function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.quantity * item.price, 0);
  
  cartCountSpan.textContent = totalItems;
  cartTotalSpan.textContent = totalPrice.toFixed(2);
}

// Atualiza a lista de itens no modal do carrinho
function renderCartItems() {
  cartItemsContainer.innerHTML = ''; // limpa tudo

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'flex justify-between mb-2 items-center';

    div.innerHTML = `
      <div>
        <p><strong>${item.name}</strong> x ${item.quantity}</p>
        <p>R$ ${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div>
        <button class="remove-item-btn bg-red-500 text-white px-2 rounded" data-name="${item.name}">X</button>
      </div>
    `;

    cartItemsContainer.appendChild(div);
  });

  // Adiciona event listener para remover itens
  document.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const name = e.target.getAttribute('data-name');
      removeItemFromCart(name);
    });
  });
}

// Remove um item do carrinho
function removeItemFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartUI();
  renderCartItems();
}

// Adiciona item ao carrinho
function addItemToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ name, price: parseFloat(price), quantity: 1 });
  }
  updateCartUI();
  renderCartItems();
}

// Abre o modal do carrinho
function openCart() {
  renderCartItems();
  cartModal.classList.remove('hidden');
}

// Fecha o modal do carrinho
function closeCart() {
  cartModal.classList.add('hidden');
  addressWarn.classList.add('hidden');
}

// Envia pedido para WhatsApp
function sendOrderToWhatsApp() {
  if (!addressInput.value.trim()) {
    addressWarn.classList.remove('hidden');
    return;
  } else {
    addressWarn.classList.add('hidden');
  }

  // Selecionar forma de pagamento
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
  if (!paymentMethod) {
    alert('Por favor, selecione a forma de pagamento!');
    return;
  }

  let message = '🛒 *Pedido - CHURRA$GUER*\n\n';
  cart.forEach(item => {
    message += `- ${item.name} x${item.quantity} = R$ ${(item.price * item.quantity).toFixed(2)}\n`;
  });
  message += `\n*Total:* R$ ${cart.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2)}\n`;
  message += `*Endereço:* ${addressInput.value.trim()}\n`;
  message += `*Pagamento:* ${paymentMethod.value}\n\n`;
  message += 'Por favor, confirmar o pedido.';

  const encodedMessage = encodeURIComponent(message);

  // Número do WhatsApp (coloque o seu número aqui, com código do país e sem espaços)
  const whatsappNumber = '5592999999999'; 

  const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  window.open(url, '_blank');

  // Limpar carrinho e fechar modal após enviar
  cart = [];
  updateCartUI();
  closeCart();
}

// Adiciona event listeners aos botões
addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    addItemToCart(btn.dataset.name, btn.dataset.price);
  });
});

cartBtn.addEventListener('click', openCart);
closeModalBtn.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', sendOrderToWhatsApp);

// Limpar carrinho se modal for fechado (opcional)
// Aqui já feito no closeCart mas se quiser limpar em cancelamento específico pode criar botão cancelar

