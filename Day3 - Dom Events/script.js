
const STORAGE_KEY = 'crm_accounts_v1';

const defaultData = [
    {
        id: '1',
        company: 'Acme Corp',
        industry: 'Technology',
        country: 'USA',
        owner: 'Priya Nair',
        tier: 'Enterprise'
    },
    {
        id: '2',
        company: 'FinEdge',
        industry: 'Finance',
        country: 'India',
        owner: 'Rohan Mehta',
        tier: 'Growth'
    },
    {
        id: '3',
        company: 'GreenLeaf',
        industry: 'Retail',
        country: 'UK',
        owner: 'Liam O’Connor',
        tier: 'Starter'
    }
];

let accounts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultData;

let currentFilter = 'ALL';

let sortState = {
    column: 'company',
    asc: true
};

// DOM Elements
const form = document.getElementById('add-account-form');
const tbody = document.getElementById('accounts-tbody');
const filterSelect = document.getElementById('industry-filter');
const countLabel = document.getElementById('count-label');


// Save accounts to Local Storage
function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
}


// Render accounts
function render() {

    // 1. Filter
    const filtered = currentFilter === 'ALL'
        ? accounts
        : accounts.filter(acc => acc.industry === currentFilter);


    // 2. Sort
    const sorted = [...filtered].sort((a, b) => {

        const valA = a[sortState.column].toLowerCase();
        const valB = b[sortState.column].toLowerCase();

        return sortState.asc
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
    });


    
    countLabel.textContent =
        `Showing ${sorted.length} of ${accounts.length} accounts`;

    tbody.innerHTML = '';


    
    if (sorted.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="empty">
                    No matching accounts found.
                </td>
            </tr>
        `;
        return;
    }


    sorted.forEach(acc => {

        const tr = document.createElement('tr');

        tr.dataset.id = acc.id;

        tr.innerHTML = `
            <td><strong>${escapeHTML(acc.company)}</strong></td>
            <td>${escapeHTML(acc.industry)}</td>
            <td>${escapeHTML(acc.country)}</td>
            <td>${escapeHTML(acc.owner)}</td>
            <td>${escapeHTML(acc.tier)}</td>
            <td>
                <button type="button"
                    class="btn-danger"
                    data-action="delete">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}



function escapeHTML(str) {

    const div = document.createElement('div');

    div.textContent = str;

    return div.innerHTML;
}



form.addEventListener('submit', (e) => {

    e.preventDefault();

    const newAccount = {
        id: Date.now().toString(),

        company: document.getElementById('company').value.trim(),

        industry: document.getElementById('industry').value,

        country: document.getElementById('country').value.trim(),

        owner: document.getElementById('owner').value.trim(),

        tier: document.getElementById('tier').value
    };

    accounts.push(newAccount);

    saveToStorage();

    form.reset();

    render();
});

tbody.addEventListener('click', (e) => {

    const deleteBtn = e.target.closest('[data-action="delete"]');

    if (!deleteBtn) return;

    const row = deleteBtn.closest('tr');

    const idToDelete = row.dataset.id;

    accounts = accounts.filter(acc => acc.id !== idToDelete);

    saveToStorage();

    render();
});


document.querySelector('thead').addEventListener('click', (e) => {

    const th = e.target.closest('th.sortable');

    if (!th) return;

    const col = th.dataset.sort;

    sortState.asc = sortState.column === col
        ? !sortState.asc
        : true;

    sortState.column = col;

    render();
});


filterSelect.addEventListener('change', (e) => {

    currentFilter = e.target.value;

    render();
});



render();
