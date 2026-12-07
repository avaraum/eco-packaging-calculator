function calculate() {
    // Получаем значения
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const fragile = document.getElementById('fragile').checked;

    // Проверка на заполнение
    if (!length || !width || !height || !weight) {
        alert('Пожалуйста, заполните все поля (длина, ширина, высота, вес).');
        return;
    }

    // Объём в кубических сантиметрах
    const volume = length * width * height;

    // --- Упрощённая логика (для учебного проекта) ---
    // Цена: чем больше объём и вес, тем дороже. Хрупкость добавляет стоимость.
    // CO2: бумага менее вредна, пузырчатая плёнка — средне, полиэтилен — вреднее всего.

    const fragileMultiplier = fragile ? 1.3 : 1.0;

    // Экологичный вариант (бумага + картон)
    const ecoPrice = (volume * 0.0001 + weight * 0.05) * fragileMultiplier;
    const ecoCO2 = volume * 0.00002 + weight * 0.01;

    // Стандартный вариант (картон + пузырчатая плёнка)
    const stdPrice = (volume * 0.00008 + weight * 0.04) * fragileMultiplier;
    const stdCO2 = volume * 0.00005 + weight * 0.03;

    // Дешёвый вариант (полиэтиленовый пакет, без дополнительной защиты)
    const cheapPrice = (volume * 0.00003 + weight * 0.02);
    const cheapCO2 = volume * 0.0001 + weight * 0.06;

    // Форматируем числа
    const formatPrice = (num) => num.toFixed(2) + ' ₽';
    const formatCO2 = (num) => num.toFixed(3) + ' кг CO₂';

    // Собираем HTML для результатов
    let resultHTML = `
        <div class="result-item eco">
            <div>
                <div class="label">🌿 Экологичный</div>
                <div style="font-size: 0.85em; color: #555;">Бумажный наполнитель + картон</div>
            </div>
            <div class="details">
                <div><strong>${formatPrice(ecoPrice)}</strong></div>
                <div>${formatCO2(ecoCO2)}</div>
            </div>
        </div>
        <div class="result-item standard">
            <div>
                <div class="label">📦 Стандартный</div>
                <div style="font-size: 0.85em; color: #555;">Картон + пузырчатая плёнка</div>
            </div>
            <div class="details">
                <div><strong>${formatPrice(stdPrice)}</strong></div>
                <div>${formatCO2(stdCO2)}</div>
            </div>
        </div>
        <div class="result-item cheap">
            <div>
                <div class="label">💰 Дешёвый</div>
                <div style="font-size: 0.85em; color: #555;">Полиэтиленовый пакет</div>
            </div>
            <div class="details">
                <div><strong>${formatPrice(cheapPrice)}</strong></div>
                <div>${formatCO2(cheapCO2)}</div>
            </div>
        </div>
    `;

    // Рекомендация (простая логика: если хрупкий — советуем стандартный или эко; если нет — можно дешёвый)
    let recommendation = '';
    if (fragile) {
        recommendation = '🌟 Рекомендуем <strong>экологичный</strong> или <strong>стандартный</strong> вариант для защиты хрупкого товара. Экологичный выгоднее по углеродному следу.';
    } else {
        recommendation = '💡 Для нехрупкого товара можно выбрать <strong>дешёвый</strong> вариант, но экологичный поможет снизить вред для природы.';
    }

    resultHTML += `<div class="recommendation">${recommendation}</div>`;

    // Выводим на страницу
    const resultsDiv = document.getElementById('results');
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = resultHTML;
    resultsDiv.classList.remove('hidden');

    // Прокручиваем к результатам
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}