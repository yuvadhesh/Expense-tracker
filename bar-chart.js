window.addEventListener('DOMContentLoaded', () => {

    // Fetch expenses from localStorage
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    if(expenses.length === 0){
        alert("No data! Add some expenses first.");
        return;
    }

    // Sort expenses so newest comes first
    expenses.sort((a, b) => b.id - a.id);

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
                title: { display: true, text: "Category Expense Chart (Latest on Top)" },
                legend: { display: false }
            },
            scales: { y: { beginAtZero: true } }
        }
    });

});
