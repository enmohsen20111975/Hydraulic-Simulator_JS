/**
 * Component Renderer Module for Hydraulic Simulator
 * Handles rendering of hydraulic components, wires, and measurements
 */

import { Utils } from '../core/Utils.js';
// Removed: StandardSymbolsRenderer (electrical components not needed)
import { HydraulicComponentRenderer } from './HydraulicComponentRenderer.js';

export class ComponentRenderer {
    constructor(canvas, state) {
        this.canvas = canvas;
        this.state = state;
        this.ctx = canvas.ctx || canvas.getContext('2d');
        // Electrical symbol renderer removed - hydraulic only
        this.animator = null; // Will be set by app if animations are enabled
    }

    // Main render method
    render() {
        this.canvas.clear();
        this.canvas.drawGrid();

        this.canvas.applyTransform();

        // Render wires first (behind components)
        this.state.wires.forEach(wire => this.renderWire(wire));

        // Render hydraulic pipes/connections
        if (this.state.connections && Array.isArray(this.state.connections)) {
            console.log(`[Renderer] Rendering ${this.state.connections.length} connections`);
            this.state.connections.forEach(conn => this.renderConnection(conn));
        } else {
            console.log('[Renderer] state.connections not initialized or not array');
        }

        // Render components
        this.state.components.forEach(comp => this.renderComponent(comp));

        // Render animations if available
        if (this.animator) {
            this.animator.render(this.ctx, this.state.components);
        }

        // Render selection indicators
        this.renderSelection();

        // Render measurements if enabled
        if (this.state.settings.showVoltages || this.state.settings.showCurrents) {
            this.renderMeasurements();
        }

        this.canvas.restoreTransform();
    }

    // Render single component
    renderComponent(comp) {
        this.ctx.save();

        // Translate to component position
        this.ctx.translate(comp.x, comp.y);

        // Rotate if needed
        if (comp.rotation) {
            this.ctx.translate(comp.w / 2, comp.h / 2);
            this.ctx.rotate(comp.rotation * Math.PI / 180);
            this.ctx.translate(-comp.w / 2, -comp.h / 2);
        }

        // Set common styles
        const theme = this.state.settings.theme;
        this.ctx.strokeStyle = theme === 'dark' ? '#ffffff' : '#000000';
        this.ctx.fillStyle = theme === 'dark' ? '#1a1a1a' : '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.font = '12px Arial';

        // ========== HYDRAULIC COMPONENTS ==========
        // Check if this is a hydraulic component
        const hydraulicTypes = ['PUMP', 'MOTOR', 'MOTOR_LINEAR', 'CYLINDER', 'SINGLE_ACTING_CYLINDER', 
                               'PRESSURE_RELIEF', 'PRESSURE_REDUCING', 'FLOW_CONTROL', 
                               'DIRECTIONAL_CONTROL', 'ACCUMULATOR', 'ACCUMULATOR_PISTON', 'RESERVOIR', 
                               'FILTER', 'COOLER', 'HEATER', 'PRESSURE_GAUGE', 'FLOW_METER'];
        
        if (hydraulicTypes.includes(comp.type)) {
            const hydraulicRenderer = new HydraulicComponentRenderer(this.ctx, comp, theme);
            hydraulicRenderer.render();
            this.ctx.restore();
            return;
        }

        // All electrical components should already be filtered out above
        // If we reach here with any unrecognized type, just draw a generic placeholder
        switch (comp.type) {
            case 'LABEL':
                this.drawLabel(comp);
                break;
            default:
                this.drawGenericComponent(comp);
        }

        // Draw terminals (connection points)
        this.drawTerminals(comp);

        // Draw component value/label
        if (comp.value || comp.label) {
            this.drawComponentText(comp);
        }

        this.ctx.restore();
    }

    // Drawing methods for each component type

    drawResistor(comp) {
        const { w, h } = comp;

        if (this.state.settings.symbolStandard === 'IEC') {
            // IEC: Rectangle
            this.ctx.beginPath();
            this.ctx.moveTo(0, h / 2);
            this.ctx.lineTo(w * 0.2, h / 2);
            this.ctx.stroke();

            this.ctx.strokeRect(w * 0.2, h * 0.25, w * 0.6, h * 0.5);

            this.ctx.beginPath();
            this.ctx.moveTo(w * 0.8, h / 2);
            this.ctx.lineTo(w, h / 2);
            this.ctx.stroke();
        } else {
            // ANSI: Zigzag (Standard US)
            const zigzagWidth = w * 0.6;
            const zigzagHeight = h * 0.6;
            const zigzagStart = (w - zigzagWidth) / 2;
            const segments = 6;
            const segmentWidth = zigzagWidth / segments;

            this.ctx.beginPath();
            this.ctx.moveTo(0, h / 2);
            this.ctx.lineTo(zigzagStart, h / 2);

            for (let i = 0; i < segments; i++) {
                const x = zigzagStart + i * segmentWidth;
                const y1 = h / 2 - zigzagHeight / 2;
                const y2 = h / 2 + zigzagHeight / 2;
                this.ctx.lineTo(x + segmentWidth / 2, i % 2 === 0 ? y1 : y2);
                this.ctx.lineTo(x + segmentWidth, h / 2);
            }

            this.ctx.lineTo(w, h / 2);
            this.ctx.stroke();
        }
    }

    drawCapacitor(comp) {
        const { w, h } = comp;
        const plateGap = w * 0.1;
        const plateHeight = h * 0.6;

        this.ctx.beginPath();
        // Left line to plate
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(w / 2 - plateGap / 2, h / 2);
        // Left plate
        this.ctx.moveTo(w / 2 - plateGap / 2, h / 2 - plateHeight / 2);
        this.ctx.lineTo(w / 2 - plateGap / 2, h / 2 + plateHeight / 2);
        // Right plate
        this.ctx.moveTo(w / 2 + plateGap / 2, h / 2 - plateHeight / 2);
        this.ctx.lineTo(w / 2 + plateGap / 2, h / 2 + plateHeight / 2);
        // Right line from plate
        this.ctx.moveTo(w / 2 + plateGap / 2, h / 2);
        this.ctx.lineTo(w, h / 2);
        this.ctx.stroke();
    }

    drawInductor(comp) {
        const { w, h } = comp;
        const coils = 4;
        const coilWidth = (w * 0.6) / coils;
        const coilStart = (w - coils * coilWidth) / 2;
        const coilRadius = coilWidth / 2;

        this.ctx.beginPath();
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(coilStart, h / 2);

        for (let i = 0; i < coils; i++) {
            const x = coilStart + i * coilWidth;
            this.ctx.arc(x + coilRadius, h / 2, coilRadius, Math.PI, 0, false);
        }

        this.ctx.lineTo(w, h / 2);
        this.ctx.stroke();
    }

    drawVoltageSource(comp) {
        const { w, h } = comp;
        const radius = Math.min(w, h) * 0.35;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Plus and minus symbols
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('+', cx - radius / 2, cy);
        this.ctx.fillText('−', cx + radius / 2, cy);

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - radius, cy);
        this.ctx.moveTo(cx + radius, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawCurrentSource(comp) {
        const { w, h } = comp;
        const radius = Math.min(w, h) * 0.35;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Arrow
        const arrowSize = radius * 0.6;
        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy - arrowSize / 2);
        this.ctx.lineTo(cx, cy + arrowSize / 2);
        this.ctx.lineTo(cx - 5, cy + arrowSize / 2 - 5);
        this.ctx.moveTo(cx, cy + arrowSize / 2);
        this.ctx.lineTo(cx + 5, cy + arrowSize / 2 - 5);
        this.ctx.stroke();

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - radius, cy);
        this.ctx.moveTo(cx + radius, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawGround(comp) {
        const { w, h } = comp;
        const cx = w / 2;

        this.ctx.beginPath();
        // Vertical line
        this.ctx.moveTo(cx, 0);
        this.ctx.lineTo(cx, h * 0.4);
        // Three horizontal lines
        this.ctx.moveTo(cx - w * 0.3, h * 0.4);
        this.ctx.lineTo(cx + w * 0.3, h * 0.4);
        this.ctx.moveTo(cx - w * 0.2, h * 0.6);
        this.ctx.lineTo(cx + w * 0.2, h * 0.6);
        this.ctx.moveTo(cx - w * 0.1, h * 0.8);
        this.ctx.lineTo(cx + w * 0.1, h * 0.8);
        this.ctx.stroke();
    }

    drawDiode(comp) {
        const { w, h } = comp;
        const triangleWidth = w * 0.3;
        const triangleHeight = h * 0.5;
        const cx = w / 2;
        const cy = h / 2;

        this.ctx.beginPath();
        // Connection lines
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - triangleWidth / 2, cy);
        // Triangle (anode)
        this.ctx.moveTo(cx - triangleWidth / 2, cy - triangleHeight / 2);
        this.ctx.lineTo(cx + triangleWidth / 2, cy);
        this.ctx.lineTo(cx - triangleWidth / 2, cy + triangleHeight / 2);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // Cathode line
        this.ctx.beginPath();
        this.ctx.moveTo(cx + triangleWidth / 2, cy - triangleHeight / 2);
        this.ctx.lineTo(cx + triangleWidth / 2, cy + triangleHeight / 2);
        this.ctx.moveTo(cx + triangleWidth / 2, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawLED(comp) {
        this.drawDiode(comp);

        // Add light rays
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;

        this.ctx.strokeStyle = comp.state ? '#ff0000' : this.ctx.strokeStyle;
        this.ctx.beginPath();
        this.ctx.moveTo(cx + w * 0.2, cy - h * 0.3);
        this.ctx.lineTo(cx + w * 0.3, cy - h * 0.4);
        this.ctx.moveTo(cx + w * 0.3, cy - h * 0.2);
        this.ctx.lineTo(cx + w * 0.4, cy - h * 0.3);
        this.ctx.stroke();
    }

    drawTransistorNPN(comp) {
        const { w, h } = comp;
        const baseX = w * 0.3;
        const emitterY = h * 0.7;
        const collectorY = h * 0.3;

        this.ctx.beginPath();
        // Base line
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(baseX, h / 2);
        this.ctx.moveTo(baseX, h * 0.2);
        this.ctx.lineTo(baseX, h * 0.8);
        // Collector
        this.ctx.moveTo(baseX, collectorY);
        this.ctx.lineTo(w, 0);
        // Emitter with arrow
        this.ctx.moveTo(baseX, emitterY);
        this.ctx.lineTo(w * 0.7, h);
        this.ctx.lineTo(w, h);
        // Arrow
        this.ctx.moveTo(w * 0.7, h);
        this.ctx.lineTo(w * 0.65, h - h * 0.1);
        this.ctx.moveTo(w * 0.7, h);
        this.ctx.lineTo(w * 0.6, h - h * 0.05);
        this.ctx.stroke();
    }

    drawTransistorPNP(comp) {
        const { w, h } = comp;
        const baseX = w * 0.3;
        const emitterY = h * 0.3;
        const collectorY = h * 0.7;

        this.ctx.beginPath();
        // Base line
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(baseX, h / 2);
        this.ctx.moveTo(baseX, h * 0.2);
        this.ctx.lineTo(baseX, h * 0.8);
        // Emitter with arrow
        this.ctx.moveTo(baseX, emitterY);
        this.ctx.lineTo(w * 0.7, 0);
        this.ctx.lineTo(w, 0);
        // Arrow (pointing inward for PNP)
        this.ctx.moveTo(baseX, emitterY);
        this.ctx.lineTo(baseX + w * 0.05, emitterY - h * 0.05);
        this.ctx.moveTo(baseX, emitterY);
        this.ctx.lineTo(baseX + w * 0.1, emitterY);
        // Collector
        this.ctx.moveTo(baseX, collectorY);
        this.ctx.lineTo(w, h);
        this.ctx.stroke();
    }

    drawMosfetN(comp) {
        const { w, h } = comp;
        const gateX = w * 0.3;

        this.ctx.beginPath();
        // Gate
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(gateX - 5, h / 2);
        this.ctx.moveTo(gateX, h * 0.2);
        this.ctx.lineTo(gateX, h * 0.8);
        // Drain
        this.ctx.moveTo(gateX + 10, h * 0.3);
        this.ctx.lineTo(w, 0);
        // Source
        this.ctx.moveTo(gateX + 10, h * 0.7);
        this.ctx.lineTo(w, h);
        // Channel indicators
        this.ctx.moveTo(gateX + 10, h * 0.25);
        this.ctx.lineTo(gateX + 10, h * 0.35);
        this.ctx.moveTo(gateX + 10, h * 0.45);
        this.ctx.lineTo(gateX + 10, h * 0.55);
        this.ctx.moveTo(gateX + 10, h * 0.65);
        this.ctx.lineTo(gateX + 10, h * 0.75);
        this.ctx.stroke();
    }

    drawMosfetP(comp) {
        this.drawMosfetN(comp);
        // Add circle to indicate P-type
        const { w, h } = comp;
        this.ctx.beginPath();
        this.ctx.arc(w * 0.3 - 8, h / 2, 3, 0, Math.PI * 2);
        this.ctx.stroke();
    }

    drawOpAmp(comp) {
        const { w, h } = comp;

        // Triangle
        this.ctx.beginPath();
        this.ctx.moveTo(0, h * 0.25);
        this.ctx.lineTo(0, h * 0.75);
        this.ctx.lineTo(w * 0.8, h / 2);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // Output line
        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.8, h / 2);
        this.ctx.lineTo(w, h / 2);
        this.ctx.stroke();

        // +/- symbols
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('+', w * 0.1, h * 0.65);
        this.ctx.fillText('−', w * 0.1, h * 0.35);
    }

    drawSwitch(comp) {
        const { w, h } = comp;
        const cy = h / 2;
        const closed = comp.state || false;

        this.ctx.beginPath();
        // Left terminal
        this.ctx.arc(w * 0.2, cy, 3, 0, Math.PI * 2);
        this.ctx.fill();
        // Right terminal
        this.ctx.arc(w * 0.8, cy, 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Switch arm
        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.2, cy);
        if (closed) {
            this.ctx.lineTo(w * 0.8, cy);
        } else {
            this.ctx.lineTo(w * 0.7, cy - h * 0.3);
        }
        this.ctx.stroke();

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(w * 0.2, cy);
        this.ctx.moveTo(w * 0.8, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawFuse(comp) {
        const { w, h } = comp;
        const boxWidth = w * 0.4;
        const boxHeight = h * 0.6;
        const boxX = (w - boxWidth) / 2;
        const boxY = (h - boxHeight) / 2;

        this.ctx.beginPath();
        // Connection lines
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(boxX, h / 2);
        // Box
        this.ctx.rect(boxX, boxY, boxWidth, boxHeight);
        // Fuse wire inside
        this.ctx.moveTo(boxX, h / 2);
        this.ctx.lineTo(boxX + boxWidth, h / 2);
        // Right connection
        this.ctx.moveTo(boxX + boxWidth, h / 2);
        this.ctx.lineTo(w, h / 2);
        this.ctx.stroke();
    }

    drawBattery(comp) {
        const { w, h } = comp;
        const cx = w / 2;

        this.ctx.beginPath();
        // Left terminal line
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(cx - w * 0.15, h / 2);
        // Positive plate (tall)
        this.ctx.moveTo(cx - w * 0.15, h * 0.2);
        this.ctx.lineTo(cx - w * 0.15, h * 0.8);
        // Negative plate (short)
        this.ctx.moveTo(cx + w * 0.15, h * 0.35);
        this.ctx.lineTo(cx + w * 0.15, h * 0.65);
        // Right terminal line
        this.ctx.moveTo(cx + w * 0.15, h / 2);
        this.ctx.lineTo(w, h / 2);
        this.ctx.stroke();

        // +/- labels
        this.ctx.font = 'bold 10px Arial';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('+', cx - w * 0.25, h * 0.15);
        this.ctx.fillText('−', cx + w * 0.15, h * 0.15);
    }

    drawAmmeter(comp) {
        const { w, h } = comp;
        const radius = Math.min(w, h) * 0.35;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // 'A' label
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('A', cx, cy);

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - radius, cy);
        this.ctx.moveTo(cx + radius, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawVoltmeter(comp) {
        const { w, h } = comp;
        const radius = Math.min(w, h) * 0.35;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // 'V' label
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('V', cx, cy);

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - radius, cy);
        this.ctx.moveTo(cx + radius, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawLamp(comp) {
        const { w, h } = comp;
        const radius = Math.min(w, h) * 0.35;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Filament (X shape)
        this.ctx.beginPath();
        this.ctx.moveTo(cx - radius * 0.5, cy - radius * 0.5);
        this.ctx.lineTo(cx + radius * 0.5, cy + radius * 0.5);
        this.ctx.moveTo(cx + radius * 0.5, cy - radius * 0.5);
        this.ctx.lineTo(cx - radius * 0.5, cy + radius * 0.5);
        this.ctx.stroke();

        // Glow effect if powered
        if (comp.state) {
            this.ctx.fillStyle = 'rgba(255, 255, 0, 0.3)';
            this.ctx.fill();
        }

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - radius, cy);
        this.ctx.moveTo(cx + radius, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawMotor(comp) {
        const { w, h } = comp;
        const radius = Math.min(w, h) * 0.35;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // 'M' label
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('M', cx, cy);

        // Connection lines
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(cx - radius, cy);
        this.ctx.moveTo(cx + radius, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    drawTransformer(comp) {
        const { w, h } = comp;
        const coilWidth = w * 0.35;
        const coreX = w / 2;

        // Primary coil
        this.ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const y = h * 0.2 + i * h * 0.2;
            this.ctx.arc(w * 0.25, y, coilWidth / 4, Math.PI, 0, false);
        }
        this.ctx.stroke();

        // Secondary coil
        this.ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const y = h * 0.2 + i * h * 0.2;
            this.ctx.arc(w * 0.75, y, coilWidth / 4, Math.PI, 0, true);
        }
        this.ctx.stroke();

        // Core
        this.ctx.beginPath();
        this.ctx.moveTo(coreX, h * 0.1);
        this.ctx.lineTo(coreX, h * 0.9);
        this.ctx.moveTo(coreX + 5, h * 0.1);
        this.ctx.lineTo(coreX + 5, h * 0.9);
        this.ctx.stroke();
    }

    drawRelay(comp) {
        const { w, h } = comp;

        // Coil
        this.ctx.beginPath();
        this.ctx.rect(w * 0.1, h * 0.6, w * 0.3, h * 0.3);
        this.ctx.stroke();

        // Switch contacts
        this.ctx.beginPath();
        this.ctx.arc(w * 0.6, h * 0.3, 3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.arc(w * 0.8, h * 0.3, 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Switch arm
        this.ctx.moveTo(w * 0.6, h * 0.3);
        this.ctx.lineTo(w * 0.75, h * 0.15);
        this.ctx.stroke();
    }

    drawLabel(comp) {
        this.ctx.font = `${comp.fontSize || 14}px ${comp.fontFamily || 'Arial'}`;
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'top';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText(comp.text || 'Label', 0, 0);
    }

    // Draw component terminals
    drawTerminals(comp) {
        if (!comp.terminals || comp.terminals.length === 0) return;

        const terminalRadius = 7; // larger, easier to see/click

        comp.terminals.forEach((terminal) => {
            const theme = this.state.settings.theme;
            const fill = terminal.color || (theme === 'dark' ? '#00c853' : '#2e7d32');
            const stroke = '#ffffff';

            this.ctx.save();
            this.ctx.lineWidth = 2.5;
            this.ctx.fillStyle = fill;
            this.ctx.strokeStyle = stroke;

            // dot
            this.ctx.beginPath();
            this.ctx.arc(terminal.x, terminal.y, terminalRadius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();

            // subtle glow ring for visibility
            this.ctx.globalAlpha = 0.2;
            this.ctx.beginPath();
            this.ctx.arc(terminal.x, terminal.y, terminalRadius + 4, 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.restore();
        });
    }

    // Draw component value/label text
    drawComponentText(comp) {
        const { w, h } = comp;
        const text = comp.value || comp.label || '';

        this.ctx.font = '11px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'top';
        this.ctx.fillStyle = this.state.settings.theme === 'dark' ? '#ffffff' : '#000000';
        this.ctx.fillText(text, w / 2, h + 5);
    }

    // Render wire
    renderWire(wire) {
        const fromComp = this.state.getComponent(wire.from.componentId);
        const toComp = this.state.getComponent(wire.to.componentId);

        if (!fromComp || !toComp) return;

        // Get terminal positions dynamically
        const fromTerminal = this.getWireTerminalPosition(fromComp, wire.from.terminalIndex);
        const toTerminal = this.getWireTerminalPosition(toComp, wire.to.terminalIndex);

        if (!fromTerminal || !toTerminal) return;

        const selected = this.state.selectedWires.includes(wire.id);
        
        // Check if wire has routing issues (crosses components)
        const hasRoutingIssues = this.checkWireRoutingIssues(wire, fromTerminal, toTerminal);

        this.ctx.save();
        
        // Color wire based on state
        if (selected) {
            this.ctx.strokeStyle = '#4CAF50';
        } else if (hasRoutingIssues) {
            this.ctx.strokeStyle = '#FF9800'; // Orange for routing issues
        } else if (wire.diagnostic && wire.diagnostic.severity === 'error') {
            this.ctx.strokeStyle = '#F44336'; // Red for errors
        } else {
            this.ctx.strokeStyle = this.state.settings.theme === 'dark' ? '#00ff00' : '#0066cc';
        }
        
        this.ctx.lineWidth = selected ? 4 : 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        
        // Use dashed line for wires with issues
        if (hasRoutingIssues) {
            this.ctx.setLineDash([8, 4]);
        }

        // Use route if available (from WireRouter)
        if (wire.route && wire.route.length > 0) {
            // Draw wire with routed path - ENFORCE ORTHOGONAL from terminals
            this.ctx.beginPath();
            this.ctx.moveTo(fromTerminal.x, fromTerminal.y);

            // Connect to first route point ORTHOGONALLY (no diagonal)
            const firstPoint = wire.route[0];
            if (wire.route.length > 1) {
                // Determine if we should go horizontal or vertical first
                const dx = Math.abs(firstPoint.x - fromTerminal.x);
                const dy = Math.abs(firstPoint.y - fromTerminal.y);
                
                if (dx > dy) {
                    // Go horizontal first, then vertical
                    this.ctx.lineTo(firstPoint.x, fromTerminal.y);
                    this.ctx.lineTo(firstPoint.x, firstPoint.y);
                } else {
                    // Go vertical first, then horizontal
                    this.ctx.lineTo(fromTerminal.x, firstPoint.y);
                    this.ctx.lineTo(firstPoint.x, firstPoint.y);
                }
            } else {
                // Single waypoint - connect orthogonally
                const dx = Math.abs(firstPoint.x - fromTerminal.x);
                const dy = Math.abs(firstPoint.y - fromTerminal.y);
                if (dx > dy) {
                    this.ctx.lineTo(firstPoint.x, fromTerminal.y);
                    this.ctx.lineTo(firstPoint.x, firstPoint.y);
                } else {
                    this.ctx.lineTo(fromTerminal.x, firstPoint.y);
                    this.ctx.lineTo(firstPoint.x, firstPoint.y);
                }
            }

            // Draw all intermediate waypoints
            for (let i = 1; i < wire.route.length; i++) {
                this.ctx.lineTo(wire.route[i].x, wire.route[i].y);
            }

            // Connect to end terminal ORTHOGONALLY (no diagonal)
            const lastPoint = wire.route[wire.route.length - 1];
            const dx = Math.abs(toTerminal.x - lastPoint.x);
            const dy = Math.abs(toTerminal.y - lastPoint.y);
            
            if (dx > dy) {
                // Go horizontal first, then vertical
                this.ctx.lineTo(toTerminal.x, lastPoint.y);
                this.ctx.lineTo(toTerminal.x, toTerminal.y);
            } else {
                // Go vertical first, then horizontal
                this.ctx.lineTo(lastPoint.x, toTerminal.y);
                this.ctx.lineTo(toTerminal.x, toTerminal.y);
            }
            
            this.ctx.stroke();
            
            // Reset line dash
            this.ctx.setLineDash([]);

            // Draw waypoint indicators for custom routes
            if (wire.customRoute && selected) {
                wire.route.forEach((point, i) => {
                    if (i === 0 || i === wire.route.length - 1) return; // Skip terminals

                    this.ctx.fillStyle = '#4CAF50';
                    this.ctx.beginPath();
                    this.ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
                    this.ctx.fill();
                });
            }
        } else {
            // NO ROUTE AVAILABLE - Draw orthogonal fallback (NEVER diagonal!)
            // This ensures wires are ALWAYS 90 degrees even without routing
            this.ctx.beginPath();
            this.ctx.moveTo(fromTerminal.x, fromTerminal.y);
            
            // Determine if horizontal-first or vertical-first based on distance
            const dx = Math.abs(toTerminal.x - fromTerminal.x);
            const dy = Math.abs(toTerminal.y - fromTerminal.y);
            
            if (dx > dy) {
                // Horizontal-first L-shape
                this.ctx.lineTo(toTerminal.x, fromTerminal.y);
                this.ctx.lineTo(toTerminal.x, toTerminal.y);
            } else {
                // Vertical-first L-shape
                this.ctx.lineTo(fromTerminal.x, toTerminal.y);
                this.ctx.lineTo(toTerminal.x, toTerminal.y);
            }
            
            this.ctx.stroke();
        }

        // Draw voltage/current indicators if measured
        if (wire.voltage !== null || wire.current !== null) {
            const midPoint = this.getWireMidpoint(wire, fromTerminal, toTerminal);

            this.ctx.save();
            this.ctx.font = '10px monospace';
            this.ctx.textAlign = 'center';
            this.ctx.fillStyle = '#FF5722';

            if (this.state.settings.showCurrents && wire.current != null && !isNaN(wire.current)) {
                this.ctx.fillText(
                    Utils.formatElectricalValue(wire.current, 'A'),
                    midPoint.x,
                    midPoint.y - 8
                );
            }
            if (this.state.settings.showVoltages && wire.voltage != null && !isNaN(wire.voltage)) {
                this.ctx.fillText(
                    Utils.formatElectricalValue(wire.voltage, 'V'),
                    midPoint.x,
                    midPoint.y + 15
                );
            }

            this.ctx.restore();
        }

        this.ctx.restore();
    }

    // Render hydraulic connections (pipes) between components
    renderConnection(conn) {
        if (!conn.from || !conn.to) {
            console.warn('[renderConnection] Invalid connection: missing from/to');
            return;
        }

        const fromComp = this.state.getComponent(conn.from.compId);
        const toComp = this.state.getComponent(conn.to.compId);

        if (!fromComp || !toComp) {
            console.warn(`[renderConnection] Component not found: from=${fromComp}, to=${toComp}`);
            return;
        }

        // Get terminal positions from components
        const fromTerms = fromComp.terminals || [];
        const toTerms = toComp.terminals || [];

        if (conn.from.termIndex >= fromTerms.length || conn.to.termIndex >= toTerms.length) {
            console.warn(`[renderConnection] Terminal index out of range`);
            return;
        }

        const fromTerm = fromTerms[conn.from.termIndex];
        const toTerm = toTerms[conn.to.termIndex];

        const fromX = fromComp.x + (fromTerm.x || 0);
        const fromY = fromComp.y + (fromTerm.y || 0);
        const toX = toComp.x + (toTerm.x || 0);
        const toY = toComp.y + (toTerm.y || 0);

        console.log(`[renderConnection] Drawing pipe from (${fromX},${fromY}) to (${toX},${toY})`);

        this.ctx.save();

        // Color based on terminal type
        const fromType = fromTerm.type || 'Default';
        let strokeColor = '#666666';
        
        if (fromType.includes('Pressure') || fromType.includes('Outlet') || fromType.includes('Cap-End')) {
            strokeColor = '#d41616'; // Red for pressure
        } else if (fromType.includes('Return') || fromType.includes('Tank') || fromType.includes('Rod-End')) {
            strokeColor = '#1a472a'; // Dark green for return
        } else if (fromType.includes('Inlet') || fromType.includes('Suction')) {
            strokeColor = '#8B7355'; // Brown for suction
        }

        this.ctx.strokeStyle = strokeColor;
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        // Draw smooth bezier curve for pipe
        const cp1x = fromX + (toX - fromX) * 0.33;
        const cp1y = fromY;
        const cp2x = toX - (toX - fromX) * 0.33;
        const cp2y = toY;

        this.ctx.beginPath();
        this.ctx.moveTo(fromX, fromY);
        this.ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, toX, toY);
        this.ctx.stroke();

        // Draw arrowhead at destination
        const angle = Math.atan2(toY - cp2y, toX - cp2x);
        const arrowSize = 8;
        const arrowX1 = toX - arrowSize * Math.cos(angle - Math.PI / 6);
        const arrowY1 = toY - arrowSize * Math.sin(angle - Math.PI / 6);
        const arrowX2 = toX - arrowSize * Math.cos(angle + Math.PI / 6);
        const arrowY2 = toY - arrowSize * Math.sin(angle + Math.PI / 6);

        this.ctx.fillStyle = strokeColor;
        this.ctx.beginPath();
        this.ctx.moveTo(toX, toY);
        this.ctx.lineTo(arrowX1, arrowY1);
        this.ctx.lineTo(arrowX2, arrowY2);
        this.ctx.closePath();
        this.ctx.fill();

        // Draw terminal dots
        this.ctx.fillStyle = strokeColor;
        this.ctx.beginPath();
        this.ctx.arc(fromX, fromY, 4, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = strokeColor;
        this.ctx.beginPath();
        this.ctx.arc(toX, toY, 4, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();
    }

    // Get wire terminal position dynamically from component (with rotation support)
    // PROFESSIONAL STANDARD: Terminals must rotate with component body
    getWireTerminalPosition(component, terminalIndex) {
        if (!component.terminals || !component.terminals[terminalIndex]) return null;

        const terminal = component.terminals[terminalIndex];
        let termX, termY;

        // Handle rotation using proper 2D rotation matrix
        if (component.rotation && component.rotation !== 0) {
            const angle = component.rotation * Math.PI / 180;
            
            // Component center point
            const cx = component.w / 2;
            const cy = component.h / 2;
            
            // Terminal position relative to component center
            const tx = terminal.x - cx;
            const ty = terminal.y - cy;
            
            // Apply 2D rotation matrix:
            // [x'] = [cos θ  -sin θ] [x]
            // [y']   [sin θ   cos θ] [y]
            const rotatedX = tx * Math.cos(angle) - ty * Math.sin(angle);
            const rotatedY = tx * Math.sin(angle) + ty * Math.cos(angle);
            
            // Convert back to absolute position
            termX = component.x + rotatedX + cx;
            termY = component.y + rotatedY + cy;
        } else {
            // No rotation - simple offset
            termX = component.x + terminal.x;
            termY = component.y + terminal.y;
        }

        return { x: termX, y: termY };
    }

    // Get midpoint of wire for label placement
    getWireMidpoint(wire, fromTerminal, toTerminal) {
        if (wire.route && wire.route.length > 0) {
            const midIndex = Math.floor(wire.route.length / 2);
            return wire.route[midIndex];
        } else {
            return {
                x: (fromTerminal.x + toTerminal.x) / 2,
                y: (fromTerminal.y + toTerminal.y) / 2
            };
        }
    }
    
    /**
     * Check if wire route crosses through any components
     */
    checkWireRoutingIssues(wire, fromTerminal, toTerminal) {
        if (!wire.route || wire.route.length < 2) return false;
        
        const fromComp = this.state.getComponent(wire.from.componentId);
        const toComp = this.state.getComponent(wire.to.componentId);
        
        // Check each wire segment
        for (let i = 0; i < wire.route.length - 1; i++) {
            const p1 = wire.route[i];
            const p2 = wire.route[i + 1];
            
            // Check if segment crosses any component (except start and end components)
            for (const comp of this.state.components) {
                if (comp.id === fromComp.id || comp.id === toComp.id) continue;
                
                // Check if line segment intersects component rectangle
                if (this.lineIntersectsRect(p1, p2, comp)) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    /**
     * Check if line segment intersects rectangle
     */
    lineIntersectsRect(p1, p2, rect) {
        const left = rect.x;
        const right = rect.x + rect.w;
        const top = rect.y;
        const bottom = rect.y + rect.h;
        
        // Check if either endpoint is inside rectangle
        if (this.pointInRect(p1, rect) || this.pointInRect(p2, rect)) {
            return true;
        }
        
        // Check intersection with each edge of rectangle
        const edges = [
            { x1: left, y1: top, x2: right, y2: top },       // top edge
            { x1: right, y1: top, x2: right, y2: bottom },   // right edge
            { x1: left, y1: bottom, x2: right, y2: bottom }, // bottom edge
            { x1: left, y1: top, x2: left, y2: bottom }      // left edge
        ];
        
        for (const edge of edges) {
            if (this.linesIntersect(
                p1.x, p1.y, p2.x, p2.y,
                edge.x1, edge.y1, edge.x2, edge.y2
            )) {
                return true;
            }
        }
        
        return false;
    }
    
    /**
     * Check if point is inside rectangle
     */
    pointInRect(point, rect) {
        return point.x >= rect.x && point.x <= rect.x + rect.w &&
               point.y >= rect.y && point.y <= rect.y + rect.h;
    }
    
    /**
     * Check if two line segments intersect
     */
    linesIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
        const denom = (y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1);
        if (denom === 0) return false; // Parallel lines
        
        const ua = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / denom;
        const ub = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / denom;
        
        return ua >= 0 && ua <= 1 && ub >= 0 && ub <= 1;
    }

    // Render selection indicators
    renderSelection() {
        const selected = this.state.getSelectedComponents();

        selected.forEach(comp => {
            this.ctx.save();
            this.ctx.strokeStyle = '#2196F3';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([5, 5]);

            const padding = 5;
            this.ctx.strokeRect(
                comp.x - padding,
                comp.y - padding,
                comp.w + padding * 2,
                comp.h + padding * 2
            );

            this.ctx.restore();
        });
    }

    // Render measurement values
    renderMeasurements() {
        this.ctx.save();
        this.ctx.font = '10px monospace';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'bottom';

        this.state.components.forEach(comp => {
            if (this.state.settings.showVoltages) {
                const voltage = this.state.getVoltage(comp.id);
                if (voltage !== 0) {
                    this.ctx.fillStyle = '#2196F3';
                    const text = Utils.formatElectricalValue(voltage, 'V');
                    this.ctx.fillText(text, comp.x + comp.w / 2, comp.y - 5);
                }
            }

            if (this.state.settings.showCurrents) {
                const current = this.state.getCurrent(comp.id);
                if (current !== 0) {
                    this.ctx.fillStyle = '#FF5722';
                    const text = Utils.formatElectricalValue(current, 'A');
                    this.ctx.fillText(text, comp.x + comp.w / 2, comp.y + comp.h + 15);
                }
            }
        });

        this.ctx.restore();
    }

    // ==================== NEW ELECTRICAL COMPONENT RENDERERS ====================

    drawACSource(comp) {
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) * 0.35;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Sine wave inside
        this.ctx.beginPath();
        for (let x = -radius; x <= radius; x += 2) {
            const y = Math.sin(x / radius * Math.PI * 2) * radius * 0.4;
            if (x === -radius) {
                this.ctx.moveTo(cx + x, cy + y);
            } else {
                this.ctx.lineTo(cx + x, cy + y);
            }
        }
        this.ctx.stroke();
    }

    drawThreePhaseSource(comp) {
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) * 0.3;

        // Three circles
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // 3~ symbol
        this.ctx.save();
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('3~', cx, cy);
        this.ctx.restore();
    }

    drawCircuitBreaker(comp) {
        const { w, h } = comp;
        const cx = w / 2;

        // Vertical line
        this.ctx.beginPath();
        this.ctx.moveTo(cx, 0);
        this.ctx.lineTo(cx, h * 0.3);
        this.ctx.stroke();

        // Breaker box
        this.ctx.strokeRect(cx - 15, h * 0.3, 30, h * 0.4);
        this.ctx.fillRect(cx - 15, h * 0.3, 30, h * 0.4);

        // Bottom line
        this.ctx.beginPath();
        this.ctx.moveTo(cx, h * 0.7);
        this.ctx.lineTo(cx, h);
        this.ctx.stroke();

        // CB label
        this.ctx.save();
        this.ctx.font = 'bold 10px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('CB', cx, h * 0.5);
        this.ctx.restore();
    }

    drawRCD(comp) {
        const { w, h } = comp;

        // Two vertical lines for L and N
        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.3, 0);
        this.ctx.lineTo(w * 0.3, h * 0.25);
        this.ctx.moveTo(w * 0.7, 0);
        this.ctx.lineTo(w * 0.7, h * 0.25);
        this.ctx.stroke();

        // RCD box
        this.ctx.strokeRect(5, h * 0.25, w - 10, h * 0.5);
        this.ctx.fillRect(5, h * 0.25, w - 10, h * 0.5);

        // Bottom lines
        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.3, h * 0.75);
        this.ctx.lineTo(w * 0.3, h);
        this.ctx.moveTo(w * 0.7, h * 0.75);
        this.ctx.lineTo(w * 0.7, h);
        this.ctx.stroke();

        // RCD label
        this.ctx.save();
        this.ctx.font = 'bold 10px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('RCD', w / 2, h * 0.5);
        this.ctx.restore();
    }

    drawContactor(comp) {
        const { w, h } = comp;

        // Coil at top
        this.ctx.strokeRect(10, 5, w - 20, 20);
        this.ctx.save();
        this.ctx.font = '10px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('A1-A2', w / 2, 18);
        this.ctx.restore();

        // Three contacts at bottom
        const spacing = w / 4;
        for (let i = 0; i < 3; i++) {
            const x = spacing + i * spacing;
            // Contact symbol
            this.ctx.beginPath();
            this.ctx.moveTo(x, h - 30);
            this.ctx.lineTo(x, h - 20);
            this.ctx.moveTo(x - 8, h - 20);
            this.ctx.lineTo(x + 8, h - 15);
            this.ctx.moveTo(x, h - 15);
            this.ctx.lineTo(x, h);
            this.ctx.stroke();
        }

        // Box around contacts
        this.ctx.strokeRect(5, 30, w - 10, h - 35);
    }

    drawVFD(comp) {
        const { w, h } = comp;

        // Main box
        this.ctx.strokeRect(0, 0, w, h);
        this.ctx.fillRect(0, 0, w, h);

        // VFD label
        this.ctx.save();
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('VFD', w / 2, h / 2);
        this.ctx.restore();

        // Input terminals (left)
        this.ctx.beginPath();
        this.ctx.moveTo(0, h * 0.25);
        this.ctx.lineTo(-5, h * 0.25);
        this.ctx.moveTo(0, h * 0.5);
        this.ctx.lineTo(-5, h * 0.5);
        this.ctx.moveTo(0, h * 0.75);
        this.ctx.lineTo(-5, h * 0.75);
        this.ctx.stroke();

        // Output terminals (right)
        this.ctx.beginPath();
        this.ctx.moveTo(w, h * 0.25);
        this.ctx.lineTo(w + 5, h * 0.25);
        this.ctx.moveTo(w, h * 0.5);
        this.ctx.lineTo(w + 5, h * 0.5);
        this.ctx.moveTo(w, h * 0.75);
        this.ctx.lineTo(w + 5, h * 0.75);
        this.ctx.stroke();
    }

    drawTimer(comp) {
        const { w, h } = comp;

        // Box
        this.ctx.strokeRect(5, 5, w - 10, h - 10);
        this.ctx.fillRect(5, 5, w - 10, h - 10);

        // Clock symbol
        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) * 0.25;

        this.ctx.beginPath();
        this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Clock hands
        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy);
        this.ctx.lineTo(cx, cy - radius * 0.6);
        this.ctx.moveTo(cx, cy);
        this.ctx.lineTo(cx + radius * 0.5, cy);
        this.ctx.stroke();
    }

    drawPushButton(comp) {
        const { w, h } = comp;
        const cx = w / 2;

        // Button circle
        this.ctx.beginPath();
        this.ctx.arc(cx, h / 2, 15, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.fill();

        // Terminal
        this.ctx.beginPath();
        this.ctx.moveTo(cx, h - 5);
        this.ctx.lineTo(cx, h);
        this.ctx.stroke();
    }

    drawCT(comp) {
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;

        // Primary conductor (horizontal)
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.lineWidth = 4;
        this.ctx.stroke();
        this.ctx.lineWidth = 2;

        // CT circle around it
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, Math.min(w, h) * 0.35, 0, Math.PI * 2);
        this.ctx.stroke();

        // Secondary terminals (vertical)
        this.ctx.beginPath();
        this.ctx.moveTo(cx, 0);
        this.ctx.lineTo(cx, cy - Math.min(w, h) * 0.35);
        this.ctx.moveTo(cx, cy + Math.min(w, h) * 0.35);
        this.ctx.lineTo(cx, h);
        this.ctx.stroke();
    }

    drawPowerMeter(comp) {
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;

        // Meter box
        this.ctx.strokeRect(5, 5, w - 10, h - 10);
        this.ctx.fillRect(5, 5, w - 10, h - 10);

        // W or kWh symbol
        this.ctx.save();
        this.ctx.font = 'bold 18px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        const label = comp.type === 'ENERGY_METER' ? 'kWh' : 'W';
        this.ctx.fillText(label, cx, cy);
        this.ctx.restore();
    }

    // ==================== NEW ELECTRONICS COMPONENT RENDERERS ====================

    drawPotentiometer(comp) {
        const { w, h } = comp;
        this.drawResistor(comp);

        // Arrow pointing to middle
        this.ctx.beginPath();
        this.ctx.moveTo(w / 2, h);
        this.ctx.lineTo(w / 2 - 5, h - 8);
        this.ctx.lineTo(w / 2 + 5, h - 8);
        this.ctx.closePath();
        this.ctx.fill();
    }

    drawZener(comp) {
        const { w, h } = comp;
        const cy = h / 2;

        // Diode triangle
        this.ctx.beginPath();
        this.ctx.moveTo(0, cy);
        this.ctx.lineTo(w * 0.4, cy);
        this.ctx.moveTo(w * 0.4, cy - 12);
        this.ctx.lineTo(w * 0.4, cy + 12);
        this.ctx.lineTo(w * 0.6, cy);
        this.ctx.closePath();
        this.ctx.stroke();
        this.ctx.fill();

        // Cathode line with Z-bend
        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.6, cy - 12);
        this.ctx.lineTo(w * 0.6 - 3, cy - 12);
        this.ctx.lineTo(w * 0.6, cy + 12);
        this.ctx.lineTo(w * 0.6 + 3, cy + 12);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.6, cy);
        this.ctx.lineTo(w, cy);
        this.ctx.stroke();
    }

    draw555Timer(comp) {
        const { w, h } = comp;

        // IC body
        this.ctx.strokeRect(10, 10, w - 20, h - 20);
        this.ctx.fillRect(10, 10, w - 20, h - 20);

        // 555 label
        this.ctx.save();
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('555', w / 2, h / 2);
        this.ctx.restore();

        // Pin indicators
        for (let i = 0; i < 4; i++) {
            const y = 15 + i * ((h - 30) / 3);
            this.ctx.fillRect(5, y, 5, 3);
            this.ctx.fillRect(w - 10, y, 5, 3);
        }
    }

    drawVoltageRegulator(comp) {
        const { w, h } = comp;

        // TO-220 package shape
        this.ctx.strokeRect(15, 5, w - 30, h - 30);
        this.ctx.fillRect(15, 5, w - 30, h - 30);

        // Heat sink tab
        this.ctx.strokeRect(10, 5, w - 20, 10);

        // Label
        this.ctx.save();
        this.ctx.font = 'bold 10px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        this.ctx.fillText('REG', w / 2, h / 2);
        this.ctx.restore();
    }

    drawLogicGate(comp, type) {
        const { w, h } = comp;

        if (this.state.settings.symbolStandard === 'IEC') {
            // IEC: Rectangle with symbol
            this.ctx.strokeRect(w * 0.2, 10, w * 0.6, h - 20);
            this.ctx.fillRect(w * 0.2, 10, w * 0.6, h - 20); // Fill based on theme

            // Symbol
            let symbol = '';
            switch (type) {
                case 'AND': symbol = '&'; break;
                case 'OR': symbol = '≥1'; break;
                case 'NOT': symbol = '1'; break;
                case 'XOR': symbol = '=1'; break;
                default: symbol = type;
            }

            this.ctx.beginPath();
            // Inputs
            this.ctx.moveTo(0, h * 0.3);
            this.ctx.lineTo(w * 0.2, h * 0.3);
            this.ctx.moveTo(0, h * 0.7);
            this.ctx.lineTo(w * 0.2, h * 0.7);
            // Output
            this.ctx.moveTo(w * 0.8, h / 2);
            this.ctx.lineTo(w, h / 2);
            this.ctx.stroke();

            this.ctx.save();
            this.ctx.font = 'bold 20px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillStyle = this.ctx.strokeStyle;
            this.ctx.fillText(symbol, w / 2, h / 2);
            this.ctx.restore();

        } else {
            // ANSI: Distinctive Shape
            // AND gate shape
            this.ctx.beginPath();
            this.ctx.moveTo(10, 10);
            this.ctx.lineTo(w * 0.5, 10);
            this.ctx.arc(w * 0.5, h / 2, h / 2 - 10, -Math.PI / 2, Math.PI / 2);
            this.ctx.lineTo(10, h - 10);
            this.ctx.closePath();
            this.ctx.stroke();
            this.ctx.fill();

            // Label (optional for ANSI as shape is distinct, but keeping for clarity)
            this.ctx.save();
            this.ctx.font = 'bold 10px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillStyle = this.ctx.strokeStyle;
            // this.ctx.fillText(type, w * 0.35, h / 2 + 3); // Removed text for cleaner ANSI look or keep? Keeping it for now.
            this.ctx.restore();
        }
    }

    drawSensor(comp) {
        const { w, h } = comp;

        // Sensor box
        this.ctx.strokeRect(10, 10, w - 20, h - 20);
        this.ctx.fillRect(10, 10, w - 20, h - 20);

        // Sensor symbol (circle in center)
        this.ctx.beginPath();
        this.ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.2, 0, Math.PI * 2);
        this.ctx.stroke();
    }

    drawLEDIndicator(comp) {
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;

        // Circle
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, Math.min(w, h) * 0.4, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.fill();

        // Light rays
        for (let i = 0; i < 8; i++) {
            const angle = i * Math.PI / 4;
            const r1 = Math.min(w, h) * 0.45;
            const r2 = Math.min(w, h) * 0.55;
            this.ctx.beginPath();
            this.ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
            this.ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
            this.ctx.stroke();
        }
    }

    drawBuzzer(comp) {
        const { w, h } = comp;
        const cx = w / 2;
        const cy = h / 2;

        // Buzzer body
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, Math.min(w, h) * 0.35, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.fill();

        // Sound waves
        for (let i = 1; i <= 2; i++) {
            this.ctx.beginPath();
            this.ctx.arc(cx + 10, cy, 5 + i * 5, -Math.PI / 4, Math.PI / 4, false);
            this.ctx.stroke();
        }
    }

    drawGenericComponent(comp) {
        const { w, h } = comp;

        // Generic box
        this.ctx.strokeRect(5, 5, w - 10, h - 10);
        this.ctx.fillRect(5, 5, w - 10, h - 10);

        // Component type text
        this.ctx.save();
        this.ctx.font = '10px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = this.ctx.strokeStyle;
        const label = comp.type.replace(/_/g, ' ').substring(0, 8);
        this.ctx.fillText(label, w / 2, h / 2);
        this.ctx.restore();
    }
}
