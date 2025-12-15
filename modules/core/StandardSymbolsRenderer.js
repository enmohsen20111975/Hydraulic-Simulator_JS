/**
 * Hydraulic Symbol Renderer (IEC 1219-1)
 * Renders standard hydraulic and pneumatic component symbols
 * Electrical symbols removed - hydraulic focus only
 */

// Electrical KiCAD symbols removed (not needed for hydraulic simulator)
// import KiCadIndustrialComponents from '../components/kicad-symbols/IndustrialComponents.js';
// import KiCadPassiveComponents from '../components/kicad-symbols/PassiveComponents.js';
// import KiCadSemiconductors from '../components/kicad-symbols/Semiconductors.js';
// import KiCadDigitalLogic from '../components/kicad-symbols/DigitalLogic.js';
// import KiCadControlDevices from '../components/kicad-symbols/ControlDevices.js';
// import KiCadHelpers from '../components/kicad-symbols/Helpers.js';

export class StandardSymbolsRenderer {
    constructor(standard = 'IEC') {
        this.standard = standard; // 'IEC' for hydraulic systems
        this.symbolColor = '#000000';
        this.terminalColor = '#ff0000';
        this.lineWidth = 2;
        
        // Electrical KiCAD symbols removed - hydraulic only
        this.kiCad = {
            industrial: null,
            passive: null,
            semiconductors: null,
            digital: null,
            control: null,
            helpers: null
        };
    }

    setStandard(standard) {
        this.standard = standard;
    }

    setColors(symbolColor, terminalColor) {
        this.symbolColor = symbolColor;
        this.terminalColor = terminalColor;
    }

    // ==================== HYDRAULIC SYMBOLS ====================

    /**
     * Generic Component Renderer
     * Fallback for any component not specifically handled
     */
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const radius = Math.min(comp.w, comp.h) / 3;

        // Circle
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // + symbol (top)
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', cx, cy - radius/2);

        // − symbol (bottom)
        ctx.fillText('−', cx, cy + radius/2);

        // Terminal lines
        ctx.strokeStyle = this.terminalColor;
        ctx.beginPath();
        
        // Top terminal (positive)
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, cy - radius);
        
        // Bottom terminal (negative)
        ctx.moveTo(cx, cy + radius);
        ctx.lineTo(cx, comp.h);
        ctx.stroke();

        // Voltage label
        if (comp.voltage) {
            ctx.font = '12px Arial';
            ctx.fillStyle = this.symbolColor;
            ctx.fillText(`${comp.voltage}V`, cx + radius + 10, cy);
        }

        ctx.restore();
    }

    /**
     * AC Voltage Source (IEC 60617)
     * Symbol: Circle with sine wave
     */
    renderACSource(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.terminalColor;
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const radius = Math.min(comp.w, comp.h) / 3;

        // Circle
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Sine wave inside circle
        ctx.strokeStyle = this.symbolColor;
        ctx.beginPath();
        for (let i = -10; i <= 10; i++) {
            const angle = i * Math.PI / 10;
            const x = cx + (i * radius / 10);
            const y = cy + (radius / 3) * Math.sin(angle);
            if (i === -10) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();

        // Terminal lines
        ctx.strokeStyle = this.terminalColor;
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, cy - radius);
        ctx.moveTo(cx, cy + radius);
        ctx.lineTo(cx, comp.h);
        ctx.stroke();

        // Voltage and frequency label
        if (comp.voltage || comp.frequency) {
            ctx.font = '10px Arial';
            ctx.fillStyle = this.symbolColor;
            ctx.fillText(`${comp.voltage || '230'}V`, cx + radius + 10, cy - 5);
            ctx.fillText(`${comp.frequency || '50'}Hz`, cx + radius + 10, cy + 8);
        }

        ctx.restore();
    }

    /**
     * 3-Phase Source (IEC 60617)
     * Symbol: Circle with "3~" symbol, three top terminals
     */
    render3PhaseSource(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const radius = Math.min(comp.w, comp.h) / 3;

        // Circle
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // "3~" symbol
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('3~', cx, cy);

        // Three top terminals (U, V, W)
        const spacing = comp.w / 4;
        const terminalY = cy - radius;
        const terminals = [
            { x: cx - spacing, label: 'U' },
            { x: cx, label: 'V' },
            { x: cx + spacing, label: 'W' }
        ];

        ctx.strokeStyle = this.terminalColor;
        ctx.font = '10px Arial';
        
        terminals.forEach(term => {
            // Terminal line
            ctx.beginPath();
            ctx.moveTo(term.x, 0);
            ctx.lineTo(term.x, terminalY);
            ctx.stroke();

            // Terminal label
            ctx.fillStyle = this.terminalColor;
            ctx.fillText(term.label, term.x, 8);
        });

        // Bottom terminal (neutral)
        ctx.beginPath();
        ctx.moveTo(cx, cy + radius);
        ctx.lineTo(cx, comp.h);
        ctx.stroke();
        
        ctx.fillText('N', cx, comp.h - 8);

        // Voltage label
        if (comp.voltage) {
            ctx.font = '11px Arial';
            ctx.fillStyle = this.symbolColor;
            ctx.fillText(`${comp.voltage}V`, comp.w + 5, cy);
        }

        ctx.restore();
    }

    /**
     * Battery (IEC 60617)
     * Symbol: Long and short parallel lines
     */
    renderBattery(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const cellSpacing = 8;

        // Top terminal (positive)
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, cy - 15);
        ctx.stroke();

        // Positive plate (long line)
        ctx.lineWidth = this.lineWidth + 1;
        ctx.beginPath();
        ctx.moveTo(cx - 15, cy - 10);
        ctx.lineTo(cx + 15, cy - 10);
        ctx.stroke();

        // Negative plate (short line)
        ctx.lineWidth = this.lineWidth;
        ctx.beginPath();
        ctx.moveTo(cx - 10, cy + 10);
        ctx.lineTo(cx + 10, cy + 10);
        ctx.stroke();

        // Bottom terminal (negative)
        ctx.beginPath();
        ctx.moveTo(cx, cy + 15);
        ctx.lineTo(cx, comp.h);
        ctx.stroke();

        // + and - labels
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('+', cx - 20, cy - 10);
        ctx.fillText('−', cx - 20, cy + 10);

        // Voltage label
        if (comp.voltage) {
            ctx.font = '11px Arial';
            ctx.fillText(`${comp.voltage}V`, cx + 25, cy);
        }

        ctx.restore();
    }

    // ==================== PROTECTION DEVICES ====================

    /**
     * Circuit Breaker - MCB/MCCB (IEC 60617)
     * Symbol: Rectangle with "CB" or switch symbol
     */
    renderCircuitBreaker(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const boxWidth = comp.w * 0.5;
        const boxHeight = comp.h * 0.4;

        // Top terminal
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, cy - boxHeight / 2);
        ctx.stroke();

        // Main body - rectangle
        ctx.strokeRect(
            cx - boxWidth / 2,
            cy - boxHeight / 2,
            boxWidth,
            boxHeight
        );

        // "CB" label inside
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CB', cx, cy);

        // Bottom terminal
        ctx.beginPath();
        ctx.moveTo(cx, cy + boxHeight / 2);
        ctx.lineTo(cx, comp.h);
        ctx.stroke();

        // Rating label
        if (comp.rating) {
            ctx.font = '10px Arial';
            ctx.fillText(comp.rating, cx + boxWidth / 2 + 15, cy);
        }

        // Terminal labels
        ctx.font = '9px Arial';
        ctx.fillText('IN', cx + 10, 8);
        ctx.fillText('OUT', cx + 10, comp.h - 8);

        ctx.restore();
    }

    /**
     * Fuse (IEC 60617)
     * Symbol: Rectangle with line through center
     */
    renderFuse(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const boxWidth = comp.w * 0.4;
        const boxHeight = comp.h * 0.5;

        // Top terminal
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, cy - boxHeight / 2);
        ctx.stroke();

        // Rectangle body
        ctx.strokeRect(
            cx - boxWidth / 2,
            cy - boxHeight / 2,
            boxWidth,
            boxHeight
        );

        // Fuse element (line through center)
        ctx.beginPath();
        ctx.moveTo(cx, cy - boxHeight / 3);
        ctx.lineTo(cx, cy + boxHeight / 3);
        ctx.stroke();

        // Bottom terminal
        ctx.beginPath();
        ctx.moveTo(cx, cy + boxHeight / 2);
        ctx.lineTo(cx, comp.h);
        ctx.stroke();

        // Rating label
        if (comp.rating) {
            ctx.font = '10px Arial';
            ctx.textAlign = 'center';
            ctx.fillStyle = this.symbolColor;
            ctx.fillText(comp.rating, cx + boxWidth / 2 + 12, cy);
        }

        ctx.restore();
    }

    // ==================== MOTORS ====================

    /**
     * Motor - 1 Phase (IEC 60617)
     * Symbol: Circle with "M", two terminals
     */
    render1PhaseMotor(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const radius = Math.min(comp.w, comp.h) / 2.5;

        // Circle
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // "M" letter inside
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', cx, cy);

        // Two top terminals
        const spacing = radius * 0.8;
        
        ctx.strokeStyle = this.terminalColor;
        
        // Left terminal (L)
        ctx.beginPath();
        ctx.moveTo(cx - spacing, 0);
        ctx.lineTo(cx - spacing, cy - radius);
        ctx.stroke();

        // Right terminal (N)
        ctx.beginPath();
        ctx.moveTo(cx + spacing, 0);
        ctx.lineTo(cx + spacing, cy - radius);
        ctx.stroke();

        // Terminal labels
        ctx.font = '10px Arial';
        ctx.fillText('L', cx - spacing, 8);
        ctx.fillText('N', cx + spacing, 8);

        // Rating label
        if (comp.power || comp.rating) {
            ctx.font = '11px Arial';
            ctx.fillStyle = this.symbolColor;
            const label = comp.power || comp.rating;
            ctx.fillText(label, cx, cy + radius + 15);
        }

        ctx.restore();
    }

    /**
     * Motor - 3 Phase (IEC 60617)
     * Symbol: Circle with "M", three top terminals (U, V, W)
     * Uses professional KiCAD Industrial Components
     */
    render3PhaseMotor(ctx, comp) {
        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const size = Math.min(comp.w, comp.h);
        
        // Use YOUR professional KiCAD 3-phase motor symbol
        this.kiCad.industrial.motor3Phase(ctx, cx, cy, size);
        
        // Add rating label if provided
        if (comp.properties && (comp.properties.power || comp.properties.rating)) {
            ctx.save();
            ctx.font = '11px Arial';
            ctx.fillStyle = this.symbolColor;
            ctx.textAlign = 'center';
            const label = comp.properties.power || comp.properties.rating;
            ctx.fillText(label, cx, cy + size/2 + 15);
            ctx.restore();
        }
    }

    // ==================== PASSIVE COMPONENTS ====================

    /**
     * Resistor (IEC 60617)
     * Symbol: Rectangle
     */
    renderResistor_IEC(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const boxWidth = comp.w * 0.6;
        const boxHeight = comp.h * 0.25;

        // Left terminal
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(cx - boxWidth / 2, cy);
        ctx.stroke();

        // Rectangle body
        ctx.strokeRect(
            cx - boxWidth / 2,
            cy - boxHeight / 2,
            boxWidth,
            boxHeight
        );

        // Right terminal
        ctx.beginPath();
        ctx.moveTo(cx + boxWidth / 2, cy);
        ctx.lineTo(comp.w, cy);
        ctx.stroke();

        // Value label
        if (comp.resistance || comp.value) {
            ctx.font = '11px Arial';
            ctx.textAlign = 'center';
            ctx.fillStyle = this.symbolColor;
            const label = comp.resistance || comp.value;
            ctx.fillText(label, cx, cy - boxHeight / 2 - 8);
        }

        ctx.restore();
    }

    /**
     * Resistor (IEEE 315 / ANSI)
     * Symbol: Zigzag line
     */
    renderResistor_IEEE(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cy = comp.h / 2;
        const zigWidth = comp.w * 0.6;
        const zigHeight = comp.h * 0.3;
        const startX = (comp.w - zigWidth) / 2;

        // Left terminal
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(startX, cy);

        // Zigzag pattern (6 peaks)
        const peaks = 6;
        const segmentWidth = zigWidth / (peaks * 2);
        
        for (let i = 0; i <= peaks * 2; i++) {
            const x = startX + i * segmentWidth;
            const y = cy + (i % 2 === 0 ? -zigHeight / 2 : zigHeight / 2);
            ctx.lineTo(x, y);
        }

        // Right terminal
        ctx.lineTo(comp.w, cy);
        ctx.stroke();

        // Value label
        if (comp.resistance || comp.value) {
            ctx.font = '11px Arial';
            ctx.textAlign = 'center';
            ctx.fillStyle = this.symbolColor;
            const label = comp.resistance || comp.value;
            ctx.fillText(label, comp.w / 2, cy - zigHeight / 2 - 8);
        }

        ctx.restore();
    }

    /**
     * Capacitor (IEC 60617)
     * Symbol: Two parallel lines
     */
    renderCapacitor(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;
        const cy = comp.h / 2;
        const plateHeight = comp.h * 0.4;
        const plateSpacing = 8;

        // Left terminal
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(cx - plateSpacing / 2, cy);
        ctx.stroke();

        // Left plate
        ctx.beginPath();
        ctx.moveTo(cx - plateSpacing / 2, cy - plateHeight / 2);
        ctx.lineTo(cx - plateSpacing / 2, cy + plateHeight / 2);
        ctx.stroke();

        // Right plate
        ctx.beginPath();
        ctx.moveTo(cx + plateSpacing / 2, cy - plateHeight / 2);
        ctx.lineTo(cx + plateSpacing / 2, cy + plateHeight / 2);
        ctx.stroke();

        // Right terminal
        ctx.beginPath();
        ctx.moveTo(cx + plateSpacing / 2, cy);
        ctx.lineTo(comp.w, cy);
        ctx.stroke();

        // Value label
        if (comp.capacitance || comp.value) {
            ctx.font = '11px Arial';
            ctx.textAlign = 'center';
            ctx.fillStyle = this.symbolColor;
            const label = comp.capacitance || comp.value;
            ctx.fillText(label, cx, cy - plateHeight / 2 - 8);
        }

        ctx.restore();
    }

    /**
     * Ground Symbol (IEC 60617)
     */
    renderGround(ctx, comp) {
        ctx.save();
        ctx.strokeStyle = this.symbolColor;
        ctx.fillStyle = this.symbolColor;
        ctx.lineWidth = this.lineWidth;

        const cx = comp.w / 2;

        // Vertical line
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, comp.h * 0.4);
        ctx.stroke();

        // Three horizontal lines (decreasing length)
        const baseY = comp.h * 0.4;
        const lineSpacing = comp.h * 0.1;

        ctx.lineWidth = this.lineWidth + 1;
        
        // Top line (longest)
        ctx.beginPath();
        ctx.moveTo(cx - 20, baseY);
        ctx.lineTo(cx + 20, baseY);
        ctx.stroke();

        // Middle line
        ctx.beginPath();
        ctx.moveTo(cx - 13, baseY + lineSpacing);
        ctx.lineTo(cx + 13, baseY + lineSpacing);
        ctx.stroke();

        // Bottom line (shortest)
        ctx.beginPath();
        ctx.moveTo(cx - 6, baseY + lineSpacing * 2);
        ctx.lineTo(cx + 6, baseY + lineSpacing * 2);
        ctx.stroke();

        ctx.restore();
    }

    /**
     * Circuit Breaker - MCB/MCCB (IEC 60617)
     * Uses professional KiCAD Industrial Components
     */
    renderCircuitBreaker(ctx, comp) {
        const cx = comp.w / 2;
        const cy = comp.h / 2;
        
        // Use YOUR professional KiCAD circuit breaker symbol
        this.kiCad.industrial.circuitBreaker(ctx, cx, cy, comp.w, comp.h);
        
        // Add rating label if provided
        if (comp.properties && comp.properties.rating) {
            ctx.save();
            ctx.font = '10px Arial';
            ctx.fillStyle = this.symbolColor;
            ctx.textAlign = 'center';
            ctx.fillText(comp.properties.rating, cx + comp.w/2 + 15, cy);
            ctx.restore();
        }
    }

    /**
     * Contactor (IEC 60617)
     * Uses professional KiCAD Industrial Components
     */
    renderContactor(ctx, comp) {
        const cx = comp.w / 2;
        const cy = comp.h / 2;
        
        // Use YOUR professional KiCAD contactor symbol
        this.kiCad.industrial.contactor(ctx, cx, cy, comp.w, comp.h);
    }

    /**
     * 3-Phase Transformer (IEC 60617)
     * Uses professional KiCAD Industrial Components
     */
    renderTransformer3Phase(ctx, comp) {
        const cx = comp.w / 2;
        const cy = comp.h / 2;
        
        // Use YOUR professional KiCAD transformer symbol
        this.kiCad.industrial.transformer3Phase(ctx, cx, cy, comp.w, comp.h);
        
        // Add rating label if provided
        if (comp.properties && (comp.properties.rating || comp.properties.power)) {
            ctx.save();
            ctx.font = '10px Arial';
            ctx.fillStyle = this.symbolColor;
            ctx.textAlign = 'center';
            const label = comp.properties.rating || comp.properties.power;
            ctx.fillText(label, cx, cy + comp.h/2 + 15);
            ctx.restore();
        }
    }
}

