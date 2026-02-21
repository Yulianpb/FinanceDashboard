// Datos de ejemplo
const ingresos = [1200, 1500, 1800, 1700, 2000, 2200];
const gastos = [800, 900, 1100, 1200, 1300, 1400];
const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];

// Gráfico 1: Ingresos vs Gastos
const ctx1 = document.getElementById("balanceChart");

new Chart(ctx1, {
    type: "line",
    data: {
        labels: meses,
        datasets: [
            {
                label: "Ingresos",
                data: ingresos,
                borderColor: "#28a745",
                backgroundColor: "rgba(40,167,69,0.2)",
                borderWidth: 2
            },
            {
                label: "Gastos",
                data: gastos,
                borderColor: "#dc3545",
                backgroundColor: "rgba(220,53,69,0.2)",
                borderWidth: 2
            }
        ]
    },
    options: {
        responsive: true,
        scales: {
            y: { beginAtZero: true }
        }
    }
});

// Gráfico 2: Gastos por categoría
const ctx2 = document.getElementById("expenseChart");

new Chart(ctx2, {
    type: "doughnut",
    data: {
        labels: ["Renta", "Comida", "Transporte", "Servicios", "Otros"],
        datasets: [{
            data: [500, 300, 150, 200, 100],
            backgroundColor: [
                "#007bff",
                "#ffc107",
                "#28a745",
                "#17a2b8",
                "#6f42c1"
            ]
        }]
    },
    options: {
        responsive: true
    }
});
