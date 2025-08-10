// 1. Дані про священників (поки що захардкодені, пізніше буде з БД)
const priestsData = [
    { id: 1, name: "протоієрей Віталій Голоскевич" },
    { id: 2, name: "протоієрей Вячеслав Буданевич" },
    { id: 3, name: "протоієрей Іоан Дрозд" },
    { id: 4, name: "протоієрей Василій Коровай" },
    { id: 5, name: "протоієрей Димитрій Пилинь" },
    { id: 6, name: "архімандрит Софроній (Чуприна)" }
];

// 2. Функція для отримання священника за ID

function getPriestNameById(id) {
    const priest = priestsData.find(p => p.id === id);
    return priest ? priest.name : "Невідомий священник";
}

const mockScheduleData = [
    {
        startDate: '2025-08-11',
        endDate: '2025-08-17',
        servingPriestId: 3, // Іоан Дрозд
        churchDutyPriestId: 1, // Віталій Голоскевич
        cityDutyPriestId: 6    // Софроній (Чуприна)
    },
    {
        startDate: '2025-08-18',
        endDate: '2025-08-24',
        servingPriestId: 4, // Василій Коровай
        churchDutyPriestId: 2, // Вячеслав Буданевич
        cityDutyPriestId: 1    // Віталій Голоскевич
    },
    {
        startDate: '2025-08-25', 
        endDate: '2025-08-31', 
        servingPriestId: 5, // Димитрій Пилинь
        churchDutyPriestId: 3, // Іоан Дрозд
        cityDutyPriestId: 2    // Вячеслав Буданевич
    },
    {
        startDate: '2025-09-01',
        endDate: '2025-09-07',
        servingPriestId: 6, // Софроній (Чуприна)
        churchDutyPriestId: 4, // Василій Коровай
        cityDutyPriestId: 3    // Іоан Дрозд
    },
    {
        startDate: '2025-09-08',
        endDate: '2025-09-14',
        servingPriestId: 1, // Віталій Голоскевич
        churchDutyPriestId: 5, // Димитрій Пилинь
        cityDutyPriestId: 4    // Василій Коровай
    },
    {
        startDate: '2025-09-15',
        endDate: '2025-09-21',
        servingPriestId: 2, // Вячеслав Буданевич
        churchDutyPriestId: 6, // Софроній (Чуприна)
        cityDutyPriestId: 5    // Димитрій Пилинь
    }
];

//Отримуємо посилання на HTML-елементи

const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');
const showScheduleBtn = document.getElementById('showScheduleBtn');
const scheduleDisplay = document.getElementById('scheduleDisplay');

// 3. Функція для відображення розкладу

function displaySchedule(scheduleToDisplay) {
    // Очищаємо попередній розклад
    scheduleDisplay.innerHTML = '';

    if (scheduleToDisplay.length === 0) {
        scheduleDisplay.innerHTML = '<p class="loading-message">Розклад на вибраний період відсутній.</p>';
        return;
    }

    // Створюємо HTML для кожного запису чергування
    scheduleToDisplay.forEach(week => {
        const entryDiv = document.createElement('div');
        entryDiv.classList.add('schedule-entry');

        const servingName = getPriestNameById(week.servingPriestId);
        const churchDutyName = getPriestNameById(week.churchDutyPriestId);
        const cityDutyName = getPriestNameById(week.cityDutyPriestId);

        entryDiv.innerHTML = `
            <h3>${week.startDate} - ${week.endDate}</h3>
            <ul>
                <li><span class="role">Служащий:</span> ${servingName}</li>
                <li><span class="role">Черговий по храму:</span> ${churchDutyName}</li>
                <li><span class="role">Черговий по місту:</span> ${cityDutyName}</li>
            </ul>
        `;
        scheduleDisplay.appendChild(entryDiv);
    })
}

// 5. Функція для фільтрації розкладу за діапазоном дат
function filterScheduleByDateRange() {
    const startDate = startDateInput.value;
    const endDate = endDateInput.value;

    if (!startDate || !endDate) {
        alert('Будь ласка, оберіть початкову та кінцеву дати.');
        return;
    }

    // Перетворюємо дати для порівняння
    const startSelectedDate = new Date(startDate);
    const endSelectedDate = new Date(endDate);

    // Фільтруємо імітовані дані
    const filteredSchedule = mockScheduleData.filter(entry => {
        const entryStartDate = new Date(entry.startDate);
        const entryEndDate = new Date(entry.endDate);

        // Перевіряємо, чи є перетин між вибраним діапазоном і діапазоном чергування
        return (entryStartDate <= endSelectedDate && entryEndDate >= startSelectedDate);
    });

    displaySchedule(filteredSchedule);
}

// 6. Додаємо обробник подій до кнопки
showScheduleBtn.addEventListener('click', filterScheduleByDateRange);

// 7. Відображаємо початковий розклад при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
    // Встановлюємо початкові дати для відображення
    const defaultStartDate = startDateInput.value;
    const defaultEndDate = endDateInput.value;

    const startSelectedDate = new Date(defaultStartDate);
    const endSelectedDate = new Date(defaultEndDate);

    const initialSchedule = mockScheduleData.filter(entry => {
        const entryStartDate = new Date(entry.startDate);
        const entryEndDate = new Date(entry.endDate);
        return (entryStartDate <= endSelectedDate && entryEndDate >= startSelectedDate);
    });

    displaySchedule(initialSchedule);
});