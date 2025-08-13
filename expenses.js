// Expenses page functionality
let expenses = [
    { id: 1, amount: 450, category: 'food', description: 'Coffee Shop', date: '2024-01-15' },
    { id: 2, amount: 8999, category: 'education', description: 'Textbooks', date: '2024-01-14' },
    { id: 3, amount: 3215, category: 'food', description: 'Grocery Store', date: '2024-01-13' },
    { id: 4, amount: 2500, category: 'transport', description: 'Bus Pass', date: '2024-01-10' },
    { id: 5, amount: 1599, category: 'entertainment', description: 'Movie Ticket', date: '2024-01-08' }
];

let filteredExpenses = [...expenses];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    initializeExpensesPage();
});

function initializeExpensesPage() {
    setupExpenseForm();
    setupFilters();
    setupSearch();
    renderExpenses();
    updateExpenseCount();
}

function setupExpenseForm() {
    const expenseForm = document.getElementById('expenseForm');
    if (expenseForm) {
        expenseForm.addEventListener('submit', handleExpenseSubmit);
    }
}

function handleExpenseSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    if (!WealthWhiz.validateForm(form)) {
        WealthWhiz.showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const formData = new FormData(form);
    const expense = {
        id: Date.now(),
        amount: parseFloat(formData.get('amount') || document.getElementById('amount').value),
        category: formData.get('category') || document.getElementById('category').value,
        description: formData.get('description') || document.getElementById('description').value,
        date: formData.get('date') || document.getElementById('date').value
    };
    
    expenses.unshift(expense);
    filteredExpenses = filterExpenses();
    renderExpenses();
    updateExpenseCount();
    form.reset();
    WealthWhiz.setCurrentDate();
    
    WealthWhiz.showNotification('Expense added successfully!', 'success');
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update current filter
            currentFilter = this.dataset.category;
            
            // Filter and render expenses
            filteredExpenses = filterExpenses();
            renderExpenses();
            updateExpenseCount();
        });
    });
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filteredExpenses = filterExpenses();
            renderExpenses();
            updateExpenseCount();
        });
    }
}

function filterExpenses() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    return expenses.filter(expense => {
        const matchesCategory = currentFilter === 'all' || expense.category === currentFilter;
        const matchesSearch = expense.description.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
}

function renderExpenses() {
    const expensesList = document.getElementById('expensesList');
    if (!expensesList) return;
    
    if (filteredExpenses.length === 0) {
        expensesList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-muted); text-align: center;">No expenses found</p>
            </div>
        `;
        return;
    }
    
    expensesList.innerHTML = filteredExpenses.map(expense => `
        <div class="expense-item" data-category="${expense.category}">
            <div class="expense-info">
                <div class="expense-amount-circle">₹${expense.amount}</div>
                <div class="expense-details">
                    <span class="expense-name">${expense.description}</span>
                    <div class="expense-meta">
                        <span class="category-badge">${capitalizeFirst(expense.category)}</span>
                        <span class="expense-date">${formatDate(expense.date)}</span>
                    </div>
                </div>
            </div>
            <div class="expense-actions">
                <button class="btn-icon" onclick="editExpense(${expense.id})" title="Edit expense">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon delete" onclick="deleteExpense(${expense.id})" title="Delete expense">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function updateExpenseCount() {
    const expenseCount = document.getElementById('expenseCount');
    if (expenseCount) {
        expenseCount.textContent = `Showing ${filteredExpenses.length} of ${expenses.length} expenses`;
    }
}

function editExpense(id) {
    const expense = expenses.find(exp => exp.id === id);
    if (!expense) return;
    
    // Fill form with expense data
    document.getElementById('amount').value = expense.amount;
    document.getElementById('category').value = expense.category;
    document.getElementById('description').value = expense.description;
    document.getElementById('date').value = expense.date;
    
    // Remove the expense from the list (it will be re-added when form is submitted)
    deleteExpense(id, false);
    
    // Scroll to form
    document.getElementById('expenseForm').scrollIntoView({ behavior: 'smooth' });
    
    WealthWhiz.showNotification('Expense loaded for editing', 'info');
}

function deleteExpense(id, showNotification = true) {
    expenses = expenses.filter(expense => expense.id !== id);
    filteredExpenses = filterExpenses();
    renderExpenses();
    updateExpenseCount();
    
    if (showNotification) {
        WealthWhiz.showNotification('Expense deleted successfully', 'success');
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-IN', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// Export functions for global access
window.editExpense = editExpense;
window.deleteExpense = deleteExpense;
