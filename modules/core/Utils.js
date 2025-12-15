/**
 * Utility Functions Module for Electrical Simulator
 * Common helper functions used across the application
 */

export class Utils {
    // Generate unique ID
    static generateId(prefix = 'item') {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    // Check if point is inside rectangle
    static isPointInRect(px, py, rx, ry, rw, rh) {
        return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
    }

    // Check if point is inside circle
    static isPointInCircle(px, py, cx, cy, radius) {
        const dx = px - cx;
        const dy = py - cy;
        return dx * dx + dy * dy <= radius * radius;
    }

    // Distance between two points
    static distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }

    // Angle between two points (in radians)
    static angle(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    }

    // Rotate point around center
    static rotatePoint(px, py, cx, cy, angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const dx = px - cx;
        const dy = py - cy;
        return {
            x: cx + dx * cos - dy * sin,
            y: cy + dx * sin + dy * cos
        };
    }

    // Get rectangle bounds after rotation
    static getRotatedBounds(x, y, w, h, rotation) {
        const cx = x + w / 2;
        const cy = y + h / 2;
        const corners = [
            { x, y },
            { x: x + w, y },
            { x: x + w, y: y + h },
            { x, y: y + h }
        ];

        const rotated = corners.map(p => this.rotatePoint(p.x, p.y, cx, cy, rotation));
        
        const minX = Math.min(...rotated.map(p => p.x));
        const minY = Math.min(...rotated.map(p => p.y));
        const maxX = Math.max(...rotated.map(p => p.x));
        const maxY = Math.max(...rotated.map(p => p.y));

        return {
            x: minX,
            y: minY,
            w: maxX - minX,
            h: maxY - minY
        };
    }

    // Clamp value between min and max
    static clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    // Lerp (linear interpolation)
    static lerp(start, end, t) {
        return start + (end - start) * t;
    }

    // Deep clone object
    static deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    // Debounce function
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Download file
    static downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    // Check if point is near line segment (for wire selection)
    static isPointNearLineSegment(px, py, x1, y1, x2, y2, threshold = 5) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lengthSquared = dx * dx + dy * dy;
        
        if (lengthSquared === 0) {
            return this.distance(px, py, x1, y1) <= threshold;
        }
        
        let t = ((px - x1) * dx + (py - y1) * dy) / lengthSquared;
        t = Math.max(0, Math.min(1, t));
        
        const nearestX = x1 + t * dx;
        const nearestY = y1 + t * dy;
        
        return this.distance(px, py, nearestX, nearestY) <= threshold;
    }

    // Get point on line at distance t (0 to 1)
    static getPointOnLine(x1, y1, x2, y2, t) {
        return {
            x: x1 + (x2 - x1) * t,
            y: y1 + (y2 - y1) * t
        };
    }

    // Electrical Engineering Utilities

    // Format electrical value with SI prefix (e.g., 1000 Ω -> 1 kΩ)
    static formatElectricalValue(value, unit) {
        // Handle null, undefined, and NaN
        if (value == null || isNaN(value)) {
            return `0 ${unit}`;
        }

        const prefixes = [
            { threshold: 1e12, prefix: 'T', multiplier: 1e-12 },
            { threshold: 1e9, prefix: 'G', multiplier: 1e-9 },
            { threshold: 1e6, prefix: 'M', multiplier: 1e-6 },
            { threshold: 1e3, prefix: 'k', multiplier: 1e-3 },
            { threshold: 1, prefix: '', multiplier: 1 },
            { threshold: 1e-3, prefix: 'm', multiplier: 1e3 },
            { threshold: 1e-6, prefix: 'μ', multiplier: 1e6 },
            { threshold: 1e-9, prefix: 'n', multiplier: 1e9 },
            { threshold: 1e-12, prefix: 'p', multiplier: 1e12 }
        ];

        const absValue = Math.abs(value);
        for (const { threshold, prefix, multiplier } of prefixes) {
            if (absValue >= threshold) {
                const scaled = value * multiplier;
                const rounded = Math.round(scaled * 100) / 100;
                return `${rounded} ${prefix}${unit}`;
            }
        }

        return `${value} ${unit}`;
    }

    // Parse electrical value from string (e.g., "1.5kΩ" -> 1500)
    static parseElectricalValue(str) {
        if (typeof str === 'number') return str;
        
        const match = str.match(/^([-+]?[\d.]+)\s*([a-zA-Zμ]*)/);
        if (!match) return 0;
        
        const value = parseFloat(match[1]);
        const prefix = match[2].toLowerCase();
        
        const multipliers = {
            't': 1e12, 'g': 1e9, 'm': 1e6, 'k': 1e3,
            '': 1,
            'm': 1e-3, 'μ': 1e-6, 'u': 1e-6, 'n': 1e-9, 'p': 1e-12
        };
        
        const multiplier = multipliers[prefix.charAt(0)] || 1;
        return value * multiplier;
    }

    // Calculate parallel resistance (1/Rtotal = 1/R1 + 1/R2 + ...)
    static parallelResistance(...resistances) {
        const sum = resistances.reduce((acc, r) => acc + 1 / r, 0);
        return 1 / sum;
    }

    // Calculate series resistance
    static seriesResistance(...resistances) {
        return resistances.reduce((acc, r) => acc + r, 0);
    }

    // Calculate voltage divider output
    static voltageDivider(vin, r1, r2) {
        return vin * r2 / (r1 + r2);
    }

    // Calculate current through resistor (Ohm's law)
    static ohmsCurrent(voltage, resistance) {
        return voltage / resistance;
    }

    // Calculate voltage across resistor (Ohm's law)
    static ohmsVoltage(current, resistance) {
        return current * resistance;
    }

    // Calculate resistance (Ohm's law)
    static ohmsResistance(voltage, current) {
        return voltage / current;
    }

    // Calculate power
    static power(voltage, current) {
        return voltage * current;
    }

    // Calculate power from voltage and resistance
    static powerFromVR(voltage, resistance) {
        return (voltage * voltage) / resistance;
    }

    // Calculate power from current and resistance
    static powerFromIR(current, resistance) {
        return current * current * resistance;
    }

    // Calculate capacitive reactance (Xc = 1 / (2πfC))
    static capacitiveReactance(frequency, capacitance) {
        return 1 / (2 * Math.PI * frequency * capacitance);
    }

    // Calculate inductive reactance (XL = 2πfL)
    static inductiveReactance(frequency, inductance) {
        return 2 * Math.PI * frequency * inductance;
    }

    // Calculate impedance magnitude
    static impedanceMagnitude(resistance, reactance) {
        return Math.sqrt(resistance * resistance + reactance * reactance);
    }

    // Calculate phase angle (in radians)
    static phaseAngle(resistance, reactance) {
        return Math.atan2(reactance, resistance);
    }

    // Calculate RC time constant
    static rcTimeConstant(resistance, capacitance) {
        return resistance * capacitance;
    }

    // Calculate RL time constant
    static rlTimeConstant(inductance, resistance) {
        return inductance / resistance;
    }

    // Calculate resonant frequency
    static resonantFrequency(inductance, capacitance) {
        return 1 / (2 * Math.PI * Math.sqrt(inductance * capacitance));
    }

    // Color code to resistance value (for resistors)
    static colorCodeToValue(colors) {
        const colorValues = {
            'black': 0, 'brown': 1, 'red': 2, 'orange': 3, 'yellow': 4,
            'green': 5, 'blue': 6, 'violet': 7, 'grey': 8, 'white': 9
        };
        
        const multipliers = {
            'black': 1, 'brown': 10, 'red': 100, 'orange': 1000, 'yellow': 10000,
            'green': 100000, 'blue': 1000000, 'violet': 10000000, 'grey': 100000000,
            'white': 1000000000, 'gold': 0.1, 'silver': 0.01
        };

        if (colors.length < 3) return 0;
        
        const firstDigit = colorValues[colors[0].toLowerCase()] || 0;
        const secondDigit = colorValues[colors[1].toLowerCase()] || 0;
        const multiplier = multipliers[colors[2].toLowerCase()] || 1;
        
        return (firstDigit * 10 + secondDigit) * multiplier;
    }
}
