/**
 * ConnectionRenderer - Renders connections/lines between components
 */

export class ConnectionRenderer {
    static render(ctx, p0, p1, selected = false) {
        ctx.save();
        ctx.strokeStyle = selected ? '#ffeb3b' : '#333';
        ctx.lineWidth = selected ? 3 : 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Draw bezier curve for fluid path
        const cp1 = { x: p0.x + (p1.x - p0.x) * 0.25, y: p0.y };
        const cp2 = { x: p1.x - (p1.x - p0.x) * 0.25, y: p1.y };

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, p1.x, p1.y);
        ctx.stroke();

        // Draw port indicators
        ctx.fillStyle = '#4caf50';
        ctx.beginPath();
        ctx.arc(p0.x, p0.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff5722';
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
        return { p0, cp1, cp2, p3: p1 };
    }
}
