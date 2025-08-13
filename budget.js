// Budget page functionality
let budgets = [
    { category: 'food', budget: 30000, spent: 24550 },
    { category: 'transport', budget: 10000, spent: 8925 },
    { category: 'education', budget: 20000, spent: 15675 },
    { category: 'entertainment', budget: 8000, spent: 5430 }
];

let goals = [
    { id: 1, name: 'Emergency Fund', target: 100000, current: 65000, deadline: '2024-12-31' },
    { id: 2, name: 'New Laptop', target: 80000, current: 32000, deadline: '2024-03-31' },
    { id: 3, name: 'Summer Trip', target: 120000, current: 89000, deadline: '2024-06-30' }
];

document.addEventListener('DOMContentLoaded', function() {
    initializeBudgetPage();
});

function initializeBudgetPage() {
    setupBudgetForm();
    setupGoalForm();
    updateBudgetProgress();
    updateGoalProgress();
}

function setupBudgetForm() {
    const setBudgetBtn = document.getElementById('setBudgetBtn');
    const budgetForm = document.getElementById('budgetForm');
    const cancelBudgetBtn = document.getElementById('cancelBudgetBtn');
    
    if (setBudgetBtn) {
        setBudgetBtn.addEventListener('click', function() {
            budgetForm.style.display = 'block';
            budgetForm.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (cancelBudgetBtn) {
        cancelBudgetBtn.addEventListener('click', function() {
            budgetForm.style.display = 'none';
        });
    }
    
    const form = budgetForm?.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleBudgetSubmit);
    }
}

function setupGoalForm() {
    const newGoalBtn = document.getElementById('newGoalBtn');
    const goalForm = document.getElementById('goalForm');
    const cancelGoalBtn = document.getElementById('cancelGoalBtn');
    
    if (newGoalBtn) {
        newGoalBtn.addEventListener('click', function() {
            goalForm.style.display = 'block';
            goalForm.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (cancelGoalBtn) {
        cancelGoalBtn.addEventListener('click', function() {
            goalForm.style.display = 'none';
        });
    }
    
    const form = goalForm?.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleGoalSubmit);
    }
}

function handleBudgetSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    if (!WealthWhiz.validateForm(form)) {
        WealthWhiz.showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const category = document.getElementById('budgetCategory').value;
    const amount = parseFloat(document.getElementById('budgetAmount').value);
    
    // Update existing budget or create new one
    const existingBudget = budgets.find(b => b.category === category);
    if (existingBudget) {
        existingBudget.budget = amount;
    } else {
        budgets.push({ category, budget: amount, spent: 0 });
    }
    
    updateBudgetProgress();
    form.reset();
    document.getElementById('budgetForm').style.display = 'none';
    
    WealthWhiz.showNotification('Budget updated successfully!', 'success');
}

function handleGoalSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    if (!WealthWhiz.validateForm(form)) {
        WealthWhiz.showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const goal = {
        id: Date.now(),
        name: document.getElementById('goalName').value,
        target: parseFloat(document.getElementById('targetAmount').value),
        current: parseFloat(document.getElementById('currentAmount').value) || 0,
        deadline: document.getElementById('deadline').value
    };
    
    goals.push(goal);
    updateGoalProgress();
    form.reset();
    document.getElementById('goalForm').style.display = 'none';
    
    WealthWhiz.showNotification('Goal created successfully!', 'success');
}

function updateBudgetProgress() {
    // Budget progress is already rendered in HTML
    // This would update the progress bars dynamically
    console.log('Budget progress updated:', budgets);
}

function updateGoalProgress() {
    // Goal progress is already rendered in HTML
    // This would update the circular progress indicators
    console.log('Goal progress updated:', goals);
}
