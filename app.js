const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const addBtn = document.getElementById('add-btn');
const expenseBody = document.getElementById('expenseBody');
const totalAmt = document.getElementById('totalAmount');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

addBtn.addEventListener('click', addExpense);

function addExpense() {
    const desc = descInput.value;
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!desc || !amount || !category || !date) {
        alert('Please fill in all fields');
        return;
    }

    const expense = {
        id: Date.now(),
        desc,
        amount,
        category,
        date  
    };

    expenses.push(expense);
    saveData();
    renderExpenses();
    clearInputs();
}

function clearInputs() {
    descInput.value = '';
    amountInput.value = '';
    categoryInput.value = '';
    dateInput.value = '';
}

function saveData() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function renderExpenses() {
    expenseBody.innerHTML = '';

    expenses.forEach((exp) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${exp.desc}</td>
            <td>${exp.amount}</td>
            <td>${exp.category}</td>
            <td>${exp.date}</td>
            <td><button class="delete-btn" data-id="${exp.id}">Delete</button></td>
        `;
        expenseBody.appendChild(row);
    });

    calculateTotal();
    attachDeleteEvents();
}

function calculateTotal() {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    totalAmt.textContent = total;
}

function attachDeleteEvents() {
    const deleteButtons = document.querySelectorAll('.delete-btn');

    deleteButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            const id = parseInt(this.getAttribute('data-id'));

            expenses = expenses.filter(exp => exp.id !== id);
            saveData();
            renderExpenses();
        });
    });
}
renderExpenses();