// 1. БЫСТРОЕ МЕНЮ (ТРИ ПОЛОСКИ)
const burgerBtn = document.getElementById('burgerBtn');
const drawerMenu = document.getElementById('drawerMenu');

if (burgerBtn && drawerMenu) {
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active');
        drawerMenu.classList.toggle('open');
    });
}

// 2. ЧАТ ПОДДЕРЖКИ
const chatFab = document.getElementById('chatFab');
const chatClose = document.getElementById('chatClose');
const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatBody = document.getElementById('chatBody');

if (chatFab && chatWindow) {
    chatFab.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
        if (chatWindow.classList.contains('open') && chatInput) {
            chatInput.focus();
        }
    });
}

if (chatClose && chatWindow) {
    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('open');
    });
}

if (chatForm && chatInput && chatBody) {
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        chatInput.value = '';

        setTimeout(() => {
            addMessage('Принято! Менеджер в Нижневартовске уже проверяет остатки по вашему запросу.', 'bot');
        }, 700);
    });
}

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg ' + sender;
    msgDiv.textContent = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// 3. ИНЖЕНЕРНЫЙ КАЛЬКУЛЯТОР ТРУБ
const pipeType = document.getElementById('pipeType');
const pipeMaterial = document.getElementById('pipeMaterial');
const pipeDiameter = document.getElementById('pipeDiameter');
const pipeWall = document.getElementById('pipeWall');
const pipeLength = document.getElementById('pipeLength');
const pipeQty = document.getElementById('pipeQty');

const pipeVisual = document.getElementById('pipeVisual');
const pipeEnd = document.getElementById('pipeEnd');
const pipeSummary = document.getElementById('pipeSummary');

const calcWeight = document.getElementById('calcWeight');
const calcMeterPrice = document.getElementById('calcMeterPrice');
const calcArea = document.getElementById('calcArea');
const customTotalPrice = document.getElementById('customTotalPrice');
const pipeForm = document.getElementById('pipeForm');

function updatePipeCalculator() {
    if (!pipeMaterial) return;

    const type = pipeType.value;
    const selectedMat = pipeMaterial.options[pipeMaterial.selectedIndex];
    const materialName = selectedMat.value;
    const materialGrad = selectedMat.getAttribute('data-grad') || '#64748b';
    const density = parseFloat(selectedMat.getAttribute('data-density')) || 7850;
    const pricePerKg = parseFloat(selectedMat.getAttribute('data-price-kg')) || 90;

    const d = Math.max(0, parseFloat(pipeDiameter.value) || 0);
    const s = Math.max(0, parseFloat(pipeWall.value) || 0);
    const len = Math.max(0, parseFloat(pipeLength.value) || 0);
    const qty = Math.max(1, parseInt(pipeQty.value, 10) || 1);

    // Масса 1 погонного метра: M = π * (D - S) * S * ρ / 1 000 000
    const effectiveWall = Math.min(s, d / 2);
    const massPerMeter = Math.PI * (d - effectiveWall) * effectiveWall * density / 1000000;
    const totalMassKg = massPerMeter * len * qty;

    // Площадь наружной поверхности, м2
    const surfaceArea = Math.PI * (d / 1000) * len * qty;

    // Цена за 1 метр и итоговая стоимость
    const meterPrice = massPerMeter * pricePerKg;
    const totalPrice = meterPrice * len * qty;

    if (totalMassKg >= 1000) {
        calcWeight.textContent = (totalMassKg / 1000).toFixed(2) + ' т';
    } else {
        calcWeight.textContent = totalMassKg.toFixed(1) + ' кг';
    }

    calcMeterPrice.textContent = Math.round(meterPrice).toLocaleString('ru-RU') + ' ₽/м';
    calcArea.textContent = surfaceArea.toFixed(2) + ' м²';
    customTotalPrice.textContent = Math.round(totalPrice).toLocaleString('ru-RU') + ' ₽';

    // Обновление визуального макета сечения
    pipeVisual.style.background = materialGrad;
    const visualHeight = Math.min(115, Math.max(46, Math.round(Math.sqrt(d || 100) * 5.2)));
    pipeVisual.style.height = visualHeight + 'px';
    pipeEnd.style.borderWidth = Math.min(14, Math.max(3, Math.round(s / 2))) + 'px';

    pipeSummary.textContent = `${type} • ${materialName} • Ø${d}×${s} мм • ${len} м × ${qty} шт.`;
}

[pipeType, pipeMaterial, pipeDiameter, pipeWall, pipeLength, pipeQty].forEach(el => {
    if (el) {
        el.addEventListener('input', updatePipeCalculator);
    }
});

if (pipeForm) {
    pipeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const addrEl = document.getElementById('currentAddress');
        const addr = addrEl ? addrEl.textContent : 'Самовывоз Нижневартовск';
        alert(
            `Расчет оформлен!\n\n` +
            `Параметры: ${pipeSummary.textContent}\n` +
            `Общий вес: ${calcWeight.textContent}\n` +
            `Итоговая стоимость: ${customTotalPrice.textContent}\n` +
            `Доставка: ${addr}`
        );
    });
}

updatePipeCalculator();

// 4. МОДАЛЬНОЕ ОКНО ВЫБОРА И ДОБАВЛЕНИЯ АДРЕСА
const addressBtn = document.getElementById('addressBtn');
const addressModal = document.getElementById('addressModal');
const closeAddressModal = document.getElementById('closeAddressModal');
const addressList = document.getElementById('addressList');
const currentAddress = document.getElementById('currentAddress');
const addAddressForm = document.getElementById('addAddressForm');

if (addressBtn && addressModal) {
    addressBtn.addEventListener('click', () => {
        addressModal.classList.add('open');
    });
}

if (closeAddressModal && addressModal) {
    closeAddressModal.addEventListener('click', () => {
        addressModal.classList.remove('open');
    });
}

if (addressModal) {
    addressModal.addEventListener('click', (e) => {
        if (e.target === addressModal) {
            addressModal.classList.remove('open');
        }
    });
}

if (addressList && currentAddress && addressModal) {
    addressList.addEventListener('click', (e) => {
        const item = e.target.closest('.address-item');
        if (!item) return;

        document.querySelectorAll('.address-item').forEach(el => el.classList.remove('active'));
        item.classList.add('active');
        currentAddress.textContent = item.getAttribute('data-addr');
        addressModal.classList.remove('open');
    });
}

if (addAddressForm && addressList && currentAddress && addressModal) {
    addAddressForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const streetInput = document.getElementById('newStreetInput');
        const commentInput = document.getElementById('newCommentInput');
        const street = streetInput ? streetInput.value.trim() : '';
        const comment = commentInput ? commentInput.value.trim() : '';

        if (!street) return;

        const fullAddr = `Нижневартовск, ${street}`;
        document.querySelectorAll('.address-item').forEach(el => el.classList.remove('active'));

        const newBtn = document.createElement('button');
        newBtn.type = 'button';
        newBtn.className = 'address-item active';
        newBtn.setAttribute('data-addr', fullAddr);
        newBtn.innerHTML = `<strong>${fullAddr}</strong><span>${comment || 'Объект доставки'}</span>`;

        addressList.appendChild(newBtn);
        currentAddress.textContent = fullAddr;

        addAddressForm.reset();
        addressModal.classList.remove('open');
    });
}