const searchInput = document.getElementById('searchInput');
const tbody = document.querySelector('tbody');

searchInput.addEventListener('input', function() {
    const filter = searchInput.value.toLowerCase();
    const rows = tbody.querySelectorAll('tr');

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        let textContent = '';
        cells.forEach(cell => {
            textContent += cell.textContent.toLowerCase() + ' ';
        });
        row.style.display = textContent.includes(filter) ? '' : 'none';
    });
});