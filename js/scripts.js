// In-memory storage for monthly data
const monthlyData = {
    'Jan': { income: 1000, expenses: 500 },
    'Feb': { income: 1200, expenses: 600 },
    'Mar': { income: 1100, expenses: 550 },
    'Apr': { income: 1300, expenses: 700 },
    'May': { income: 1400, expenses: 800 },
    'Jun': { income: 1500, expenses: 900 },
    'Jul': { income: 1600, expenses: 1000 },
    'Aug': { income: 1700, expenses: 1100 },
    'Sep': { income: 1800, expenses: 1200 },
    'Oct': { income: 1900, expenses: 1300 },
    'Nov': { income: 2000, expenses: 1400 },
    'Dec': { income: 2100, expenses: 1500 }
};

let chart = null; // Will hold the Chart.js instance

// Initialize the application on page load
document.addEventListener('DOMContentLoaded', function() {
  populateMonthTable();
  attachInputListeners();
  attachChartTabListener();
  attachDownloadListener();
});

/**
 * Populate the months table with input fields for income and expenses
 */
function populateMonthTable() {
  const tableBody = document.getElementById('monthsTableBody');
  
  Object.keys(monthlyData).forEach(month => {
    const row = document.createElement('tr');
    
    const monthCell = document.createElement('td');
    monthCell.textContent = month;
    
    const incomeCell = document.createElement('td');
    const incomeInput = document.createElement('input');
    incomeInput.type = 'number';
    incomeInput.step = '0.01';
    incomeInput.min = '0';
    incomeInput.placeholder = '0.00';
    incomeInput.className = 'form-control income-input';
    incomeInput.dataset.month = month;
    incomeInput.value = monthlyData[month].income;
    incomeCell.appendChild(incomeInput);
    
    const expenseCell = document.createElement('td');
    const expenseInput = document.createElement('input');
    expenseInput.type = 'number';
    expenseInput.step = '0.01';
    expenseInput.min = '0';
    expenseInput.placeholder = '0.00';
    expenseInput.className = 'form-control expense-input';
    expenseInput.dataset.month = month;
    expenseInput.value = monthlyData[month].expenses;
    expenseCell.appendChild(expenseInput);
    
    row.appendChild(monthCell);
    row.appendChild(incomeCell);
    row.appendChild(expenseCell);
    tableBody.appendChild(row);
  });
}

/**
 * Attach event listeners to income and expense inputs
 */
function attachInputListeners() {
  const incomeInputs = document.querySelectorAll('.income-input');
  const expenseInputs = document.querySelectorAll('.expense-input');
  
  incomeInputs.forEach(input => {
    input.addEventListener('change', handleInputChange);
    input.addEventListener('blur', handleInputChange);
  });
  
  expenseInputs.forEach(input => {
    input.addEventListener('change', handleInputChange);
    input.addEventListener('blur', handleInputChange);
  });
}

/**
 * Handle input changes: validate and store data
 */
function handleInputChange(event) {
  const input = event.target;
  const month = input.dataset.month;
  let value = parseFloat(input.value);
  
  // Handle invalid input: if not a number or negative, set to 0
  if (isNaN(value) || value < 0) {
    input.value = 0;
    value = 0;
  } else {
    // Store only 2 decimal places
    input.value = value.toFixed(2);
  }
  
  // Update in-memory data
  if (input.classList.contains('income-input')) {
    monthlyData[month].income = value;
  } else if (input.classList.contains('expense-input')) {
    monthlyData[month].expenses = value;
  }
}

/**
 * Attach listener to Chart tab to render chart when tab is activated
 */
function attachChartTabListener() {
  const chartTab = document.getElementById('chart-tab');
  
  chartTab.addEventListener('shown.bs.tab', function() {
    renderChart();
  });
}

/**
 * Render or update the bar chart
 */
function renderChart() {
  const ctx = document.getElementById('incomeExpenseChart').getContext('2d');
  const months = Object.keys(monthlyData);
  const incomeData = months.map(month => monthlyData[month].income);
  const expenseData = months.map(month => monthlyData[month].expenses);
  
  // Destroy existing chart if it exists
  if (chart) {
    chart.destroy();
  }
  
  // Create new chart with side-by-side bars
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Income',
          data: incomeData,
          backgroundColor: 'rgba(75, 192, 75, 0.7)',
          borderColor: 'rgba(75, 192, 75, 1)',
          borderWidth: 1
        },
        {
          label: 'Expenses',
          data: expenseData,
          backgroundColor: 'rgba(255, 99, 99, 0.7)',
          borderColor: 'rgba(255, 99, 99, 1)',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return '$' + value.toFixed(2);
            }
          },
          title: {
            display: true,
            text: 'Amount ($)'
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        title: {
          display: false
        }
      }
    }
  });
}

/**
 * Attach listener to download button
 */
function attachDownloadListener() {
  const downloadBtn = document.getElementById('downloadChartBtn');
  
  downloadBtn.addEventListener('click', downloadChartAsImage);
}

/**
 * Download the chart as a PNG image
 */
function downloadChartAsImage() {
  // Ensure chart exists
  if (!chart) {
    alert('Please view the chart first before downloading.');
    return;
  }
  
  // Get the image data from the chart
  const imageUrl = chart.toBase64Image();
  
  // Create a temporary anchor element to trigger the download
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = 'income-expense-chart.png';
  
  // Trigger the download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}