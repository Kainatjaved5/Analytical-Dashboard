// Analytics Dashboard JavaScript
class AnalyticsDashboard {
    constructor() {
        this.charts = {};
        this.currentPeriod = 'daily';
        this.dateRange = 30;
        this.init();
    }

    init() {
        this.initializeEventListeners();
        this.initializeCharts();
        this.animateCounters();
        this.setupResponsiveHandlers();
    }

    initializeEventListeners() {
        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');

        if (sidebarToggle && sidebar && mainContent) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
                sidebar.classList.toggle('active');
                mainContent.classList.toggle('expanded');
            });
        }

        // Mobile sidebar close
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                sidebar && 
                sidebarToggle &&
                !sidebar.contains(e.target) && 
                !sidebarToggle.contains(e.target) &&
                sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });

        // Navigation items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });

        // Date range selector
        const dateRange = document.getElementById('dateRange');
        if (dateRange) {
            dateRange.addEventListener('change', (e) => {
                this.dateRange = parseInt(e.target.value);
                this.updateDashboard();
            });
        }

        // Refresh button
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshDashboard();
            });
        }

        // Chart period controls
        const chartControls = document.querySelectorAll('.chart-control-btn');
        chartControls.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const period = e.target.dataset.period;
                if (period) {
                    this.updateChartPeriod(period);
                    chartControls.forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                }
            });
        });

        // Analytics expand buttons
        const expandBtns = document.querySelectorAll('.analytics-expand-btn');
        expandBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.analytics-card');
                if (card) {
                    const content = card.querySelector('.analytics-content');
                    if (content) {
                        content.classList.toggle('expanded');
                        
                        // Rotate arrow
                        e.target.style.transform = content.classList.contains('expanded') 
                            ? 'rotate(180deg)' 
                            : 'rotate(0deg)';
                    }
                }
            });
        });
    }

    initializeCharts() {
        // Revenue Trends Line Chart
        const revenueCtx = document.getElementById('revenueChart').getContext('2d');
        this.charts.revenue = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: this.generateDateLabels(this.dateRange),
                datasets: [{
                    label: 'Revenue',
                    data: this.generateRevenueData(this.dateRange),
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.15)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 3,
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#6366f1',
                    pointHoverBorderWidth: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#334155',
                        bodyColor: '#64748b',
                        padding: 16,
                        cornerRadius: 12,
                        displayColors: false,
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                        titleFont: {
                            family: 'Poppins',
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13,
                            weight: '500'
                        },
                        callbacks: {
                            label: function(context) {
                                return '$' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            callback: function(value) {
                                return '$' + (value / 1000) + 'k';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                animation: {
                    duration: 1200,
                    easing: 'easeInOutQuart'
                }
            }
        });

        // Traffic Sources Bar Chart
        const trafficCtx = document.getElementById('trafficChart').getContext('2d');
        this.charts.traffic = new Chart(trafficCtx, {
            type: 'bar',
            data: {
                labels: ['Organic', 'Direct', 'Social', 'Referral', 'Email', 'Paid'],
                datasets: [{
                    label: 'Visitors',
                    data: [12543, 8932, 6234, 3421, 2876, 1923],
                    backgroundColor: [
                        '#6366f1',
                        '#a78bfa',
                        '#f472b6',
                        '#fb7185',
                        '#fbbf24',
                        '#34d399'
                    ],
                    borderRadius: 12,
                    borderSkipped: false,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#334155',
                        bodyColor: '#64748b',
                        padding: 16,
                        cornerRadius: 12,
                        displayColors: false,
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                        titleFont: {
                            family: 'Poppins',
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13,
                            weight: '500'
                        },
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y.toLocaleString() + ' visitors';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            callback: function(value) {
                                return (value / 1000) + 'k';
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutQuart',
                    delay: (context) => {
                        return context.dataIndex * 150;
                    }
                }
            }
        });

        // Device Distribution Pie Chart
        const deviceCtx = document.getElementById('deviceChart').getContext('2d');
        this.charts.device = new Chart(deviceCtx, {
            type: 'doughnut',
            data: {
                labels: ['Desktop', 'Mobile', 'Tablet'],
                datasets: [{
                    data: [58, 32, 10],
                    backgroundColor: [
                        '#6366f1',
                        '#a78bfa',
                        '#f472b6'
                    ],
                    borderWidth: 0,
                    hoverOffset: 12,
                    spacing: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 24,
                            color: '#64748b',
                            font: {
                                family: 'Inter',
                                size: 13,
                                weight: '500'
                            },
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#334155',
                        bodyColor: '#64748b',
                        padding: 16,
                        cornerRadius: 12,
                        displayColors: true,
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                        titleFont: {
                            family: 'Poppins',
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13,
                            weight: '500'
                        },
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 1400,
                    easing: 'easeInOutQuart'
                }
            }
        });

        // User Engagement Area Chart
        const engagementCtx = document.getElementById('engagementChart').getContext('2d');
        this.charts.engagement = new Chart(engagementCtx, {
            type: 'line',
            data: {
                labels: this.generateDateLabels(this.dateRange),
                datasets: [
                    {
                        label: 'Page Views',
                        data: this.generateEngagementData(this.dateRange, 'pageviews'),
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.2)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointBackgroundColor: '#6366f1',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2
                    },
                    {
                        label: 'Sessions',
                        data: this.generateEngagementData(this.dateRange, 'sessions'),
                        borderColor: '#f472b6',
                        backgroundColor: 'rgba(244, 114, 182, 0.2)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointBackgroundColor: '#f472b6',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        align: 'end',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            padding: 20,
                            color: '#64748b',
                            font: {
                                family: 'Inter',
                                size: 13,
                                weight: '500'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#334155',
                        bodyColor: '#64748b',
                        padding: 16,
                        cornerRadius: 12,
                        displayColors: true,
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                        titleFont: {
                            family: 'Poppins',
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13,
                            weight: '500'
                        },
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            callback: function(value) {
                                return (value / 1000) + 'k';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                animation: {
                    duration: 1400,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    generateDateLabels(days) {
        const labels = [];
        const today = new Date();
        
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            
            if (this.currentPeriod === 'daily') {
                labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
            } else if (this.currentPeriod === 'weekly') {
                if (i % 7 === 0) {
                    labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
                }
            } else {
                if (i % 30 === 0) {
                    labels.push(date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }));
                }
            }
        }
        
        return labels;
    }

    generateRevenueData(days) {
        const data = [];
        const baseValue = 25000;
        
        for (let i = 0; i < days; i++) {
            const variation = Math.random() * 10000 - 5000;
            const trend = i * 100;
            data.push(Math.max(15000, baseValue + variation + trend));
        }
        
        return data;
    }

    generateEngagementData(days, type) {
        const data = [];
        const baseValue = type === 'pageviews' ? 45000 : 12000;
        
        for (let i = 0; i < days; i++) {
            const variation = Math.random() * (baseValue * 0.3) - (baseValue * 0.15);
            const trend = i * (baseValue * 0.01);
            data.push(Math.max(baseValue * 0.7, baseValue + variation + trend));
        }
        
        return data;
    }

    animateCounters() {
        const counters = document.querySelectorAll('.kpi-value');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    if (counter.textContent.includes('$')) {
                        counter.textContent = '$' + Math.floor(current).toLocaleString();
                    } else if (counter.textContent.includes('%')) {
                        counter.textContent = current.toFixed(1) + '%';
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                    requestAnimationFrame(updateCounter);
                } else {
                    if (counter.textContent.includes('$')) {
                        counter.textContent = '$' + target.toLocaleString();
                    } else if (counter.textContent.includes('%')) {
                        counter.textContent = target.toFixed(1) + '%';
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                }
            };
            
            // Start animation when element is in viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(counter);
        });
    }

    updateChartPeriod(period) {
        this.currentPeriod = period;
        
        // Update revenue chart
        const revenueData = this.generateRevenueData(this.dateRange);
        this.charts.revenue.data.labels = this.generateDateLabels(this.dateRange);
        this.charts.revenue.data.datasets[0].data = revenueData;
        this.charts.revenue.update('active');
        
        // Update engagement chart
        const pageviewsData = this.generateEngagementData(this.dateRange, 'pageviews');
        const sessionsData = this.generateEngagementData(this.dateRange, 'sessions');
        this.charts.engagement.data.labels = this.generateDateLabels(this.dateRange);
        this.charts.engagement.data.datasets[0].data = pageviewsData;
        this.charts.engagement.data.datasets[1].data = sessionsData;
        this.charts.engagement.update('active');
    }

    updateDashboard() {
        // Add loading state
        const cards = document.querySelectorAll('.kpi-card, .chart-card, .analytics-card');
        cards.forEach(card => card.classList.add('loading'));
        
        // Simulate data update
        setTimeout(() => {
            // Update charts with new data
            this.updateChartPeriod(this.currentPeriod);
            
            // Update KPI values with new random data
            const kpiValues = document.querySelectorAll('.kpi-value');
            kpiValues.forEach(counter => {
                const baseTarget = parseInt(counter.dataset.target);
                const variation = Math.random() * 0.2 - 0.1; // ±10% variation
                const newTarget = Math.floor(baseTarget * (1 + variation));
                counter.dataset.target = newTarget;
            });
            
            // Re-animate counters
            this.animateCounters();
            
            // Remove loading state
            cards.forEach(card => card.classList.remove('loading'));
            
            // Show success message
            this.showNotification('Dashboard updated successfully', 'success');
        }, 1000);
    }

    refreshDashboard() {
        const refreshBtn = document.getElementById('refreshBtn');
        refreshBtn.style.animation = 'spin 1s linear';
        
        this.updateDashboard();
        
        setTimeout(() => {
            refreshBtn.style.animation = '';
        }, 1000);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : '#4a90e2'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 9999;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    setupResponsiveHandlers() {
        let resizeTimer;
        
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                // Update chart sizes
                Object.values(this.charts).forEach(chart => {
                    chart.resize();
                });
            }, 250);
        });
    }
}

// Add CSS animation for refresh button
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .notification {
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        font-weight: 500;
    }
`;
document.head.appendChild(style);

// Initialize dashboard when DOM is ready
let dashboardInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    dashboardInstance = new AnalyticsDashboard();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && dashboardInstance) {
        // Refresh data when page becomes visible again
        dashboardInstance.refreshDashboard();
    }
});
