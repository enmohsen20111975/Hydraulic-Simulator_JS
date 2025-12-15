/**
 * State Management Module for Electrical Simulator
 * Centralized state management for electrical circuit components and analysis
 */

export class State {
    constructor() {
        this.components = [];  // Electrical components (resistors, capacitors, etc.)
        this.wires = [];       // Connections between components
        this.connections = []; // Hydraulic pipe connections (auto-connect system)
        this.nodes = [];       // Circuit nodes for analysis
        this.selectedComponents = [];
        this.selectedWires = [];
        this.clipboard = [];
        this.history = {
            past: [],
            present: null,
            future: []
        };
        this.settings = {
            gridSize: 20,
            snapToGrid: true,
            showGrid: true,
            theme: localStorage.getItem('theme') || 'light',
            symbolStandard: 'IEC', // 'ANSI' or 'IEC'
            autoSave: true,
            autoSaveInterval: 30000, // 30 seconds

            // Circuit analysis settings
            voltageUnit: 'V',        // V, mV, kV
            currentUnit: 'A',        // A, mA, μA
            resistanceUnit: 'Ω',     // Ω, kΩ, MΩ
            capacitanceUnit: 'F',    // F, μF, pF, nF
            inductanceUnit: 'H',     // H, mH, μH
            frequencyUnit: 'Hz',     // Hz, kHz, MHz

            // Display settings
            showVoltages: true,
            showCurrents: true,
            showPower: false,
            showNodeNumbers: false,

            // Wire routing settings
            routingGridSize: 10,
            enableSmartRouting: true,
            wireRoutingAlgorithm: 'orthogonal',
            componentClearance: 15,
            minWireSpacing: 12,
            showJunctionDots: true,
            showWireWaypoints: false
        };
        this.canvas = {
            offset: { x: 0, y: 0 },
            zoom: 1,
            isDragging: false,
            isPanning: false
        };
        this.tool = {
            current: 'select',
            currentComponent: null,
            drawingWire: false,
            wireStart: null
        };
        this.analysis = {
            isAnalyzing: false,
            voltages: new Map(),      // nodeId -> voltage
            currents: new Map(),      // componentId -> current
            powers: new Map(),        // componentId -> power
            frequency: 0,             // AC analysis frequency
            mode: 'DC'                // DC or AC
        };
        this.ui = {
            showProperties: true,
            showMeasurements: true,
            selectedPropertyTab: 'properties'
        };
    }

    // Component Management
    addComponent(component) {
        this.components.push(component);
        this.saveState();
        return component;
    }

    removeComponent(id) {
        const index = this.components.findIndex(c => c.id === id);
        if (index !== -1) {
            this.components.splice(index, 1);
            this.wires = this.wires.filter(w => w.from.componentId !== id && w.to.componentId !== id);
            this.saveState();
        }
    }

    getComponent(id) {
        return this.components.find(c => c.id === id);
    }

    updateComponent(id, updates) {
        const component = this.getComponent(id);
        if (component) {
            Object.assign(component, updates);
            this.saveState();
        }
    }

    // Wire Management
    addWire(wire) {
        this.wires.push(wire);
        this.saveState();
        return wire;
    }

    removeWire(id) {
        const index = this.wires.findIndex(w => w.id === id);
        if (index !== -1) {
            this.wires.splice(index, 1);
            this.saveState();
        }
    }

    getWire(id) {
        return this.wires.find(w => w.id === id);
    }

    // Get all wires connected to a component's terminal
    getConnectedWires(componentId, terminalIndex) {
        return this.wires.filter(w =>
            (w.from.componentId === componentId && w.from.terminalIndex === terminalIndex) ||
            (w.to.componentId === componentId && w.to.terminalIndex === terminalIndex)
        );
    }

    // Selection Management
    selectComponent(id, addToSelection = false) {
        if (!addToSelection) {
            this.selectedComponents = [id];
        } else if (!this.selectedComponents.includes(id)) {
            this.selectedComponents.push(id);
        }
    }

    selectWire(id, addToSelection = false) {
        if (!addToSelection) {
            this.selectedWires = [id];
        } else if (!this.selectedWires.includes(id)) {
            this.selectedWires.push(id);
        }
    }

    deselectComponent(id) {
        this.selectedComponents = this.selectedComponents.filter(cid => cid !== id);
    }

    deselectWire(id) {
        this.selectedWires = this.selectedWires.filter(wid => wid !== id);
    }

    clearSelection() {
        this.selectedComponents = [];
        this.selectedWires = [];
    }

    getSelectedComponents() {
        return this.components.filter(c => this.selectedComponents.includes(c.id));
    }

    getSelectedWires() {
        return this.wires.filter(w => this.selectedWires.includes(w.id));
    }

    // Clipboard Operations
    copyToClipboard() {
        this.clipboard = this.getSelectedComponents().map(c => ({ ...c }));
    }

    pasteFromClipboard() {
        const newComponents = this.clipboard.map(c => ({
            ...c,
            id: this.generateId(),
            x: c.x + 30,
            y: c.y + 30
        }));
        newComponents.forEach(c => this.addComponent(c));
        this.clearSelection();
        newComponents.forEach(c => this.selectComponent(c.id, true));
        return newComponents;
    }

    // History Management (Undo/Redo)
    saveState() {
        const state = {
            components: JSON.parse(JSON.stringify(this.components)),
            wires: JSON.parse(JSON.stringify(this.wires))
        };

        if (this.history.present) {
            this.history.past.push(this.history.present);
        }
        this.history.present = state;
        this.history.future = [];

        // Limit history to 50 states
        if (this.history.past.length > 50) {
            this.history.past.shift();
        }
    }

    undo() {
        if (this.history.past.length === 0) return false;

        this.history.future.unshift(this.history.present);
        this.history.present = this.history.past.pop();

        this.components = JSON.parse(JSON.stringify(this.history.present.components));
        this.wires = JSON.parse(JSON.stringify(this.history.present.wires));

        return true;
    }

    redo() {
        if (this.history.future.length === 0) return false;

        this.history.past.push(this.history.present);
        this.history.present = this.history.future.shift();

        this.components = JSON.parse(JSON.stringify(this.history.present.components));
        this.wires = JSON.parse(JSON.stringify(this.history.present.wires));

        return true;
    }

    // Analysis State Management
    setVoltage(nodeId, voltage) {
        this.analysis.voltages.set(nodeId, voltage);
    }

    getVoltage(nodeId) {
        return this.analysis.voltages.get(nodeId) || 0;
    }

    setCurrent(componentId, current) {
        this.analysis.currents.set(componentId, current);
    }

    getCurrent(componentId) {
        return this.analysis.currents.get(componentId) || 0;
    }

    setPower(componentId, power) {
        this.analysis.powers.set(componentId, power);
    }

    getPower(componentId) {
        return this.analysis.powers.get(componentId) || 0;
    }

    resetAnalysis() {
        this.analysis.voltages.clear();
        this.analysis.currents.clear();
        this.analysis.powers.clear();
    }

    // Utility
    generateId(prefix = 'comp') {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    // Export/Import
    exportCircuit() {
        return {
            version: '1.0',
            type: 'electrical-circuit',
            components: this.components,
            wires: this.wires,
            settings: this.settings
        };
    }

    importCircuit(data) {
        if (data.components) this.components = data.components;
        if (data.wires) this.wires = data.wires;
        if (data.settings) this.settings = { ...this.settings, ...data.settings };

        this.resetAnalysis();
        this.saveState();
    }

    clearCircuit() {
        this.components = [];
        this.wires = [];
        this.nodes = [];
        this.selectedComponents = [];
        this.selectedWires = [];
        this.resetAnalysis();
        this.saveState();
    }
}
