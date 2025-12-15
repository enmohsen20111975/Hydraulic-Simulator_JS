/**
 * Hydraulic Component Renderer
 * Renders hydraulic components with standard ISO 1219-1 symbols
 */

export class HydraulicComponentRenderer {
    constructor(ctx, comp, theme = 'light') {
        this.ctx = ctx;
        this.comp = comp;
        this.theme = theme;
        this.primaryColor = theme === 'dark' ? '#ffffff' : '#000000';
        this.backgroundColor = theme === 'dark' ? '#1a1a1a' : '#ffffff';
    }

    render() {
        switch (this.comp.type) {
            case 'PUMP':
                this.renderPump();
                break;
            case 'MOTOR':
                this.renderMotor();
                break;
            case 'MOTOR_LINEAR':
                this.renderMotorLinear();
                break;
            case 'CYLINDER':
            case 'SINGLE_ACTING_CYLINDER':
                this.renderCylinder();
                break;
            case 'PRESSURE_RELIEF':
                this.renderPressureRelief();
                break;
            case 'PRESSURE_REDUCING':
                this.renderPressureReducing();
                break;
            case 'FLOW_CONTROL':
                this.renderFlowControl();
                break;
            case 'DIRECTIONAL_CONTROL':
                this.renderDirectionalControl();
                break;
            case 'ACCUMULATOR':
            case 'ACCUMULATOR_PISTON':
                this.renderAccumulator();
                break;
            case 'RESERVOIR':
                this.renderReservoir();
                break;
            case 'FILTER':
                this.renderFilter();
                break;
            case 'COOLER':
                this.renderCooler();
                break;
            case 'HEATER':
                this.renderHeater();
                break;
            case 'PRESSURE_GAUGE':
                this.renderPressureGauge();
                break;
            case 'FLOW_METER':
                this.renderFlowMeter();
                break;
            default:
                this.renderDefaultComponent();
                break;
        }

        // Always render terminals after drawing the symbol
        this.renderTerminals();
    }

    // ==================== PUMP ====================
    renderPump() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        // Draw circle (pump symbol)
        ctx.fillStyle = this.backgroundColor;
        ctx.strokeStyle = this.primaryColor;
        ctx.lineWidth = 2;
        
        const radius = Math.min(w, h) / 2 - 10;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Draw small arrow inside (rotation)
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, radius * 0.4, -Math.PI / 4, Math.PI / 4);
        ctx.strokeStyle = this.primaryColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw arrow tip
        const arrowX = w / 2 + radius * 0.4 * Math.cos(Math.PI / 4);
        const arrowY = h / 2 + radius * 0.4 * Math.sin(Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(arrowX, arrowY);
        ctx.lineTo(arrowX - 4, arrowY - 4);
        ctx.lineTo(arrowX - 2, arrowY + 2);
        ctx.fill();
        
        // Draw label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PUMP', w / 2, h - 10);
    }

    // ==================== MOTOR ====================
    renderMotor() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        // Draw circle
        ctx.fillStyle = this.backgroundColor;
        ctx.strokeStyle = this.primaryColor;
        ctx.lineWidth = 2;
        
        const radius = Math.min(w, h) / 2 - 10;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Draw "M" inside
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', w / 2, h / 2 - 3);
        
        // Draw label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 10px Arial';
        ctx.fillText('MOTOR', w / 2, h - 8);
    }

    // ==================== LINEAR MOTOR ====================
    renderMotorLinear() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw rectangle (main body)
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        
        // Draw arrow (direction of movement)
        const arrowX = w - 15;
        const arrowY = h / 2;
        ctx.beginPath();
        ctx.moveTo(arrowX, arrowY - 6);
        ctx.lineTo(arrowX + 8, arrowY);
        ctx.lineTo(arrowX, arrowY + 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Draw label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('LIN', w / 2, h - 8);
    }

    // ==================== CYLINDER ====================
    renderCylinder() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw barrel
        const barrelHeight = h * 0.6;
        const barrelX = 10;
        const barrelY = (h - barrelHeight) / 2;
        
        ctx.fillRect(barrelX, barrelY, w - 30, barrelHeight);
        ctx.strokeRect(barrelX, barrelY, w - 30, barrelHeight);
        
        // Draw piston rod
        const rodX = w - 20;
        const rodY = h / 2 - 4;
        ctx.fillRect(rodX, rodY, 15, 8);
        ctx.strokeRect(rodX, rodY, 15, 8);
        
        // Draw piston head
        ctx.beginPath();
        ctx.arc(rodX - 5, h / 2, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('CYL', w / 2, h - 8);
    }

    // ==================== PRESSURE RELIEF VALVE ====================
    renderPressureRelief() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw main square
        ctx.fillRect(15, 15, w - 30, h - 30);
        ctx.strokeRect(15, 15, w - 30, h - 30);
        
        // Draw poppet (small circle inside)
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Draw spring above poppet
        ctx.beginPath();
        ctx.moveTo(w / 2 - 3, h / 2 - 8);
        ctx.lineTo(w / 2 + 3, h / 2 - 14);
        ctx.lineTo(w / 2 - 3, h / 2 - 20);
        ctx.lineTo(w / 2 + 3, h / 2 - 26);
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('RELIEF', w / 2, h - 8);
    }

    // ==================== PRESSURE REDUCING VALVE ====================
    renderPressureReducing() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw cone shape (reducing valve)
        ctx.beginPath();
        ctx.moveTo(10, h / 2 - 15);
        ctx.lineTo(w - 30, h / 2 - 8);
        ctx.lineTo(w - 30, h / 2 + 8);
        ctx.lineTo(10, h / 2 + 15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('P.RED', w / 2, h - 8);
    }

    // ==================== FLOW CONTROL VALVE ====================
    renderFlowControl() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw orifice symbol (horizontal lines)
        ctx.fillRect(w / 2 - 3, 20, 6, h - 40);
        ctx.strokeRect(w / 2 - 3, 20, 6, h - 40);
        
        // Draw needle adjustment symbol
        ctx.beginPath();
        ctx.arc(w / 2, 15, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('FLOW', w / 2, h - 8);
    }

    // ==================== DIRECTIONAL CONTROL VALVE ====================
    renderDirectionalControl() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw spool representation (multiple squares)
        const squareSize = 20;
        const spacing = (w - squareSize * 3) / 4;
        
        for (let i = 0; i < 3; i++) {
            const x = spacing * (i + 1) + squareSize * i;
            ctx.fillRect(x, h / 2 - squareSize / 2, squareSize, squareSize);
            ctx.strokeRect(x, h / 2 - squareSize / 2, squareSize, squareSize);
        }
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('4/3 VALVE', w / 2, h - 8);
    }

    // ==================== ACCUMULATOR ====================
    renderAccumulator() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw sphere
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, Math.min(w, h) / 2 - 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Draw diaphragm line
        ctx.beginPath();
        ctx.moveTo(w / 2 - 15, h / 2);
        ctx.lineTo(w / 2 + 15, h / 2);
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('ACC', w / 2, h - 8);
    }

    // ==================== RESERVOIR ====================
    renderReservoir() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw rectangle (tank)
        ctx.fillRect(15, 15, w - 30, h - 50);
        ctx.strokeRect(15, 15, w - 30, h - 50);
        
        // Draw fluid level (light blue)
        ctx.fillStyle = '#4da6ff';
        ctx.fillRect(20, h - 40, w - 40, 30);
        
        // Draw level indicator
        ctx.strokeStyle = this.primaryColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(10, h - 25);
        ctx.lineTo(w - 10, h - 25);
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('TANK', w / 2, h - 8);
    }

    // ==================== FILTER ====================
    renderFilter() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw filter element (mesh pattern)
        ctx.fillRect(20, 20, w - 40, h - 40);
        ctx.strokeRect(20, 20, w - 40, h - 40);
        
        // Draw mesh lines
        ctx.lineWidth = 1;
        for (let i = 1; i < 4; i++) {
            const x = 20 + ((w - 40) * i) / 4;
            ctx.beginPath();
            ctx.moveTo(x, 25);
            ctx.lineTo(x, h - 25);
            ctx.stroke();
        }
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('FILTER', w / 2, h - 8);
    }

    // ==================== COOLER ====================
    renderCooler() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw radiator pattern
        for (let i = 0; i < 4; i++) {
            const y = 20 + (h - 40) * i / 3;
            ctx.fillRect(15, y, w - 30, 8);
            ctx.strokeRect(15, y, w - 30, 8);
        }
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('COOLER', w / 2, h - 8);
    }

    // ==================== HEATER ====================
    renderHeater() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw heating element
        ctx.fillRect(15, 20, w - 30, h - 40);
        ctx.strokeRect(15, 20, w - 30, h - 40);
        
        // Draw zigzag pattern
        const segmentWidth = (w - 30) / 4;
        ctx.beginPath();
        ctx.moveTo(20, h / 2);
        for (let i = 1; i <= 4; i++) {
            const y = i % 2 === 1 ? h / 2 - 10 : h / 2 + 10;
            ctx.lineTo(20 + segmentWidth * i, y);
        }
        ctx.stroke();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('HEATER', w / 2, h - 8);
    }

    // ==================== PRESSURE GAUGE ====================
    renderPressureGauge() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw gauge circle
        const radius = Math.min(w, h) / 2 - 10;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Draw needle
        ctx.beginPath();
        ctx.moveTo(w / 2, h / 2);
        ctx.lineTo(w / 2 + radius * 0.6, h / 2 - 10);
        ctx.stroke();
        
        // Draw center point
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 9px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('P', w / 2, h - 8);
    }

    // ==================== FLOW METER ====================
    renderFlowMeter() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw main body
        ctx.fillRect(10, h / 2 - 12, w - 20, 24);
        ctx.strokeRect(10, h / 2 - 12, w - 20, 24);
        
        // Draw measurement symbol (digital display)
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 8px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('l/min', w / 2, h / 2 + 4);
    }

    // ==================== TERMINAL RENDERING ====================
    // Renders terminals as small circles at their positions
    renderTerminals() {
        const { ctx, comp } = this;
        const terminals = comp.terminals || [];
        const r = 7;

        terminals.forEach(term => {
            const tx = term.x || 0;
            const ty = term.y || 0;
            const fill = term.color || '#2e7d32';
            ctx.save();
            ctx.lineWidth = 2.5;
            ctx.fillStyle = fill;
            ctx.strokeStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(tx, ty, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.globalAlpha = 0.2;
            ctx.beginPath();
            ctx.arc(tx, ty, r + 4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        });
    }

    // Default component renderer if type is not recognized
    renderDefaultComponent() {
        const { ctx, comp } = this;
        const { w, h } = comp;
        
        ctx.strokeStyle = this.primaryColor;
        ctx.fillStyle = this.backgroundColor;
        ctx.lineWidth = 2;
        
        // Draw simple rectangle
        ctx.fillRect(5, 5, w - 10, h - 10);
        ctx.strokeRect(5, 5, w - 10, h - 10);
        
        // Draw label
        ctx.fillStyle = this.primaryColor;
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(comp.type.substring(0, 3), w / 2, h - 8);
        
        // Draw terminals for hydraulic component defaults
        this.renderTerminals();
    }
}

export default HydraulicComponentRenderer;
