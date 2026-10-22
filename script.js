const books = [
    { title: 'Маленький принц', author: 'Антуан де Сент-Екзюпері', pages: 240, finished: true },
    { title: 'Шерлок Холмс', author: 'Артур Конан Дойл', pages: 250, finished: false },
    { title: 'Дракула', author: 'Брем Стокер', pages: 260, finished: false }
];

document.querySelector('.card')?.remove();
const listContainer = document.querySelector('#books-list');

function renderBooks(books) {
    listContainer.innerHTML = '';

    books.forEach(book => {
        const article = document.createElement('article');
        article.classList.add('card');

        article.setAttribute('data-pages', book.pages);

        if (!book.finished) {
            article.classList.add('unread');
        }

        const title = document.createElement('h3');
        title.textContent = book.title;

        const author = document.createElement('p');
        author.textContent = `Автор: ${book.author}`;

        article.append(title, author);
        listContainer.append(article);
    });

    document.querySelector('#books-count').textContent = books.length;
}

renderBooks(books);

console.log('script.js підключено');

function calculatePages() {
    let totalPages = 0;

    for (let i = 0; i < books.length; i++) {
        if (books[i].finished === true) {
            totalPages += books[i].pages;
        }

        if (books[i].finished === false) {
            console.log(`Непрочитана книга '${books[i].title}'`);
        }
    }

    console.log(`Кількість сторінок прочитаних книг: ${totalPages}`);
}

calculatePages();

const pagesPerDay = (pages, days) => Math.round(pages / days);

console.log('Сторінок на день:', pagesPerDay(100, 7));