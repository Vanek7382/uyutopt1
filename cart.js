const CART_KEY = 'uyutopt_cart';

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateHeaderBadge();
}

function parsePrice(str) {
    return Number(String(str).replace(/[^\d]/g, '')) || 0;
}

function formatPrice(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function updateHeaderBadge() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-badge').forEach(badge => {
        badge.textContent = totalCount;
    });
}

function showToast(text) {
    let toast = document.getElementById('cartToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cartToast';
        toast.className = 'toast-msg';
        document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2200);
}

function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.title === product.title);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            art: product.art,
            title: product.title,
            img: product.img || '',
            retail: product.retail,
            opt: product.opt,
            qty: 1
        });
    }

    saveCart(cart);
    showToast('Добавлено в корзину: ' + product.title);
}

document.addEventListener('DOMContentLoaded', () => {
    updateHeaderBadge();

    document.addEventListener('click', (e) => {
        const addBtn = e.target.closest('.js-add-cart');
        if (addBtn) {
            e.preventDefault();
            const card = addBtn.closest('.product-card');
            if (card) {
                const imgEl = card.querySelector('.product-img img');
                addToCart({
                    art: card.dataset.art || '',
                    title: card.dataset.title || card.querySelector('.product-name').textContent.trim(),
                    img: imgEl ? imgEl.getAttribute('src') : '',
                    retail: parsePrice(card.dataset.retailPrice),
                    opt: parsePrice(card.dataset.optPrice)
                });
            }
        }

        const modalAddBtn = e.target.closest('#modalAddCart');
        if (modalAddBtn) {
            e.preventDefault();
            addToCart({
                art: document.getElementById('mArt').textContent,
                title: document.getElementById('mTitle').textContent,
                img: document.getElementById('mImg').getAttribute('src'),
                retail: parsePrice(document.getElementById('mRetailPrice').textContent),
                opt: parsePrice(document.getElementById('mOptPrice').textContent)
            });
        }
    });
});