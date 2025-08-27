// Навигация между секциями
function showSection(sectionId) {
    // Скрыть все секции
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Показать выбранную секцию
    document.getElementById(sectionId).classList.add('active');
    
    // Обновить URL
    history.pushState(null, null, `#${sectionId}`);
}

// Обработка формы обратной связи
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Здесь можно добавить отправку данных на сервер
    alert('Сообщение отправлено!');
    this.reset();
});

// Обработка изменения хэша в URL
window.addEventListener('hashchange', function() {
    const sectionId = window.location.hash.substring(1);
    if (sectionId) {
        showSection(sectionId);
    }
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Показать секцию из URL или первую секцию
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    } else {
        showSection('home');
    }
});

// Дополнительные функции
function changeTheme(theme) {
    document.body.className = theme;
}

// Простая валидация email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}