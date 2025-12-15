/**
 * Wire Tool Module for Electrical Simulator
 * Handles drawing wires between component terminals with professional routing
 */

import { Utils } from '../core/Utils.js';
import { WireRouter } from '../core/WireRouter.js';
import { WireEditor } from '../core/WireEditor.js';

export class WireTool {
    constructor(canvas, state) {
        this.canvas = canvas;
        this.state = state;
        this.isDrawing = false;
        this.startTerminal = null;
        this.currentPos = null;

        // Initialize wire router with professional routing
        this.wireRouter = new WireRouter(state, {
            gridSize: state.settings?.gridSize || 10,
            enableOptimization: true,
            componentClearance: 15,
            minWireSpacing: 12,
            preferredDirection: 'horizontal-first',
            obstaclePenalty: 1000000  // MASSIVE penalty for crossing components
        });

        // Build obstacle map for professional routing
        this.wireRouter.buildObstacleMap();

        // Initialize wire editor for interactive editing
        this.wireEditor = new WireEditor(state, this.wireRouter);

        // Preview route cache
        this.previewRoute = null;
        this.previewWaypoints = [];
    }

    onMouseDown(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);

        // Try wire editor first (for editing existing wires)
        if (this.wireEditor.onMouseDown(e, pos)) {
            return;
        }

        const terminal = this.getTerminalAtPoint(pos.x, pos.y);

        if (terminal) {
            this.isDrawing = true;
            this.startTerminal = terminal;
            this.startComponentId = terminal.componentId; // Store component ID
            this.currentPos = pos;
            this.previewRoute = null;
            this.previewWaypoints = [];
        }
    }

    onMouseMove(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);

        // Handle wire editor dragging
        if (this.wireEditor.onMouseMove(e, pos)) {
            return;
        }

        if (!this.isDrawing) {
            this.currentPos = pos;
            return;
        }

        this.currentPos = pos;

        // Calculate preview route in real-time using wire router
        if (this.startTerminal && this.startComponentId) {
            this.previewRoute = this.wireRouter.calculateRoute(
                { x: this.startTerminal.x, y: this.startTerminal.y },
                { x: pos.x, y: pos.y },
                { excludeComponentIds: [this.startComponentId] }
            );
        }
    }

    onMouseUp(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);

        // Handle wire editor mouse up
        if (this.wireEditor.onMouseUp(e, pos)) {
            return;
        }

        if (!this.isDrawing || !this.startTerminal) return;

        const endTerminal = this.getTerminalAtPoint(pos.x, pos.y);

        if (endTerminal && endTerminal.componentId !== this.startTerminal.componentId) {
            // Verify components exist
            const fromComp = this.state.getComponent(this.startTerminal.componentId);
            const toComp = this.state.getComponent(endTerminal.componentId);

            if (!fromComp || !toComp) {
                console.error('Component not found:', { fromComp, toComp });
                this.showFeedback('error', 'Component not found');
                this.resetDrawing();
                return;
            }

            // Verify terminals exist
            if (!fromComp.terminals || !fromComp.terminals[this.startTerminal.terminalIndex]) {
                console.error('Start terminal not found:', this.startTerminal.terminalIndex, fromComp.terminals);
                this.showFeedback('error', 'Invalid start terminal');
                this.resetDrawing();
                return;
            }

            if (!toComp.terminals || !toComp.terminals[endTerminal.terminalIndex]) {
                console.error('End terminal not found:', endTerminal.terminalIndex, toComp.terminals);
                this.showFeedback('error', 'Invalid end terminal');
                this.resetDrawing();
                return;
            }

            // Check if wire already exists between these terminals
            if (this.wireExists(this.startTerminal, endTerminal)) {
                this.showFeedback('warning', 'Wire already exists between these terminals');
                this.resetDrawing();
                return;
            }

            // Rebuild obstacle map for accurate routing
            this.wireRouter.buildObstacleMap();

            // Calculate optimal route - USE SIMPLE A* ONLY
            const route = this.wireRouter.calculateRoute(
                { x: this.startTerminal.x, y: this.startTerminal.y },
                { x: endTerminal.x, y: endTerminal.y },
                { excludeComponentIds: [fromComp.id, toComp.id] }
            );

            // ⚡ PROFESSIONAL STANDARD VALIDATION ⚡
            // IEC 60617, IEEE 315: Wires must NEVER cross component bodies
            // TEMPORARILY DISABLED - fixing routing algorithm first
            /*
            const validation = this.wireRouter.validateWireRoute(route, fromComp.id, toComp.id);
            
            if (!validation.valid) {
                // Log to debug window for user visibility
                console.warn('⚠️ WIRE VALIDATION WARNING:', validation.issues);
                if (window.simulationLog) {
                    window.simulationLog.show();
                    window.simulationLog.addLog('Wire Validation Warning', 'warning');
                    validation.issues.forEach(issue => {
                        window.simulationLog.addLog('  • ' + issue, 'warning');
                    });
                    window.simulationLog.addLog('Connection allowed for testing - please review circuit', 'info');
                }
                this.showFeedback('warning', '⚠️ Wire has validation issues - check debug log');
                // ALLOW connection but warn user
            }
            */

            // Create wire with comprehensive electrical properties
            const wire = {
                id: this.state.generateId('wire'),
                name: `Wire_${this.state.wires.length + 1}`,  // User-friendly name

                // Connection endpoints
                from: {
                    componentId: this.startTerminal.componentId,
                    terminalIndex: this.startTerminal.terminalIndex
                },
                to: {
                    componentId: endTerminal.componentId,
                    terminalIndex: endTerminal.terminalIndex
                },

                // Route geometry
                route: route,
                customRoute: false,

                // Real-time electrical state (calculated during simulation)
                voltage: null,              // Voltage across wire (V)
                current: null,              // Current through wire (A)
                power: null,                // Power dissipation (W)
                temperature: null,          // Operating temperature (°C)

                // Physical wire properties (user-configurable)
                conductor: {
                    gauge: '14AWG',         // Wire size (AWG, mm², kcmil)
                    material: 'copper',     // copper, aluminum, copper-clad-aluminum
                    stranding: 'solid',     // solid, stranded, flexible
                    strands: 1,             // Number of strands
                    diameter: 1.628,        // Conductor diameter (mm)
                    area: 2.081,            // Cross-sectional area (mm²)
                    dcResistance: 8.286,    // DC resistance @ 20°C (Ω/km)
                    acResistance: 8.45,     // AC resistance @ 60Hz (Ω/km) - includes skin effect
                    tempCoeff: 0.00393      // Temperature coefficient (1/°C) for copper
                },

                // Insulation properties
                insulation: {
                    type: 'THHN',           // THHN, THWN, XHHW, PVC, XLPE, EPR, Rubber
                    thickness: 0.38,        // Insulation wall thickness (mm)
                    material: 'PVC/Nylon',  // Material composition
                    voltageRating: 600,     // Voltage rating (V)
                    maxTemp: 90,            // Maximum temperature (°C) dry
                    maxTempWet: 75,         // Maximum temperature (°C) wet
                    dielectricStrength: 12, // kV/mm
                    color: 'black'          // Insulation color
                },

                // Current carrying capacity
                ampacity: {
                    value: 25,              // Ampacity (A) at reference conditions
                    referenceTemp: 30,      // Ambient temperature (°C)
                    derating: 1.0,          // Derating factor (0-1)
                    conduitFill: 1,         // Number of current-carrying conductors
                    installationType: 'free-air',  // free-air, conduit, cable-tray, buried
                    maxContinuous: 20       // 80% of ampacity for continuous loads
                },

                // Voltage drop calculations
                voltageDrop: {
                    length: 0,              // Physical wire length (meters)
                    voltageDrop: 0,         // Calculated voltage drop (V)
                    voltageDropPercent: 0,  // Voltage drop as percentage (%)
                    powerLoss: 0,           // Power loss in wire (W)
                    efficiency: 100         // Transmission efficiency (%)
                },

                // Wire identification
                labeling: {
                    wireNumber: '',         // Wire number/tag
                    circuitNumber: '',      // Circuit identification
                    phase: 'L1',            // L1, L2, L3, N, PE, or custom
                    function: 'power',      // power, control, signal, ground
                    annotation: ''          // Additional notes
                },

                // Visual properties
                display: {
                    color: '#000000',       // Display color (hex)
                    thickness: 2,           // Line thickness (pixels)
                    style: 'solid',         // solid, dashed, dotted
                    showLabels: true,       // Show wire labels
                    showValues: false,      // Show voltage/current values
                    opacity: 1.0            // Transparency (0-1)
                },

                // Standards compliance
                standards: {
                    code: 'NEC',            // NEC, IEC, BS, AS/NZS
                    article: '310',         // Code article/section
                    environment: 'dry',     // dry, wet, damp, hazardous
                    conduitType: 'none',    // EMT, PVC, rigid, flexible, none
                    bundling: 1,            // Number of wires bundled together
                    sunlightResistant: false
                },

                // Protection
                protection: {
                    breakerSize: null,      // Upstream breaker size (A)
                    fuseSize: null,         // Upstream fuse size (A)
                    gfciProtected: false,   // GFCI protected
                    afciProtected: false,   // AFCI protected
                    surgeProtected: false   // Surge protection
                }
            };

            this.state.addWire(wire);
            this.showFeedback('success', 'Wire connected successfully');
        } else if (endTerminal && endTerminal.componentId === this.startTerminal.componentId) {
            // Log to debug window
            if (window.simulationLog) {
                window.simulationLog.show();
                window.simulationLog.addLog('Connection Restriction: Cannot connect component to itself', 'warning');
            }
            this.showFeedback('warning', 'Cannot connect component to itself');
        } else {
            this.showFeedback('warning', 'Click on a terminal to complete connection');
        }

        this.resetDrawing();
    }

    /**
     * Check if wire already exists between two terminals
     */
    wireExists(terminal1, terminal2) {
        return this.state.wires.some(wire => {
            return (
                (wire.from.componentId === terminal1.componentId &&
                    wire.from.terminalIndex === terminal1.terminalIndex &&
                    wire.to.componentId === terminal2.componentId &&
                    wire.to.terminalIndex === terminal2.terminalIndex) ||
                (wire.from.componentId === terminal2.componentId &&
                    wire.from.terminalIndex === terminal2.terminalIndex &&
                    wire.to.componentId === terminal1.componentId &&
                    wire.to.terminalIndex === terminal1.terminalIndex)
            );
        });
    }

    /**
     * Show user feedback message
     */
    showFeedback(type, message) {
        // Create temporary feedback element
        const feedback = document.createElement('div');
        feedback.className = `wire-feedback wire-feedback-${type}`;
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            z-index: 10000;
            animation: slideDown 0.3s ease-out;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        `;

        // Set colors based on type
        if (type === 'success') {
            feedback.style.background = '#4CAF50';
            feedback.style.color = 'white';
        } else if (type === 'error') {
            feedback.style.background = '#F44336';
            feedback.style.color = 'white';
        } else if (type === 'warning') {
            feedback.style.background = '#FF9800';
            feedback.style.color = 'white';
        }

        document.body.appendChild(feedback);

        // Remove after 3 seconds
        setTimeout(() => {
            feedback.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => feedback.remove(), 300);
        }, 3000);
    }

    resetDrawing() {
        this.isDrawing = false;
        this.startTerminal = null;
        this.currentPos = null;
        this.previewRoute = null;
        this.previewWaypoints = [];
    }

    getTerminalAtPoint(x, y) {
        const terminalRadius = 12; // Increased for easier clicking
        let closestTerminal = null;
        let closestDistance = Infinity;

        for (const comp of this.state.components) {
            if (!comp.terminals || comp.terminals.length === 0) continue;

            for (let i = 0; i < comp.terminals.length; i++) {
                const terminal = comp.terminals[i];

                // Calculate absolute terminal position
                // Handle rotation if needed
                let termX, termY;
                if (comp.rotation && comp.rotation !== 0) {
                    // Apply rotation transformation
                    const angle = comp.rotation * Math.PI / 180;
                    const cx = comp.w / 2;
                    const cy = comp.h / 2;
                    const tx = terminal.x - cx;
                    const ty = terminal.y - cy;
                    termX = comp.x + (tx * Math.cos(angle) - ty * Math.sin(angle)) + cx;
                    termY = comp.y + (tx * Math.sin(angle) + ty * Math.cos(angle)) + cy;
                } else {
                    termX = comp.x + terminal.x;
                    termY = comp.y + terminal.y;
                }

                const distance = Utils.distance(x, y, termX, termY);

                // Track closest terminal within radius
                if (distance <= terminalRadius && distance < closestDistance) {
                    closestDistance = distance;
                    closestTerminal = {
                        componentId: comp.id,
                        terminalIndex: i,
                        x: termX,
                        y: termY,
                        type: terminal.type || 'unknown',
                        distance: distance
                    };
                }
            }
        }

        return closestTerminal;
    }

    /**
     * Update wire routes when components move
     */
    updateWireRoutes() {
        this.wireRouter.clearCache();

        for (const wire of this.state.wires) {
            if (wire.customRoute) continue; // Skip manually edited wires

            const fromComp = this.state.components.find(c => c.id === wire.from.componentId);
            const toComp = this.state.components.find(c => c.id === wire.to.componentId);

            if (!fromComp || !toComp) continue;

            // Get terminal positions dynamically
            const fromTerminal = this.getTerminalPosition(fromComp, wire.from.terminalIndex);
            const toTerminal = this.getTerminalPosition(toComp, wire.to.terminalIndex);

            if (!fromTerminal || !toTerminal) continue;

            // Recalculate route
            const route = this.wireRouter.calculateRoute(
                { x: fromTerminal.x, y: fromTerminal.y },
                { x: toTerminal.x, y: toTerminal.y }
            );

            wire.route = route;
        }
    }

    /**
     * Get terminal position for a component (with rotation support)
     */
    getTerminalPosition(component, terminalIndex) {
        if (!component.terminals || !component.terminals[terminalIndex]) return null;

        const terminal = component.terminals[terminalIndex];
        let termX, termY;

        // Handle rotation
        if (component.rotation && component.rotation !== 0) {
            const angle = component.rotation * Math.PI / 180;
            const cx = component.w / 2;
            const cy = component.h / 2;
            const tx = terminal.x - cx;
            const ty = terminal.y - cy;
            termX = component.x + (tx * Math.cos(angle) - ty * Math.sin(angle)) + cx;
            termY = component.y + (tx * Math.sin(angle) + ty * Math.cos(angle)) + cy;
        } else {
            termX = component.x + terminal.x;
            termY = component.y + terminal.y;
        }

        return { x: termX, y: termY };
    }

    renderPreview(ctx) {
        if (!this.isDrawing || !this.startTerminal || !this.currentPos) return;

        ctx.save();
        ctx.strokeStyle = '#4CAF50';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Use calculated route for preview
        const route = this.previewRoute || this.wireRouter.calculateRoute(
            { x: this.startTerminal.x, y: this.startTerminal.y },
            { x: this.currentPos.x, y: this.currentPos.y }
        );

        ctx.beginPath();
        ctx.moveTo(route[0].x, route[0].y);

        for (let i = 1; i < route.length; i++) {
            ctx.lineTo(route[i].x, route[i].y);
        }

        ctx.stroke();
        ctx.restore();
    }

    render(ctx) {
        // Render wire editor UI (waypoints, handles)
        this.wireEditor.render(ctx);

        // Highlight terminal under mouse
        if (this.currentPos) {
            const terminal = this.getTerminalAtPoint(this.currentPos.x, this.currentPos.y);
            if (terminal) {
                ctx.save();
                ctx.strokeStyle = '#4CAF50';
                ctx.fillStyle = 'rgba(76, 175, 80, 0.2)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(terminal.x, terminal.y, 10, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
        }
    }

    activate() {
        this.canvas.canvas.style.cursor = 'crosshair';
    }

    deactivate() {
        this.canvas.canvas.style.cursor = 'default';
        this.isDrawing = false;
        this.startTerminal = null;
        this.currentPos = null;
        this.previewRoute = null;
        this.previewWaypoints = [];
    }
}

