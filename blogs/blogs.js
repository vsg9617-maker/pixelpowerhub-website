/* ======================================================
   BLOGS.JS - sort and filter the article list
   Keeps the cards in the HTML (so they are indexable and work
   without JavaScript) and only reorders or hides them.
====================================================== */
(function () {
    const list = document.getElementById('blogs-list');
    const sortSelect = document.getElementById('blog-sort');
    const topicSelect = document.getElementById('blog-topic');
    const count = document.getElementById('blog-count');
    if (!list || !sortSelect || !topicSelect) return;

    const cards = Array.from(list.querySelectorAll('.blog-card'));
    const total = cards.length;

    let empty = document.getElementById('blogs-none');
    if (!empty) {
        empty = document.createElement('p');
        empty.className = 'blogs-none';
        empty.id = 'blogs-none';
        empty.textContent = 'No articles on that topic yet. Choose another topic to see the rest.';
        empty.hidden = true;
        list.insertAdjacentElement('afterend', empty);
    }

    function value(card, name) {
        return card.getAttribute('data-' + name) || '';
    }

    function sortCards(mode) {
        const sorted = cards.slice();
        sorted.sort(function (a, b) {
            switch (mode) {
                case 'oldest':
                    return value(a, 'date').localeCompare(value(b, 'date'));
                case 'az':
                    return value(a, 'title').localeCompare(value(b, 'title'));
                case 'longest':
                    return Number(value(b, 'minutes')) - Number(value(a, 'minutes'));
                case 'shortest':
                    return Number(value(a, 'minutes')) - Number(value(b, 'minutes'));
                case 'newest':
                default:
                    return value(b, 'date').localeCompare(value(a, 'date'));
            }
        });
        sorted.forEach(function (card) { list.appendChild(card); });
    }

    function apply() {
        const topic = topicSelect.value;
        let shown = 0;

        cards.forEach(function (card) {
            const matches = topic === 'all' || value(card, 'topic') === topic;
            card.hidden = !matches;
            if (matches) shown++;
        });

        sortCards(sortSelect.value);

        empty.hidden = shown !== 0;
        list.hidden = shown === 0;

        if (count) {
            count.textContent = shown === total
                ? 'Showing all ' + total + ' articles'
                : 'Showing ' + shown + ' of ' + total + ' articles';
        }
    }

    sortSelect.addEventListener('change', apply);
    topicSelect.addEventListener('change', apply);

    // Newest first is the default, and the markup is already in that order,
    // so nothing is re-shuffled on first load beyond confirming the count.
    apply();
})();
