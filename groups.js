// Groups page functionality
let groups = [
    {
        id: 1,
        name: 'Classmates',
        members: ['Vedika', 'Achintya', 'Nisarg'],
        totalExpenses: 45075,
        yourShare: 15025,
        settled: false,
        status: 'active',
        expenses: [
            { id: 1, description: 'Monthly groceries', amount: 2500, date: '2024-01-15', category: 'Food & Dining', paidBy: 'Vedika' },
            { id: 2, description: 'Study materials', amount: 1200, date: '2024-01-10', category: 'Education', paidBy: 'Achintya' },
            { id: 3, description: 'Group dinner', amount: 800, date: '2024-01-08', category: 'Food & Dining', paidBy: 'Nisarg' }
        ]
    },
    {
        id: 2,
        name: 'Study Group',
        members: ['Vedika', 'Achintya', 'Nisarg', 'Yaksh'],
        totalExpenses: 8960,
        yourShare: 2240,
        settled: true,
        status: 'settled',
        expenses: [
            { id: 1, description: 'Books', amount: 1200, date: '2024-01-12', category: 'Education', paidBy: 'Vedika' },
            { id: 2, description: 'Coffee', amount: 400, date: '2024-01-10', category: 'Food & Dining', paidBy: 'Achintya' }
        ]
    }
];

let settlements = [
    { id: 1, group: 'Classmates', person: 'Achintya', amount: 4550, status: 'pending' },
    { id: 2, group: 'Classmates', person: 'Nisarg', amount: 3225, status: 'pending' },
    { id: 3, group: 'Study Group', person: 'Yaksh', amount: 1580, status: 'settled' }
];

document.addEventListener('DOMContentLoaded', function() {
    initializeGroupsPage();
});

function initializeGroupsPage() {
    setupGroupForm();
    setupExpenseForm();
    setupSplitCalculator();
    setupSettlementActions();
    setupModalFunctionality();
    setupSearchFunctionality();
    renderGroups();
    renderSettlements();
}

function setupGroupForm() {
    const newGroupBtn = document.getElementById('newGroupBtn');
    const createGroupForm = document.getElementById('createGroupForm');
    const cancelGroupBtn = document.getElementById('cancelGroupBtn');
    
    if (newGroupBtn) {
        newGroupBtn.addEventListener('click', function() {
            createGroupForm.style.display = 'block';
            createGroupForm.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (cancelGroupBtn) {
        cancelGroupBtn.addEventListener('click', function() {
            createGroupForm.style.display = 'none';
        });
    }
    
    const groupForm = createGroupForm?.querySelector('form');
    if (groupForm) {
        groupForm.addEventListener('submit', handleGroupSubmit);
    }
}

function setupExpenseForm() {
    const addExpenseForm = document.getElementById('addExpenseForm');
    const cancelExpenseBtn = document.getElementById('cancelExpenseBtn');
    
    if (cancelExpenseBtn) {
        cancelExpenseBtn.addEventListener('click', function() {
            addExpenseForm.style.display = 'none';
        });
    }
    
    const expenseForm = addExpenseForm?.querySelector('form');
    if (expenseForm) {
        expenseForm.addEventListener('submit', handleExpenseSubmit);
    }
}

function handleGroupSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const groupName = document.getElementById('groupName').value.trim();
    const memberEmail = document.getElementById('members').value.trim();
    
    if (!groupName) {
        showNotification('Please enter a group name', 'error');
        return;
    }
    
    const newGroup = {
        id: Date.now(),
        name: groupName,
        members: ['Vedika'],
        totalExpenses: 0,
        yourShare: 0,
        settled: false,
        status: 'active'
    };
    
    // Add member if email provided
    if (memberEmail) {
        const memberName = memberEmail.split('@')[0];
        if (memberName && !newGroup.members.includes(memberName)) {
            newGroup.members.push(memberName);
        }
    }
    
    groups.push(newGroup);
    renderGroups();
    form.reset();
    document.getElementById('createGroupForm').style.display = 'none';
    
    showNotification('Group created successfully!', 'success');
}

function setupSplitCalculator() {
    const calculateBtn = document.querySelector('[onclick="calculateSplit()"]');
    if (calculateBtn) {
        calculateBtn.onclick = calculateSplit;
    }
}

function calculateSplit() {
    const totalAmount = parseFloat(document.getElementById('totalAmount').value) || 0;
    const people = parseInt(document.getElementById('people').value) || 1;
    
    if (totalAmount <= 0 || people <= 0) {
        showNotification('Please enter valid amounts', 'error');
        return;
    }
    
    const splitAmount = totalAmount / people;
    const resultElement = document.getElementById('splitResult');
    
    if (resultElement) {
        resultElement.textContent = `₹${splitAmount.toFixed(2)}`;
        resultElement.style.color = 'var(--emerald-600)';
        resultElement.style.fontWeight = '600';
    }
}

function setupSettlementActions() {
    // Add event listeners for settlement buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-primary') && e.target.textContent.includes('Mark Settled')) {
            const settlementItem = e.target.closest('.settlement-item');
            if (settlementItem) {
                markSettlementAsSettled(settlementItem);
            }
        }
    });
}

function markSettlementAsSettled(settlementItem) {
    const settlementName = settlementItem.querySelector('.settlement-name').textContent;
    const personName = settlementName.split(' • ')[0];
    
    // Update the settlement status
    const statusElement = settlementItem.querySelector('.settlement-status');
    statusElement.className = 'settlement-status settled';
    statusElement.innerHTML = '<i class="fas fa-check-circle"></i>';
    
    // Update the amount text
    const amountElement = settlementItem.querySelector('.settlement-amount');
    amountElement.textContent = amountElement.textContent.replace('pending', 'settled');
    amountElement.style.color = 'var(--emerald-600)';
    
    // Remove the button
    const button = settlementItem.querySelector('.btn');
    if (button) {
        button.remove();
    }
    
    // Update settlements array
    const settlement = settlements.find(s => s.person === personName);
    if (settlement) {
        settlement.status = 'settled';
    }
    
    showNotification(`${personName} marked as settled!`, 'success');
}

function renderGroups() {
    // Groups are already rendered in HTML, this would update them dynamically
    console.log('Groups updated:', groups);
    
    // Update the displayed totals in the HTML
    groups.forEach(group => {
        const groupCard = document.querySelector(`[onclick="showGroupDetails('${group.name}')"]`)?.closest('.group-card');
        if (groupCard) {
            const totalExpensesElement = groupCard.querySelector('.stat-value');
            const yourShareElement = groupCard.querySelector('.stat-value.emerald');
            
            if (totalExpensesElement) {
                totalExpensesElement.textContent = `₹${group.totalExpenses.toLocaleString()}`;
            }
            if (yourShareElement) {
                yourShareElement.textContent = `₹${group.yourShare.toLocaleString()}`;
            }
        }
    });
}

function deleteGroup(groupName) {
    if (confirm(`Are you sure you want to delete the "${groupName}" group? This action cannot be undone.`)) {
        // Remove group from groups array
        groups = groups.filter(g => g.name !== groupName);
        
        // Remove settlements for this group
        settlements = settlements.filter(s => s.group !== groupName);
        
        // Re-render everything
        renderGroups();
        renderSettlements();
        
        showNotification(`"${groupName}" group deleted successfully!`, 'success');
    }
}

function removeMemberFromGroup(groupName, memberName) {
    if (confirm(`Are you sure you want to remove ${memberName} from the "${groupName}" group?`)) {
        const group = groups.find(g => g.name === groupName);
        if (group) {
            group.members = group.members.filter(m => m !== memberName);
            
            // Recalculate totals
            if (group.expenses && group.expenses.length > 0) {
                group.yourShare = Math.ceil(group.totalExpenses / group.members.length);
            }
            
            // Update settlements
            updateSettlements(group);
            
            showNotification(`${memberName} removed from "${groupName}" group!`, 'success');
        }
    }
}

function renderSettlements() {
    // Settlements are already rendered in HTML, this would update them dynamically
    console.log('Settlements updated:', settlements);
}

function showAddExpenseForm() {
    const addExpenseForm = document.getElementById('addExpenseForm');
    if (addExpenseForm) {
        addExpenseForm.style.display = 'block';
        addExpenseForm.scrollIntoView({ behavior: 'smooth' });
        
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('expenseDate');
        if (dateInput) {
            dateInput.value = today;
        }
    }
}

function handleExpenseSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const groupName = document.getElementById('expenseGroup').value;
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const description = document.getElementById('expenseDescription').value.trim();
    const category = document.getElementById('expenseCategory').value;
    const date = document.getElementById('expenseDate').value;
    
    if (!groupName || !amount || !description || !category || !date) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (amount <= 0) {
        showNotification('Please enter a valid amount', 'error');
        return;
    }
    
    // Find the group and add the expense
    const group = groups.find(g => g.name === groupName);
    if (group) {
        const newExpense = {
            id: Date.now(),
            description: description,
            amount: amount,
            date: date,
            category: category,
            paidBy: 'Vedika' // Assuming the current user is paying
        };
        
        // Add expense to group
        if (!group.expenses) {
            group.expenses = [];
        }
        group.expenses.push(newExpense);
        
        // Update group totals
        group.totalExpenses += amount;
        group.yourShare = Math.ceil(group.totalExpenses / group.members.length);
        
        // Update settlements if needed
        updateSettlements(group);
        
        showNotification(`Expense of ₹${amount} added to ${groupName} group!`, 'success');
        
        // Reset form and hide it
        form.reset();
        document.getElementById('addExpenseForm').style.display = 'none';
        
        // Set today's date again
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('expenseDate');
        if (dateInput) {
            dateInput.value = today;
        }
        
        // Re-render groups to show updated totals
        renderGroups();
    } else {
        showNotification('Group not found', 'error');
    }
}

function updateSettlements(group) {
    // Remove old settlements for this group
    settlements = settlements.filter(s => s.group !== group.name);
    
    // Calculate what each member owes
    const totalPerPerson = Math.ceil(group.totalExpenses / group.members.length);
    
    group.members.forEach(member => {
        if (member !== 'Vedika') { // Don't create settlement for current user
            const memberExpenses = group.expenses.filter(e => e.paidBy === member);
            const memberTotal = memberExpenses.reduce((sum, e) => sum + e.amount, 0);
            const memberShare = totalPerPerson;
            const amountOwed = memberShare - memberTotal;
            
            if (amountOwed > 0) {
                settlements.push({
                    id: Date.now() + Math.random(),
                    group: group.name,
                    person: member,
                    amount: amountOwed,
                    status: 'pending'
                });
            }
        }
    });
    
    // Re-render settlements
    renderSettlements();
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

// Export functions for global access
window.calculateSplit = calculateSplit;
window.showGroupDetails = showGroupDetails;
window.closeGroupDetails = closeGroupDetails;
window.deleteGroup = deleteGroup;
window.removeMemberFromGroup = removeMemberFromGroup;
window.exportGroupData = exportGroupData;

function showGroupDetails(groupName) {
    const modal = document.getElementById('groupDetailsModal');
    const modalGroupName = document.getElementById('modalGroupName');
    const modalMembers = document.getElementById('modalMembers');
    const modalTotalExpenses = document.getElementById('modalTotalExpenses');
    const modalYourShare = document.getElementById('modalYourShare');
    const modalExpensesList = document.getElementById('modalExpensesList');
    
    if (!modal) return;
    
    // Find the group data
    const group = groups.find(g => g.name === groupName);
    if (!group) return;
    
    // Update modal content
    modalGroupName.textContent = groupName;
    modalMembers.textContent = group.members.length;
    modalTotalExpenses.textContent = `₹${group.totalExpenses.toLocaleString()}`;
    modalYourShare.textContent = `₹${group.yourShare.toLocaleString()}`;
    
    // Populate expenses list with real data
    if (group.expenses && group.expenses.length > 0) {
        modalExpensesList.innerHTML = group.expenses.map(expense => `
            <div class="expense-item">
                <div class="expense-info">
                    <span class="expense-description">${expense.description}</span>
                    <span class="expense-category">${expense.category}</span>
                </div>
                <div class="expense-details">
                    <span class="expense-amount">₹${expense.amount}</span>
                    <span class="expense-date">${expense.date}</span>
                    <small class="expense-paid-by">Paid by: ${expense.paidBy}</small>
                </div>
            </div>
        `).join('');
    } else {
        modalExpensesList.innerHTML = '<p class="no-expenses">No expenses recorded yet.</p>';
    }
    
    // Show modal
    modal.style.display = 'block';
    modal.classList.add('show');
}

function closeGroupDetails() {
    const modal = document.getElementById('groupDetailsModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

function setupModalFunctionality() {
    const modal = document.getElementById('groupDetailsModal');
    
    if (modal) {
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeGroupDetails();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                closeGroupDetails();
            }
        });
    }
    
    // Add global keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + N to create new group
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            document.getElementById('newGroupBtn')?.click();
        }
        
        // Ctrl/Cmd + E to add expense
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            showAddExpenseForm();
        }
        
        // Ctrl/Cmd + F to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            const searchInput = document.getElementById('groupSearch');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });
}

function setupSearchFunctionality() {
    // Add search input if it doesn't exist
    const header = document.querySelector('.header');
    if (header && !document.getElementById('groupSearch')) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <div class="search-input-wrapper">
                <i class="fas fa-search search-icon"></i>
                <input type="text" id="groupSearch" placeholder="Search groups..." class="search-input">
            </div>
        `;
        
        // Insert search after the page title
        const pageTitle = header.querySelector('.page-title');
        if (pageTitle) {
            pageTitle.parentNode.insertBefore(searchContainer, pageTitle.nextSibling);
        }
        
        // Add search functionality
        const searchInput = document.getElementById('groupSearch');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                filterGroups(this.value);
            });
        }
        
        // Add help tooltip for keyboard shortcuts
        const helpTooltip = document.createElement('div');
        helpTooltip.className = 'help-tooltip';
        helpTooltip.innerHTML = `
            <i class="fas fa-question-circle" title="Keyboard Shortcuts: Ctrl+N (New Group), Ctrl+E (Add Expense), Ctrl+F (Search)"></i>
        `;
        searchContainer.appendChild(helpTooltip);
    }
}

function filterGroups(searchTerm) {
    const groupCards = document.querySelectorAll('.group-card');
    const searchLower = searchTerm.toLowerCase();
    
    groupCards.forEach(card => {
        const groupName = card.querySelector('.card-title').textContent.toLowerCase();
        const description = card.querySelector('.card-description').textContent.toLowerCase();
        
        if (groupName.includes(searchLower) || description.includes(searchLower)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Utility functions
function formatCurrency(amount) {
    return `₹${amount.toLocaleString()}`;
}

function getCategoryIcon(category) {
    const icons = {
        'food': 'fas fa-utensils',
        'transport': 'fas fa-car',
        'entertainment': 'fas fa-film',
        'education': 'fas fa-graduation-cap',
        'shopping': 'fas fa-shopping-bag',
        'other': 'fas fa-ellipsis-h'
    };
    return icons[category] || icons.other;
}

function getCategoryLabel(category) {
    const labels = {
        'food': 'Food & Dining',
        'transport': 'Transportation',
        'entertainment': 'Entertainment',
        'education': 'Education',
        'shopping': 'Shopping',
        'other': 'Other'
    };
    return labels[category] || 'Other';
}

function exportGroupData(groupName) {
    const group = groups.find(g => g.name === groupName);
    if (!group) return;
    
    const exportData = {
        groupName: group.name,
        members: group.members,
        totalExpenses: group.totalExpenses,
        yourShare: group.yourShare,
        expenses: group.expenses || [],
        exportDate: new Date().toISOString(),
        settlements: settlements.filter(s => s.group === group.name)
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `${group.name.replace(/\s+/g, '_')}_expenses.json`;
    link.click();
    
    showNotification(`Group data exported successfully!`, 'success');
}
