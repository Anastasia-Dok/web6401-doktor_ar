const RECIPES_ENDPOINT = 'http://localhost:3000/recipes';
const UPDATE_INTERVAL_MS = 10000; // Раз в 5 минут (300 000 мс)

function renderRecipesTable(recipes, tbody) {
  tbody.innerHTML = '';

  if (!Array.isArray(recipes) || recipes.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="table__cell--center">Список рецептов пуст</td>
      </tr>
    `;
    return;
  }

  recipes.forEach((item) => {
    const tr = document.createElement('tr');

    const nameCell = item.link
      ? `<a href="${item.link}">${item.name}</a>`
      : item.name;

    tr.innerHTML = `
      <td class="table__cell--left">${nameCell}</td>
      <td class="table__cell--center">${item.category}</td>
      <td class="table__cell--center">${item.time}</td>
      <td class="table__cell--right">${item.difficulty}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function fetchRecipes() {
  const tbody = document.getElementById('recipes-tbody');
  const statusEl = document.getElementById('recipes-status');

  if (!tbody) return;

  try {
    const response = await fetch(RECIPES_ENDPOINT);

    if (!response.ok) {
      throw new Error(`HTTP ошибка! Статус: ${response.status}`);
    }

    const data = await response.json();
    renderRecipesTable(data.recipes, tbody);

    if (statusEl) {
      const now = new Date().toLocaleTimeString('ru-RU');
      statusEl.style.color = 'var(--color-primary)';
      statusEl.textContent = `Данные актуальны на ${now}`;
    }
  } catch (error) {
    console.error('Ошибка при получении списка рецептов:', error);
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="table__cell--center" style="color: #c0392b;">
          Ошибка загрузки данных с сервера. Убедитесь, что mock-json-server запущен.
        </td>
      </tr>
    `;
    if (statusEl) {
      statusEl.style.color = '#c0392b';
      statusEl.textContent = `Ошибка синхронизации: ${error.message}`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  fetchRecipes();
  setInterval(fetchRecipes, UPDATE_INTERVAL_MS);
});
