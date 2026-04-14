Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 20;
Chart.defaults.font.family = "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
Chart.defaults.font.size = 12;

const chartPlugin = {
    id: 'chartAreaPlugin',
    afterChartDraw(chart) {
        const {ctx, chartArea: {left, top, width, height}} = chart;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = 'rgba(255, 255, 255, 0)';
        ctx.fillRect(left, top, width, height);
        ctx.restore();
    }
};

Chart.register(chartPlugin);