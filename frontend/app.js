// Load accounts from the backend
async function loadAccounts() {
    const response = await fetch(`${API_BASE_URL}/api/accounts`);
    const accounts = await response.json();

    const accountSelect = document.getElementById('account');

    accountSelect.replaceChildren();

    accounts.forEach(account => {
        const option = document.createElement('option');
        option.value = account.name;
        option.textContent = account.name;
        accountSelect.appendChild(option);
    });

    const accountsDiv = document.getElementById('accounts');

    accountsDiv.innerHTML = accounts.map(account => `
        <div class="account-card">
            <h3>${account.name}</h3>
            <p>Balance: €${account.balance}</p>
        </div>
    `).join('');
}

loadAccounts();

// Load transactions from the backend
async function loadTransactions() {
    const response = await fetch(`${API_BASE_URL}/api/transactions`);
    const transactions = await response.json();

    const table = document.getElementById('transactions');
    table.replaceChildren();

    transactions.forEach(transaction => {
        const row = table.insertRow();

        row.insertCell().textContent = transaction.date;
        row.insertCell().textContent = transaction.account;
        row.insertCell().textContent = transaction.description;
        row.insertCell().textContent = transaction.category;
        row.insertCell().textContent = transaction.amount;
        const actionCell = row.insertCell();
        const deleteButton = document.createElement('button');

        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => deleteTransaction(transaction.id);

        actionCell.appendChild(deleteButton);
    });
}

loadTransactions();

async function deleteTransaction(id) {
    if (!confirm('Delete this transaction?')) {
        return;
    }

    const response = await fetch(
        `${API_BASE_URL}/api/transactions/${id}`,
        { method: 'DELETE' }
    );

    if (response.ok) {
        loadTransactions();
        loadAccounts();
    } else {
        alert('Failed to delete transaction.');
    }
}

document.getElementById('transaction-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const transaction = {
        date: document.getElementById('date').value,
        account: document.getElementById('account').value,
        description: document.getElementById('description').value,
        category: document.getElementById('category').value,
        amount: document.getElementById('amount').value
    };

    const response = await fetch(`${API_BASE_URL}/api/transactions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    });

    if (response.ok) {
        event.target.reset();
        loadTransactions();
        loadAccounts();
    } else {
        alert('Failed to add transaction.');
    }
});