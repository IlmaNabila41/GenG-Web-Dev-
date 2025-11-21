console.log('=== SCRIPT.JS STARTED ===');

// CSV data as string (embedded directly in the script)
const csvData = `Date,TransactionType,Amount,Category
2025-01-05,Transfer,250000,Utilities
2025-01-07,Top-Up,100000,Entertainment
2025-01-10,QR Payment,75000,Food
2025-01-12,Pay Bills,300000,Electricity
2025-01-15,Savings Deposit,500000,Savings`;

console.log('CSV Data ready');

// Parse CSV data with PapaParse
Papa.parse(csvData, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
    complete: function(results) {
        console.log('=== PARSING COMPLETE ===');
        console.log('Parsed data:', results.data);
        
        // Extract categories and amounts from CSV
        const categories = results.data.map(row => row.Category);
        const amounts = results.data.map(row => parseInt(row.Amount));
        
        console.log('Categories:', categories);
        console.log('Amounts:', amounts);
        
        // Build chart with Chart.js
        const ctx = document.getElementById('myChart').getContext('2d');
        
        const myChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [{
                    label: 'Transaction Amount (IDR)',
                    data: amounts,
                    backgroundColor: [
                        '#4CAF50',
                        '#2196F3',
                        '#FFC107',
                        '#FF5722',
                        '#9C27B0'
                    ],
                    borderColor: [
                        '#388E3C',
                        '#1976D2',
                        '#FFA000',
                        '#D32F2F',
                        '#7B1FA2'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { 
                        display: false 
                    },
                    title: {
                        display: true,
                        text: 'Transactions by Category',
                        font: {
                            size: 18,
                            weight: 'bold'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Amount: IDR ' + context.parsed.y.toLocaleString('id-ID');
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'IDR ' + value.toLocaleString('id-ID');
                            }
                        }
                    }
                }
            }
        });
        
        console.log('=== CHART CREATED SUCCESSFULLY ===');
        console.log('Chart object:', myChart);
    },
    error: function(error) {
        console.error('=== PARSING ERROR ===');
        console.error('Error details:', error);
    }
});

console.log('=== Script parsing initiated ===');