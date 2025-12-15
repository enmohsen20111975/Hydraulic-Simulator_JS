/**
 * Canvas Management Module for Electrical Simulator
 * Handles canvas rendering, viewport, and transformations
 */

export class Canvas {
    constructor(canvasElement, state) {
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d');
        this.state = state;
        this.dpr = window.devicePixelRatio || 1;
        
        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * this.dpr;
        this.canvas.height = rect.height * this.dpr;
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
        this.ctx.scale(this.dpr, this.dpr);
    }

    clear() {
        const rect = this.canvas.getBoundingClientRect();
        this.ctx.clearRect(0, 0, rect.width, rect.height);
    }

    // Transform coordinates from screen space to canvas space
    screenToCanvas(x, y) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: (x - rect.left - this.state.canvas.offset.x) / this.state.canvas.zoom,
            y: (y - rect.top - this.state.canvas.offset.y) / this.state.canvas.zoom
        };
    }

    // Transform coordinates from canvas space to screen space
    canvasToScreen(x, y) {
        return {
            x: x * this.state.canvas.zoom + this.state.canvas.offset.x,
            y: y * this.state.canvas.zoom + this.state.canvas.offset.y
        };
    }

    // Apply transformations (zoom and pan)
    applyTransform() {
        this.ctx.save();
        this.ctx.translate(this.state.canvas.offset.x, this.state.canvas.offset.y);
        this.ctx.scale(this.state.canvas.zoom, this.state.canvas.zoom);
    }

    // Restore canvas state
    restoreTransform() {
        this.ctx.restore();
    }

    // Zoom to point
    zoomToPoint(x, y, delta) {
        const oldZoom = this.state.canvas.zoom;
        const zoomFactor = delta > 0 ? 1.1 : 0.9;
        const newZoom = Math.max(0.1, Math.min(5, oldZoom * zoomFactor));

        if (newZoom !== oldZoom) {
            const canvasPos = this.screenToCanvas(x, y);
            
            this.state.canvas.zoom = newZoom;
            
            const newScreenPos = this.canvasToScreen(canvasPos.x, canvasPos.y);
            this.state.canvas.offset.x += x - newScreenPos.x;
            this.state.canvas.offset.y += y - newScreenPos.y;
        }
    }

    // Pan canvas
    pan(dx, dy) {
        this.state.canvas.offset.x += dx;
        this.state.canvas.offset.y += dy;
    }

    // Reset view
    resetView() {
        this.state.canvas.offset = { x: 0, y: 0 };
        this.state.canvas.zoom = 1;
    }

    // Fit all components in view
    fitToScreen() {
        if (this.state.components.length === 0) {
            this.resetView();
            return;
        }

        let minX = Infinity, minY = Infinity;
        let maxX = -Infinity, maxY = -Infinity;

        this.state.components.forEach(comp => {
            minX = Math.min(minX, comp.x);
            minY = Math.min(minY, comp.y);
            maxX = Math.max(maxX, comp.x + comp.w);
            maxY = Math.max(maxY, comp.y + comp.h);
        });

        const width = maxX - minX;
        const height = maxY - minY;
        const rect = this.canvas.getBoundingClientRect();

        const padding = 50;
        const zoomX = (rect.width - padding * 2) / width;
        const zoomY = (rect.height - padding * 2) / height;
        const zoom = Math.min(zoomX, zoomY, 1);

        this.state.canvas.zoom = zoom;
        this.state.canvas.offset.x = (rect.width - (minX + width / 2) * zoom) / 2;
        this.state.canvas.offset.y = (rect.height - (minY + height / 2) * zoom) / 2;
    }

    // Draw grid
    drawGrid() {
        if (!this.state.settings.showGrid) return;

        const rect = this.canvas.getBoundingClientRect();
        const gridSize = this.state.settings.gridSize;
        
        this.ctx.save();
        this.ctx.strokeStyle = this.state.settings.theme === 'dark' ? '#2a2a2a' : '#e0e0e0';
        this.ctx.lineWidth = 0.5;

        const startX = Math.floor((-this.state.canvas.offset.x) / (gridSize * this.state.canvas.zoom)) * gridSize;
        const startY = Math.floor((-this.state.canvas.offset.y) / (gridSize * this.state.canvas.zoom)) * gridSize;
        const endX = startX + rect.width / this.state.canvas.zoom + gridSize;
        const endY = startY + rect.height / this.state.canvas.zoom + gridSize;

        this.applyTransform();

        // Major grid lines every 5 units
        this.ctx.strokeStyle = this.state.settings.theme === 'dark' ? '#404040' : '#d0d0d0';
        this.ctx.lineWidth = 1;
        
        for (let x = startX; x < endX; x += gridSize * 5) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, startY);
            this.ctx.lineTo(x, endY);
            this.ctx.stroke();
        }
        
        for (let y = startY; y < endY; y += gridSize * 5) {
            this.ctx.beginPath();
            this.ctx.moveTo(startX, y);
            this.ctx.lineTo(endX, y);
            this.ctx.stroke();
        }

        // Minor grid lines
        this.ctx.strokeStyle = this.state.settings.theme === 'dark' ? '#2a2a2a' : '#e8e8e8';
        this.ctx.lineWidth = 0.5;

        for (let x = startX; x < endX; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, startY);
            this.ctx.lineTo(x, endY);
            this.ctx.stroke();
        }

        for (let y = startY; y < endY; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(startX, y);
            this.ctx.lineTo(endX, y);
            this.ctx.stroke();
        }

        this.restoreTransform();
        this.ctx.restore();
    }

    // Snap to grid
    snapToGrid(value) {
        if (!this.state.settings.snapToGrid) return value;
        const gridSize = this.state.settings.gridSize;
        return Math.round(value / gridSize) * gridSize;
    }

    // Get canvas as data URL
    toDataURL(type = 'image/png', quality = 1) {
        return this.canvas.toDataURL(type, quality);
    }

    // Get canvas context
    getContext() {
        return this.ctx;
    }
}
