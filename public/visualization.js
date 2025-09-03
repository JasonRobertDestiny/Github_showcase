// Data visualization using Chart.js
class GitHubVisualization {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.chart = null;
  }

  // Create a bar chart for language distribution
  createLanguageChart(languages) {
    const ctx = document.createElement('canvas');
    this.container.innerHTML = '';
    this.container.appendChild(ctx);

    const labels = Object.keys(languages);
    const data = Object.values(languages);
    
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Lines of Code',
          data: data,
          backgroundColor: this.generateColors(labels.length),
          borderColor: this.generateBorderColors(labels.length),
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Lines of Code'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Programming Languages'
            }
          }
        },
        plugins: {
          title: {
            display: true,
            text: 'Language Distribution in Projects'
          }
        }
      }
    });
  }

  // Create a pie chart for repository statistics
  createRepoStatsChart(stats) {
    const ctx = document.createElement('canvas');
    this.container.innerHTML = '';
    this.container.appendChild(ctx);
    
    const labels = Object.keys(stats);
    const data = Object.values(stats);
    
    this.chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: this.generateColors(labels.length),
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Repository Statistics'
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }

  // Generate random colors for charts
  generateColors(count) {
    const colors = [];
    for (let i = 0; i < count; i++) {
      const hue = (i * 137) % 360; // Use golden angle to spread colors
      colors.push(`hsl(${hue}, 70%, 50%)`);
    }
    return colors;
  }

  // Generate border colors (darker versions)
  generateBorderColors(count) {
    const colors = [];
    for (let i = 0; i < count; i++) {
      const hue = (i * 137) % 360;
      colors.push(`hsl(${hue}, 70%, 30%)`);
    }
    return colors;
  }

  // Destroy chart to free resources
  destroy() {
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }
}

// Initialize visualization when page loads
document.addEventListener('DOMContentLoaded', () => {
  // Check if Chart.js is loaded
  if (typeof Chart !== 'undefined') {
    // Create visualization instance
    const visualization = new GitHubVisualization('chart-container');
    
    // Sample data (in a real app, this would come from an API)
    const sampleLanguages = {
      JavaScript: 12000,
      HTML: 8000,
      CSS: 5000,
      Python: 3000,
      Java: 2000
    };
    
    // Create sample chart
    visualization.createLanguageChart(sampleLanguages);
  } else {
    console.error('Chart.js is not loaded');
    document.getElementById('chart-container').innerHTML = 
      '<p>Data visualization requires Chart.js library. Please install it to view charts.</p>';
  }
});