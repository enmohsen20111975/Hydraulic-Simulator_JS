/**
 * Component Class for Hydraulic Simulator
 */

import { COMPONENT_DEFINITIONS } from './ComponentDefinitions.js';

export class Component {
    constructor(id, type, x = 0, y = 0, rotation = 0, properties = {}) {
        this.id = id;
        this.type = type;
        this.x = x;
        this.y = y;
        this.rotation = rotation;
        this.selected = false;

        const def = COMPONENT_DEFINITIONS[type];
        if (!def) {
            throw new Error(`Unknown component type: ${type}`);
        }

        this.def = def;
        this.width = def.width;
        this.height = def.height;
        this.color = def.color;
        this.ports = def.ports || [];

        // Initialize properties with defaults
        this.properties = {};
        for (const [key, prop] of Object.entries(def.properties || {})) {
            this.properties[key] = properties[key] !== undefined ? properties[key] : prop.default;
        }
    }

    // Get port position in world coordinates
    getPortPosition(portName) {
        const port = this.ports.find(p => p.name === portName);
        if (!port) return { x: this.x, y: this.y };

        const w = this.width;
        const h = this.height;
        const px = this.x - w / 2 + port.x * w;
        const py = this.y - h / 2 + port.y * h;
        return { x: px, y: py };
    }

    // Check if point is within component bounds
    contains(x, y) {
        const w = this.width;
        const h = this.height;
        return (
            x >= this.x - w / 2 &&
            x <= this.x + w / 2 &&
            y >= this.y - h / 2 &&
            y <= this.y + h / 2
        );
    }

    // Serialize for export
    serialize() {
        return {
            id: this.id,
            type: this.type,
            x: this.x,
            y: this.y,
            rotation: this.rotation,
            properties: this.properties
        };
    }

    // Get bounding box
    getBounds() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.height / 2,
            width: this.width,
            height: this.height
        };
    }
}

export class Connection {
    constructor(id, from, to) {
        this.id = id;
        this.from = from; // { componentId, portName }
        this.to = to;     // { componentId, portName }
        this.selected = false;
        this._path = null; // Cached path points for rendering
    }

    serialize() {
        return {
            id: this.id,
            from: this.from,
            to: this.to
        };
    }
}
