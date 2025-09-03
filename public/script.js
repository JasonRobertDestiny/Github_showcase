// Frontend JavaScript file

document.addEventListener('DOMContentLoaded', function() {
    // Execute initialization after page loads
    initializeApp();
    
    // Setup user input
    setupUserInput();
});

function initializeApp() {
    // Fetch project list
    fetchProjects();
    
    // Initialize data visualization
    initVisualization();
    
    // Fetch recommended projects
    fetchRecommendations();
    
    // Initialize 3D viewer
    init3DViewer();
}

function setupUserInput() {
    // Add GitHub username input
    const header = document.querySelector('header');
    const userInput = document.createElement('div');
    userInput.style.cssText = 'text-align: center; margin-bottom: 1rem;';
    userInput.innerHTML = `
        <input type="text" id="github-username" placeholder="Enter GitHub username" 
               style="padding: 0.5rem; margin: 0 1rem; border: none; border-radius: 4px; width: 200px;">
        <button onclick="loadUserData()" 
                style="padding: 0.5rem 1rem; background: #0366d6; color: white; border: none; border-radius: 4px; cursor: pointer;">
            Load Projects
        </button>
    `;
    header.appendChild(userInput);
}

async function fetchProjects() {
    try {
        const username = localStorage.getItem('githubUsername') || 'octocat';
        const response = await fetch(`/api/projects?username=${username}`);
        const projects = await response.json();
        
        const container = document.getElementById('projects-container');
        container.innerHTML = '';
        
        if (projects.length === 0) {
            container.innerHTML = '<p>No projects found for this user.</p>';
            return;
        }
        
        projects.forEach(project => {
            const projectCard = createProjectCard(project);
            container.appendChild(projectCard);
        });
        
        // Store projects for other features
        window.currentProjects = projects;
        
    } catch (error) {
        console.error('Failed to fetch project list:', error);
        document.getElementById('projects-container').innerHTML = '<p>Failed to load project list</p>';
    }
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.style.cssText = `
        background: white;
        border-radius: 8px;
        padding: 1.5rem;
        margin-bottom: 1rem;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        transition: transform 0.2s ease;
    `;
    
    card.innerHTML = `
        <h3 style="margin-bottom: 0.5rem;">
            <a href="${project.html_url}" target="_blank" style="color: #0366d6; text-decoration: none;">
                ${project.name}
            </a>
        </h3>
        <p style="color: #666; margin-bottom: 1rem;">${project.description || 'No description available'}</p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            ${project.language ? `<span style="background: #e1e4e8; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.875rem;">${project.language}</span>` : ''}
            <span style="background: #e1e4e8; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.875rem;">
                ⭐ ${project.stargazers_count}
            </span>
            <span style="background: #e1e4e8; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.875rem;">
                🍴 ${project.forks_count}
            </span>
        </div>
    `;
    
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-2px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
    
    return card;
}

function initVisualization() {
    if (!window.currentProjects || window.currentProjects.length === 0) {
        document.getElementById('chart-container').innerHTML = '<p>Load projects first to see language distribution</p>';
        return;
    }
    
    // Calculate language distribution
    const languageCount = {};
    window.currentProjects.forEach(project => {
        if (project.language) {
            languageCount[project.language] = (languageCount[project.language] || 0) + 1;
        }
    });
    
    // Create chart
    const ctx = document.createElement('canvas');
    const container = document.getElementById('chart-container');
    container.innerHTML = '';
    container.appendChild(ctx);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(languageCount),
            datasets: [{
                data: Object.values(languageCount),
                backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', 
                    '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Programming Language Distribution'
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

async function fetchRecommendations() {
    try {
        const container = document.getElementById('recommendations-container');
        
        if (!window.currentProjects || window.currentProjects.length === 0) {
            container.innerHTML = '<p>Load projects first to get recommendations</p>';
            return;
        }
        
        // Simple recommendation based on most starred projects
        const recommended = window.currentProjects
            .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
            .slice(0, 3);
        
        container.innerHTML = '<h3 style="margin-bottom: 1rem;">Most Starred Projects</h3>';
        
        recommended.forEach(project => {
            const recCard = createProjectCard(project);
            container.appendChild(recCard);
        });
        
    } catch (error) {
        console.error('Failed to fetch recommended projects:', error);
        document.getElementById('recommendations-container').innerHTML = '<p>Failed to load recommended projects</p>';
    }
}

function init3DViewer() {
    const container = document.getElementById('projects-3d-viewer');
    
    if (!window.currentProjects || window.currentProjects.length === 0) {
        container.innerHTML = '<p>Load projects first to see 3D visualization</p>';
        return;
    }
    
    // Initialize Three.js scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0xf0f0f0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    
    // Create project cubes
    const projects = window.currentProjects.slice(0, 9); // Limit to 9 projects for 3D view
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    
    projects.forEach((project, index) => {
        const material = new THREE.MeshBasicMaterial({ 
            color: new THREE.Color().setHSL(index / projects.length, 0.7, 0.5)
        });
        const cube = new THREE.Mesh(geometry, material);
        
        // Arrange in a grid
        const row = Math.floor(index / 3);
        const col = index % 3;
        cube.position.x = (col - 1) * 2;
        cube.position.y = (1 - row) * 2;
        cube.position.z = 0;
        
        // Store project data
        cube.userData = project;
        
        scene.add(cube);
    });
    
    camera.position.z = 5;
    
    // Add rotation animation
    function animate() {
        requestAnimationFrame(animate);
        
        scene.children.forEach(child => {
            if (child.userData && child.userData.name) {
                child.rotation.x += 0.01;
                child.rotation.y += 0.01;
            }
        });
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle click events
    renderer.domElement.addEventListener('click', (event) => {
        const rect = renderer.domElement.getBoundingClientRect();
        const mouse = new THREE.Vector2();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, camera);
        
        const intersects = raycaster.intersectObjects(scene.children);
        if (intersects.length > 0) {
            const project = intersects[0].object.userData;
            if (project.html_url) {
                window.open(project.html_url, '_blank');
            }
        }
    });
}

function loadUserData() {
    const username = document.getElementById('github-username').value.trim();
    if (!username) {
        alert('Please enter a GitHub username');
        return;
    }
    
    localStorage.setItem('githubUsername', username);
    
    // Reload all data
    fetchProjects();
    initVisualization();
    fetchRecommendations();
    init3DViewer();
}

// Smooth scroll to specified section
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});