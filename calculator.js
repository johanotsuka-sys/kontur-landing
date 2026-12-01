const service = document.querySelector('#service');
const size = document.querySelector('#size');
const total = document.querySelector('#total');
const prices = { polish: 9000, ceramic: 16000, interior: 7000 };
const format = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
function updatePrice() {
  total.value = 'от ' + format.format(Math.round(prices[service.value] * Number(size.value)));
}
service.addEventListener('change', updatePrice);
size.addEventListener('change', updatePrice);
for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
    updatePrice();
    service.focus({ preventScroll: true });
  });
}
