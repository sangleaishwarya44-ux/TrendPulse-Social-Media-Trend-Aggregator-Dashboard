// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize charts
    initializeTrendChart();
    initializePlatformChart();
    
    // Add interactivity to heatmap cells
    const heatmapCells = document.querySelectorAll('.heatmap-cell');
    heatmapCells.forEach(cell => {
        cell.addEventListener('click', function() {
            const category = this.textContent;
            alert(`Showing trends for: ${category}`);
        });
    });
    
    // Time filter functionality
    const timeFilter = document.getElementById('timeRange');
    timeFilter.addEventListener('change', function() {
        updateDashboardData(this.value);
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    const searchIcon = document.querySelector('.search-bar i');
    
    searchIcon.addEventListener('click', function() {
        performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch(this.value);
        }
    });
});

function initializeTrendChart() {
    const ctx = document.getElementById('trendCanvas').getContext('2d');
    
    // Sample data for the trend chart
    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Instagram',
                data: [65, 59, 80, 81, 56, 55, 70],
                borderColor: '#E1306C',
                backgroundColor: 'rgba(225, 48, 108, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Twitter',
                data: [28, 48, 40, 19, 86, 27, 90],
                borderColor: '#1DA1F2',
                backgroundColor: 'rgba(29, 161, 242, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'YouTube',
                data: [45, 25, 60, 30, 70, 40, 85],
                borderColor: '#FF0000',
                backgroundColor: 'rgba(255, 0, 0, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#fff'
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#fff'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#fff'
                    }
                }
            }
        }
    };
    
    new Chart(ctx, config);
}

function initializePlatformChart() {
    const ctx = document.getElementById('platformChart').getContext('2d');
    
    const data = {
        labels: ['Instagram', 'Twitter', 'YouTube', 'Google Trends'],
        datasets: [{
            data: [30, 25, 35, 10],
            backgroundColor: [
                '#E1306C',
                '#1DA1F2',
                '#FF0000',
                '#4285F4'
            ],
            borderWidth: 0
        }]
    };
    
    const config = {
        type: 'doughnut',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fff',
                        padding: 15
                    }
                }
            }
        }
    };
    
    new Chart(ctx, config);
}

function updateDashboardData(timeRange) {
    // In a real application, this would fetch new data based on the time range
    console.log(`Updating dashboard for time range: ${timeRange} days`);
    
    // Show loading state
    const overviewCards = document.querySelectorAll('.overview-card');
    overviewCards.forEach(card => {
        card.style.opacity = '0.7';
    });
    
    // Simulate API call delay
    setTimeout(() => {
        overviewCards.forEach(card => {
            card.style.opacity = '1';
        });
        
        // Update counts based on time range (mock update)
        const counts = document.querySelectorAll('.count');
        if (timeRange === '1') {
            counts[0].textContent = '245';
            counts[1].textContent = '189';
            counts[2].textContent = '312';
            counts[3].textContent = '167';
        } else if (timeRange === '7') {
            counts[0].textContent = '1,850';
            counts[1].textContent = '1,420';
            counts[2].textContent = '2,340';
            counts[3].textContent = '1,210';
        } else {
            counts[0].textContent = '7,890';
            counts[1].textContent = '6,540';
            counts[2].textContent = '9,870';
            counts[3].textContent = '5,430';
        }
    }, 500);
}

function performSearch(query) {
    if (query.trim() === '') return;
    
    // In a real application, this would search through the trends data
    console.log(`Searching for: ${query}`);
    
    // Show search results (mock implementation)
    alert(`Search results for: ${query}\n\nThis would display matching trends in a real application.`);
}