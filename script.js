let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = -1;

// Save LocalStorage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

// Add or Update
document.getElementById("addExpenseBtn").addEventListener("click", () => {
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (!amount || !category || !date) {
        alert("Please fill all fields");
        return;
    }

    let newExpense = { amount: Number(amount), category, date };

    if (editIndex === -1) {
        expenses.push(newExpense);
    } else {
        expenses[editIndex] = newExpense;
        editIndex = -1;
        document.getElementById("addExpenseBtn").innerText = "Add Expense";
    }

    saveExpenses();

    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
});

// Display List
function displayExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    expenses.forEach((exp, index) => {
        list.innerHTML += `
            <tr>
                <td>${exp.date}</td>
                <td>${exp.category}</td>
                <td>₹${exp.amount}</td>
                <td>
                    <button class="edit-btn" onclick="editExpense(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Edit Expense
function editExpense(index) {
    const exp = expenses[index];

    document.getElementById("amount").value = exp.amount;
    document.getElementById("category").value = exp.category;
    document.getElementById("date").value = exp.date;

    editIndex = index;
    document.getElementById("addExpenseBtn").innerText = "Update Expense";
}

// Delete Expense
function deleteExpense(index) {
    if (confirm("Delete this expense?")) {
        expenses.splice(index, 1);
        saveExpenses();
    }
}

// Download Excel
document.getElementById("downloadExcelBtn").addEventListener("click", () => {
    let worksheet = XLSX.utils.json_to_sheet(expenses);
    let workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");
    XLSX.writeFile(workbook, "Expenses.xlsx");
});

// Load on Start
displayExpenses();
let Expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Adding a new expense
expenses.push({
    id: Date.now(),
    date: dateInput.value,
    amount: Number(amountInput.value),
    category: categoryInput.value,
    description: descInput.value
});

localStorage.setItem("expenses", JSON.stringify(expenses));
// Fetch saved expenses
let expense = JSON.parse(localStorage.getItem("expenses")) || [];
window.addEventListener('DOMContentLoaded', () => {

    // Get expenses from localStorage
    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    if (expenses.length === 0) {
        alert("No expense data found! Please add expenses first.");
        return;
    }

    // Aggregate by category
    const categoryTotals = {};
    expenses.forEach(exp => {
        const cat = exp.category || "Other";
        categoryTotals[cat] = (categoryTotals[cat] || 0) + exp.amount;
    });

    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);

    const colors = labels.map(label => {
        switch(label){
            case "Food": return "#007bff";
            case "Transport": return "#28a745";
            case "Shopping": return "#ffc107";
            case "Gym": return "#8e44ad";
            case "Other": return "#dc3545";
            default: return "#6c757d";
        }
    });

    const ctx = document.getElementById("barChart").getContext("2d");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Expenses by Category",
                data: data,
                backgroundColor: colors
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: "Category Expense Chart"
                },
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

});
