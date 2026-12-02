// Локальний стенд Swag Labs для прогонів без доступу до www.saucedemo.com.
// Розмітка, атрибути data-test, тексти помилок і дефекти problem_user
// відтворено за офіційним кодом github.com/saucelabs/sample-app-web.
// Запуск: node stand/server.mjs  (порт 3000), далі BASE_URL=http://localhost:3000
import http from 'node:http';

const PORT = Number(process.env.PORT ?? 3000);

const ITEMS = [
  { id: 0, name: 'Sauce Labs Bike Light', price: 9.99, desc: 'A red light isn\'t the desired state in testing but it sure helps when riding your bike at night.', img: 'bike-light.jpg' },
  { id: 1, name: 'Sauce Labs Bolt T-Shirt', price: 15.99, desc: 'Get your testing superhero on with the Sauce Labs bolt T-shirt.', img: 'bolt-shirt.jpg' },
  { id: 2, name: 'Sauce Labs Onesie', price: 7.99, desc: 'Rib snap infant onesie for the junior automation engineer in development.', img: 'onesie.jpg' },
  { id: 3, name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99, desc: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard.', img: 'red-tshirt.jpg' },
  { id: 4, name: 'Sauce Labs Backpack', price: 29.99, desc: 'carry.allTheThings() with the sleek, streamlined Sly Pack.', img: 'backpack.jpg' },
  { id: 5, name: 'Sauce Labs Fleece Jacket', price: 49.99, desc: 'It\'s not every day that you come across a midweight quarter-zip fleece jacket.', img: 'fleece.jpg' },
];

// Клієнтський код, спільний для всіх сторінок
const CLIENT = String.raw`
const ITEMS = ${JSON.stringify(ITEMS)};
const USERS = ['standard_user','locked_out_user','problem_user','performance_glitch_user','error_user','visual_user'];
const getUser = () => (document.cookie.match(/(?:^|; )session-username=([^;]*)/) || [])[1];
const isProblem = () => getUser() === 'problem_user';
const cart = () => JSON.parse(localStorage.getItem('cart-contents') || '[]');
const saveCart = (c) => localStorage.setItem('cart-contents', JSON.stringify(c));
const slug = (s) => s.replace(/\s+/g, '-').toLowerCase();
const $ = (s) => document.querySelector(s);
function header(title, right = '') {
  const n = cart().length;
  return '<div class="header_container" data-test="header-container">'
    + '<div class="primary_header" data-test="primary-header">'
    + '<div class="app_logo">Swag Labs</div>'
    + '<div class="shopping_cart_container"><a class="shopping_cart_link" data-test="shopping-cart-link" href="/cart.html">'
    + (n ? '<span class="shopping_cart_badge" data-test="shopping-cart-badge">' + n + '</span>' : '')
    + '</a></div></div>'
    + '<div class="header_secondary_container" data-test="secondary-header"><span class="title" data-test="title">' + title + '</span>' + right + '</div></div>';
}
function refreshBadge() {
  const link = $('.shopping_cart_link'); const n = cart().length;
  link.innerHTML = n ? '<span class="shopping_cart_badge" data-test="shopping-cart-badge">' + n + '</span>' : '';
}
function requireLogin(path) {
  if (!getUser()) {
    location.href = '/?denied=' + encodeURIComponent(path);
    return false;
  }
  return true;
}
`;

const page = (title, body) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Swag Labs</title>
<style>body{font-family:sans-serif;margin:0}.primary_header{display:flex;justify-content:space-between;padding:12px;background:#eee}
.inventory_list{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:12px}.inventory_item,.cart_item{border:1px solid #ddd;padding:8px}
.shopping_cart_link{display:inline-block;min-width:24px;min-height:24px;background:#ccc}.error-message-container{min-height:20px}</style>
</head><body><div id="root"></div><script>${CLIENT}</script><script>${body}</script></body></html>`;

const PAGES = {
  '/': `
const denied = new URLSearchParams(location.search).get('denied');
document.getElementById('root').innerHTML =
  '<div class="login_wrapper" data-test="login-container" role="main"><div class="login_logo">Swag Labs</div>'
  + '<form id="login">'
  + '<input class="input_error form_input" placeholder="Username" type="text" data-test="username" id="user-name" name="user-name" autocorrect="off" autocapitalize="none">'
  + '<input class="input_error form_input" placeholder="Password" type="password" data-test="password" id="password" name="password" autocorrect="off" autocapitalize="none">'
  + '<div class="error-message-container"></div>'
  + '<input type="submit" class="submit-button btn_action" data-test="login-button" id="login-button" name="login-button" value="Login">'
  + '</form></div>';
const showError = (msg) => { $('.error-message-container').innerHTML = '<h3 data-test="error" role="alert">Epic sadface: ' + msg + '</h3>'; };
if (denied) showError("You can only access '" + denied + "' when you are logged in.");
$('#login').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = $('#user-name').value, p = $('#password').value;
  if (!u) return showError('Username is required');
  if (!p) return showError('Password is required');
  if (u === 'locked_out_user' && p === 'secret_sauce') return showError('Sorry, this user has been locked out.');
  if (p !== 'secret_sauce' || !USERS.includes(u)) return showError('Username and password do not match any user in this service');
  document.cookie = 'session-username=' + u + '; path=/; max-age=600';
  location.href = '/inventory.html';
});`,

  '/inventory.html': `
if (requireLogin('/inventory.html')) {
  let list = ITEMS.slice().sort((a, b) => a.name.localeCompare(b.name));
  const sorters = {
    az: (a, b) => a.name.localeCompare(b.name), za: (a, b) => b.name.localeCompare(a.name),
    lohi: (a, b) => a.price - b.price, hilo: (a, b) => b.price - a.price,
  };
  const select = '<span class="select_container"><select class="product_sort_container" data-test="product-sort-container" aria-label="Sort products">'
    + '<option value="az">Name (A to Z)</option><option value="za">Name (Z to A)</option>'
    + '<option value="lohi">Price (low to high)</option><option value="hilo">Price (high to low)</option></select></span>';
  document.getElementById('root').innerHTML = header('Products', select)
    + '<div id="inventory_container" class="inventory_container" data-test="inventory-container"><div class="inventory_list" data-test="inventory-list"></div></div>';
  function button(item) {
    const inCart = cart().includes(item.id);
    const label = inCart ? 'Remove' : 'Add to cart';
    return '<button class="btn btn_inventory" data-test="' + slug(label + '-' + item.name) + '" data-id="' + item.id + '">' + label + '</button>';
  }
  function render() {
    $('.inventory_list').innerHTML = list.map((item) =>
      '<div class="inventory_item" data-test="inventory-item">'
      + '<div class="inventory_item_img"><img alt="' + item.name + '" class="inventory_item_img" src="/static/' + (isProblem() ? 'sl-404.jpg' : item.img) + '" data-test="inventory-item-' + slug(item.name) + '-img"></div>'
      + '<div class="inventory_item_description" data-test="inventory-item-description">'
      + '<div class="inventory_item_name" data-test="inventory-item-name">' + item.name + '</div>'
      + '<div class="inventory_item_desc" data-test="inventory-item-desc">' + item.desc + '</div>'
      + '<div class="pricebar"><div class="inventory_item_price" data-test="inventory-item-price">$' + item.price + '</div>' + button(item) + '</div>'
      + '</div></div>').join('');
  }
  render();
  $('.inventory_list').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const id = Number(b.dataset.id); const c = cart();
    if (c.includes(id)) {
      if (isProblem() && id % 2 === 0) return;   // дефект problem_user: не видаляються товари з парним id
      saveCart(c.filter((x) => x !== id));
    } else {
      if (isProblem() && id % 2 === 1) return;   // дефект problem_user: не додаються товари з непарним id
      saveCart([...c, id]);
    }
    render(); refreshBadge();
  });
  $('.product_sort_container').addEventListener('change', (e) => {
    if (isProblem()) return;                     // дефект problem_user: сортування не працює
    list = ITEMS.slice().sort(sorters[e.target.value]); render();
  });
}`,

  '/cart.html': `
if (requireLogin('/cart.html')) {
  const items = cart().map((id) => ITEMS.find((i) => i.id === id));
  document.getElementById('root').innerHTML = header('Your Cart')
    + '<div id="cart_contents_container" data-test="cart-contents-container"><div class="cart_list" data-test="cart-list">'
    + items.map((i) => '<div class="cart_item" data-test="inventory-item"><div class="cart_quantity" data-test="item-quantity">1</div>'
      + '<div class="inventory_item_name" data-test="inventory-item-name">' + i.name + '</div>'
      + '<div class="inventory_item_price" data-test="inventory-item-price">$' + i.price + '</div>'
      + '<button class="btn cart_button" data-test="remove-' + slug(i.name) + '" data-id="' + i.id + '">Remove</button></div>').join('')
    + '</div><button class="btn back" data-test="continue-shopping" id="continue-shopping">Continue Shopping</button>'
    + '<button class="btn checkout_button" data-test="checkout" id="checkout">Checkout</button></div>';
  $('#continue-shopping').onclick = () => { location.href = '/inventory.html'; };
  $('#checkout').onclick = () => { location.href = '/checkout-step-one.html'; };
  $('.cart_list').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    saveCart(cart().filter((x) => x !== Number(b.dataset.id)));
    b.closest('.cart_item').remove(); refreshBadge();
  });
}`,

  '/checkout-step-one.html': `
if (requireLogin('/checkout-step-one.html')) {
  document.getElementById('root').innerHTML = header('Checkout: Your Information')
    + '<form id="info">'
    + '<input class="input_error form_input" placeholder="First Name" type="text" data-test="firstName" id="first-name">'
    + '<input class="input_error form_input" placeholder="Last Name" type="text" data-test="lastName" id="last-name">'
    + '<input class="input_error form_input" placeholder="Zip/Postal Code" type="text" data-test="postalCode" id="postal-code">'
    + '<div class="error-message-container"></div>'
    + '<button type="button" class="btn back" data-test="cancel" id="cancel">Cancel</button>'
    + '<input type="submit" class="submit-button btn btn_primary" data-test="continue" id="continue" value="Continue"></form>';
  const state = { first: '', last: '', zip: '' };
  $('#first-name').addEventListener('input', (e) => { state.first = e.target.value; });
  $('#last-name').addEventListener('input', (e) => {
    if (isProblem()) {                           // дефект problem_user: прізвище записується в поле імені
      state.first = e.target.value; $('#first-name').value = e.target.value; e.target.value = ''; return;
    }
    state.last = e.target.value;
  });
  $('#postal-code').addEventListener('input', (e) => { state.zip = e.target.value; });
  $('#cancel').onclick = () => { location.href = '/cart.html'; };
  $('#info').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = (m) => { $('.error-message-container').innerHTML = '<h3 data-test="error" role="alert">Error: ' + m + '</h3>'; };
    if (!state.first) return err('First Name is required');
    if (!state.last) return err('Last Name is required');
    if (!state.zip) return err('Postal Code is required');
    location.href = '/checkout-step-two.html';
  });
}`,

  '/checkout-step-two.html': `
if (requireLogin('/checkout-step-two.html')) {
  const items = cart().map((id) => ITEMS.find((i) => i.id === id));
  const total = items.reduce((s, i) => s + i.price, 0);
  const tax = Math.round(total * 0.08 * 100) / 100;
  document.getElementById('root').innerHTML = header('Checkout: Overview')
    + '<div data-test="checkout-summary-container"><div class="cart_list" data-test="cart-list">'
    + items.map((i) => '<div class="cart_item" data-test="inventory-item"><div class="inventory_item_name" data-test="inventory-item-name">' + i.name + '</div></div>').join('')
    + '</div><div class="summary_subtotal_label" data-test="subtotal-label">Item total: $' + total + '</div>'
    + '<div class="summary_tax_label" data-test="tax-label">Tax: $' + tax.toFixed(2) + '</div>'
    + '<div class="summary_total_label" data-test="total-label">Total: $' + (total + tax).toFixed(2) + '</div>'
    + '<button class="btn" data-test="cancel" id="cancel">Cancel</button>'
    + '<button class="btn btn_action" data-test="finish" id="finish">Finish</button></div>';
  $('#finish').onclick = () => { saveCart([]); location.href = '/checkout-complete.html'; };
}`,

  '/checkout-complete.html': `
if (requireLogin('/checkout-complete.html')) {
  document.getElementById('root').innerHTML = header('Checkout: Complete!')
    + '<div id="checkout_complete_container" data-test="checkout-complete-container">'
    + '<h2 class="complete-header" data-test="complete-header">Thank you for your order!</h2>'
    + '<div class="complete-text" data-test="complete-text">Your order has been dispatched, and will arrive just as fast as the pony can get there!</div>'
    + '<button class="btn" data-test="back-to-products" id="back-to-products">Back Home</button></div>';
  $('#back-to-products').onclick = () => { location.href = '/inventory.html'; };
}`,
};

http.createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  if (path.startsWith('/static/')) {
    // 1×1 GIF замість зображень товарів
    res.writeHead(200, { 'content-type': 'image/gif' });
    return res.end(Buffer.from('R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==', 'base64'));
  }
  const script = PAGES[path];
  if (!script) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(page(path, script));
}).listen(PORT, () => console.log(`Swag Labs stand: http://localhost:${PORT}`));
