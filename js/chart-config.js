// Chart.js configuration defaults
Chart.defaults.color = '#888';
Chart.defaults.borderColor = '#e5e5e5';
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.font.size = 12;

// Custom plugin for chart styling
const chartPlugin = {
    id: 'customCanvasBackgroundColor',
    beforeDraw(chart) {
        const {ctx} = chart;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = 'rgba(255, 255, 255, 0)';
        ctx.fillRect(0, 0, chart.width, chart.height);
        ctx.restore();
    }
};