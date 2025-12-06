window.addEventListener('DOMContentLoaded', () => {

    // Fetch expenses from localStorage
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    if(expenses.length === 0){
        alert("No data! Add some expenses first.");
        return;
    }

    // Aggregate by month (YYYY-MM)
    const monthTotals = {};
    expenses.forEach(exp => {
        const month = exp.date.substring(0,7);
        monthTotals[month] = (monthTotals[month] || 0) + exp.amount;
    });

    const labels = Object.keys(monthTotals).sort();
    const data = labels.map(month => monthTotals[month]);

    const ctx = document.getElementById("monthlyChart").getContext("2d");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Monthly Expenses",
                data: data,
                backgroundColor: "#2a8fdc"
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: "Monthly Expense Chart" },
                legend: { display: false }
            },
            scales: { y: { beginAtZero: true } }
        }
    });

});
