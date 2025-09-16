// Mock data for chart
const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    values: [1000, 1500, 1200, 1800, 2200, 2500]
};

// Draw bar chart
function drawChart() {
    const canvas = document.getElementById('givingChart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const barWidth = 40;
    const gap = 20;
    const maxValue = Math.max(...chartData.values);

    ctx.clearRect(0, 0, width, height);

    chartData.labels.forEach((label, index) => {
        const barHeight = (chartData.values[index] / maxValue) * (height - 40);
        const x = index * (barWidth + gap) + 20;
        const y = height - barHeight - 20;

        // Draw bar
        ctx.fillStyle = '#0B1F44';
        ctx.fillRect(x, y, barWidth, barHeight);

        // Draw label
        ctx.fillStyle = '#333333';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, x + barWidth / 2, height - 5);
    });
}

// Load stories from localStorage
function loadStories() {
    const stories = JSON.parse(localStorage.getItem('stories')) || [];
    const storiesList = document.getElementById('storiesList');
    storiesList.innerHTML = '';
    stories.forEach(story => {
        const storyDiv = document.createElement('div');
        storyDiv.className = 'story-item';
        storyDiv.textContent = story;
        storiesList.appendChild(storyDiv);
    });
}

// Submit story
document.getElementById('submitStory').addEventListener('click', () => {
    const input = document.getElementById('storyInput');
    const story = input.value.trim();
    if (story) {
        const stories = JSON.parse(localStorage.getItem('stories')) || [];
        stories.push(story);
        localStorage.setItem('stories', JSON.stringify(stories));
        input.value = '';
        loadStories();
    }
});

// Initialize
window.onload = () => {
    drawChart();
    loadStories();
};