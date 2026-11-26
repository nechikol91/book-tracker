// Адреса API для пошуку книг
const URL = 'https://openlibrary.org/search.json?q=Dracula&limit=5';
// Масив об'єктів із інформацією про книги
const books = [
    { title: 'Маленький принц', author: 'Антуан де Сент-Екзюпері', pages: 240, finished: true },
    { title: 'Шерлок Холмс', author: 'Артур Конан Дойл', pages: 250, finished: false },
    { title: 'Дракула', author: 'Брем Стокер', pages: 260, finished: false }
];

// Знаходимо всі статичні картки з класом card та видаляємо їх
document.querySelectorAll('.card').forEach(card => card.remove());

// Знаходимо HTML-елемент, у якому будуть відображатися книги
const listContainer = document.querySelector('#books-list');

// Функція для відображення списку книг на сторінці
function renderBooks(books) {
    // Очищаємо контейнер перед додаванням нових карток
    listContainer.innerHTML = '';

    // Перебираємо кожну книгу з масиву
    books.forEach(book => {
        // Створюємо HTML-елемент article для картки книги
        const article = document.createElement('article');

        // Додаємо картці CSS-клас card
        article.classList.add('card');

        // Додаємо атрибут data-pages зі значенням кількості сторінок
        article.setAttribute('data-pages', book.pages);

        // Якщо книга ще не прочитана, додаємо клас unread
        if (!book.finished) {
            article.classList.add('unread');
        }

        // Створюємо заголовок для назви книги
        const title = document.createElement('h3');

        // Встановлюємо текст заголовка
        title.textContent = book.title;

        // Створюємо абзац для інформації про автора
        const author = document.createElement('p');

        // Додаємо текст з ім'ям автора
        author.textContent = `Автор: ${book.author}`;

        // Створюємо список для зміни статусу книги
        const status = document.createElement('select');

        // Додаємо списку CSS-клас book-status
        status.classList.add('book-status');

        // Додаємо варіанти статусу та вибираємо поточний статус книги
        status.innerHTML = `
        <option value="reading" ${!book.finished ? 'selected' : ''}>Читаю</option>
        <option value="finished" ${book.finished ? 'selected' : ''}>Прочитано</option>
        `;

        // Створюємо абзац для року видання
        const year = document.createElement('p');
        year.textContent = `Рік видання: ${book.year || 'Невідомо'}`;

        // Додаємо заголовок, автора та список статусу до картки
        article.append(title, author, year, status);

        // Додаємо готову картку до контейнера на сторінці
        listContainer.append(article);
    });

    // Підраховуємо кількість прочитаних книг
    const finishedCount = books.filter(book => book.finished).length;

    // Оновлюємо лічильник прочитаних книг на сторінці
    document.querySelector('#books-count').textContent = finishedCount;
}

// Викликаємо функцію для початкового відображення книг на сторінці
renderBooks(books);

// Додаємо обробник події change для відстеження зміни статусу книги
listContainer.addEventListener('change', event => {

    // Перевіряємо, чи змінено саме список статусу книги
    if (event.target.classList.contains('book-status')) {

        // Знаходимо індекс картки, у якій змінили статус
        const index = Array.from(listContainer.children).indexOf(
            event.target.closest('.card')
        );

        // Оновлюємо статус книги в масиві
        books[index].finished = event.target.value === 'finished';

        // Повторно відображаємо список та оновлюємо лічильник
        renderBooks(books);
    }
});

// Знаходимо форму додавання книги
const form = document.querySelector('#book-form');

// Знаходимо поле для введення імені автора
const authorInput = document.querySelector('#book-author');

// Додаємо обробник події input для перевірки введеного автора
authorInput.addEventListener('input', () => {

    // Перевіряємо, чи складається введене значення лише з цифр
    if (/^[0-9]+$/.test(authorInput.value)) {

        // Встановлюємо власне повідомлення про помилку
        authorInput.setCustomValidity('Ім’я автора не може складатися лише з цифр!');
    } else {

        // Скасовуємо повідомлення про помилку, якщо введення правильне
        authorInput.setCustomValidity('');
    }
});

// Додаємо обробник події submit для відправлення форми
form.addEventListener('submit', event => {

    // Скасовуємо стандартне перезавантаження сторінки
    event.preventDefault();

    // Отримуємо назву книги з поля форми
    const title = document.querySelector('#book-title').value;

    // Отримуємо ім'я автора з поля форми
    const author = document.querySelector('#book-author').value;

    // Отримуємо кількість сторінок та перетворюємо її на число
    const pages = Number(document.querySelector('#book-pages').value);

    // Отримуємо вибраний статус книги
    const status = document.querySelector('#book-status').value;

    // Виводимо отримані значення полів у консоль
    console.log(title, author, pages, status);

    // Створюємо об'єкт нової книги
    const newBook = {
        title: title,
        author: author,
        pages: pages,
        finished: status === 'finished'
    };

    // Додаємо нову книгу до масиву
    books.push(newBook);

    // Повторно відображаємо список книг з оновленого масиву
    renderBooks(books);

    // Очищаємо поля форми після додавання книги
    form.reset();

    // Виводимо повідомлення про відправлення форми в консоль
    console.log('Форму відправлено');
});

// Виводимо повідомлення в консоль про підключення JavaScript-файлу
console.log('script.js підключено');

// Функція для підрахунку сторінок прочитаних книг
function calculatePages() {

    // Створюємо змінну для зберігання загальної кількості сторінок
    let totalPages = 0;

    // Перебираємо всі книги за допомогою циклу for
    for (let i = 0; i < books.length; i++) {

        // Якщо книга прочитана, додаємо її сторінки до загальної суми
        if (books[i].finished === true) {
            totalPages += books[i].pages;
        }

        // Якщо книга не прочитана, виводимо її назву в консоль
        if (books[i].finished === false) {
            console.log(`Непрочитана книга '${books[i].title}'`);
        }
    }

    // Виводимо загальну кількість сторінок прочитаних книг
    console.log(`Кількість сторінок прочитаних книг: ${totalPages}`);
}

// Викликаємо функцію підрахунку сторінок
calculatePages();

// Створюємо стрілкову функцію для розрахунку кількості сторінок на день
// pages — загальна кількість сторінок, days — кількість днів
// Math.round() округлює результат до найближчого цілого числа
const pagesPerDay = (pages, days) => Math.round(pages / days);

// Викликаємо функцію та виводимо результат у консоль
console.log('Сторінок на день:', pagesPerDay(100, 7));

// Знаходимо елемент повідомлення про завантаження
const loading = document.querySelector('#loading');

// Знаходимо елемент повідомлення про помилку
const errorMessage = document.querySelector('#error-message');

// Асинхронна функція для отримання даних з Open Library API
async function loadData() {
    // Показуємо повідомлення про завантаження
    loading.hidden = false;
    // Приховуємо попереднє повідомлення про помилку
    errorMessage.hidden = true;
    try {
         // Виконуємо GET-запит та очікуємо відповідь
        const response = await fetch(URL);
        // Перевіряємо успішність HTTP-запиту
        if (!response.ok) {
            throw new Error(`HTTP-помилка: ${response.status}`);
        }
                // Перетворюємо JSON-відповідь на об'єкт JavaScript
        const data = await response.json();

        // Виводимо отримані дані в консоль
        console.log(data);
        // Перевіряємо, чи знайдено книги
        if (data.docs.length === 0) {
        errorMessage.textContent = 'За запитом нічого не знайдено';
        errorMessage.hidden = false;
        return;
    }
        // Перетворюємо отримані дані під структуру наших книг
        const apiBooks = data.docs.map(book => ({
        title: book.title,
        author: book.author_name?.join(', ') || 'Невідомий автор',
        year: book.first_publish_year || 'Невідомо',
        pages: null,
        finished: false,
        fromAPI: true
    }));
        // Видаляємо книги, отримані під час попереднього запиту
        for (let i = books.length - 1; i >= 0; i--) {
            if (books[i].fromAPI) {
             books.splice(i, 1);
    }
    }
        // Додаємо отримані книги до основного масиву
        books.push(...apiBooks);

        // Відображаємо оновлений список книг
        renderBooks(books);

    } catch (error) {
        // Виводимо повідомлення про помилку користувачу
        errorMessage.textContent = 'Не вдалося завантажити книги. Спробуйте ще раз.';
        errorMessage.hidden = false;
        console.error(error);

    } finally {
    // Приховуємо повідомлення після завершення запиту
    loading.hidden = true;
}
}
// Викликаємо функцію отримання даних з API
loadData();
// Знаходимо кнопку оновлення
const refreshBtn = document.querySelector('#refresh-btn');

// Повторно завантажуємо дані після натискання кнопки
refreshBtn.addEventListener('click', () => {
    loadData();
});