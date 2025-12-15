/**
 * Hydraulic Circuit Simulator - Main Application
 * Professional hydraulic system design and analysis tool
 */

import { Canvas } from './modules/core/Canvas.js';
import { State } from './modules/core/State.js';
import { ComponentRenderer } from './modules/core/ComponentRenderer.js';
// Hydraulic-only: no unified electrical component library
import { COMPONENT_DEFINITIONS } from './modules/core/HydraulicComponentDefinitions.js';
import { CircuitAnalyzer } from './modules/features/CircuitAnalyzer.js';
import { WiringDiagnostics } from './modules/features/WiringDiagnostics.js';
import { SelectionTool } from './modules/tools/SelectionTool.js';
import { WireTool } from './modules/tools/WireTool.js';
import { PanTool } from './modules/tools/PanTool.js';
import { UIModule } from './modules/ui/UIModule.js';
import { Utils } from './modules/core/Utils.js';
import { SimulationLogPanel } from './modules/ui/SimulationLogPanel.js';
import { ComponentAnimator } from './modules/animation/ComponentAnimator.js';

// Import new calculation and simulation modules
import { CircuitIntegration } from './modules/integration/CircuitIntegration.js';
import { MeasurementIntegration } from './modules/integration/MeasurementIntegration.js';
import HydraulicCalculations from './modules/calculations/HydraulicCalculations.js';

// Import wire management and PLC simulation modules
import { WirePropertiesPanel } from './modules/ui/WirePropertiesPanel.js';
import { ComponentPropertiesPanel } from './modules/ui/ComponentPropertiesPanel.js';
import { CircuitAnalysisPanel } from './modules/ui/CircuitAnalysisPanel.js';
import { WireOverlapDetector } from './modules/features/WireOverlapDetector.js';
import { PLCSimulator } from './modules/integration/PLCSimulator.js';
import { PLCIOSystem } from './modules/integration/PLCIOSystem.js';
import { PLCControlPanel } from './modules/ui/PLCControlPanel.js';
import { AdvancedSimulationEngine } from './modules/simulation/AdvancedSimulationEngine.js';
import { LadderLogicEditor } from './modules/ui/LadderLogicEditor.js';
import { WaveformPlotter } from './modules/ui/WaveformPlotter.js';
import { VFDControlPanel } from './modules/ui/VFDControlPanel.js';
import { CalculatorPanel } from './modules/ui/CalculatorPanel.js';
import { MotorAnalysisPanel } from './modules/ui/MotorAnalysisPanel.js';

class HydraulicSimulator {
    constructor() {
        this.canvas = null;
        this.state = null;
        this.renderer = null;
        this.analyzer = null;
        this.diagnostics = null;
        this.ui = null;
        this.tools = {};
        this.currentTool = 'select';

        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    async setup() {
        try {
            console.log('Setting up Hydraulic Simulator...');

            // Initialize core modules
            const canvasElement = document.getElementById('mainCanvas');
            if (!canvasElement) {
                console.error('Canvas element not found!');
                return;
            }

            console.log('Creating State...');
            this.state = new State();

            console.log('Creating Canvas...');
            this.canvas = new Canvas(canvasElement, this.state);

            console.log('Creating Renderer...');
            this.renderer = new ComponentRenderer(this.canvas, this.state);

            console.log('Creating Component Animator...');
            this.animator = new ComponentAnimator();
            this.renderer.animator = this.animator; // Connect animator to renderer
            this.animationLoop = null;

            console.log('Creating Analyzer...');
            this.analyzer = new CircuitAnalyzer(this.state);

            console.log('Creating Diagnostics...');
            this.diagnostics = new WiringDiagnostics(this.state);

            // Initialize advanced calculation and simulation modules
            console.log('Initializing Circuit Integration...');
            this.circuitIntegration = new CircuitIntegration(this.state);

            console.log('Initializing Measurement System...');
            this.measurementIntegration = new MeasurementIntegration(this.state);

            // Initialize oscilloscope module
            console.log('Initializing Oscilloscope...');
            try {
                const { ScopeModule } = await import('./modules/features/ScopeModule.js');
                this.scope = new ScopeModule(this.canvas, this.state);
                console.log('✓ Oscilloscope loaded (call init() to enable)');
            } catch (error) {
                console.warn('Oscilloscope module not available:', error);
            }

            // Initialize tools
            console.log('Creating Tools...');
            this.tools.select = new SelectionTool(this.canvas, this.state);
            this.tools.wire = new WireTool(this.canvas, this.state);
            this.tools.pan = new PanTool(this.canvas, this.state);

            // Initialize UI with ELECTRICAL filter by default
            console.log('Creating UI...');
            this.ui = new UIModule(this.state, this.analyzer);

            // Initialize Simulation Log Panel (Debug Window)
            console.log('Creating Simulation Log Panel...');
            window.simulationLog = new SimulationLogPanel();
            window.simulationLog.addLog('Debug window initialized - Connection validation messages will appear here', 'info');

            // Initialize wire management and PLC simulation modules
            console.log('Initializing Wire Properties Panel...');
            this.wirePropertiesPanel = new WirePropertiesPanel(this.state);
            window.wirePropsPanel = this.wirePropertiesPanel;

            console.log('Initializing Component Properties Panel...');
            this.componentPropertiesPanel = new ComponentPropertiesPanel(this.state);
            window.componentPropsPanel = this.componentPropertiesPanel;

            console.log('Initializing Circuit Analysis Panel...');
            this.circuitAnalysisPanel = new CircuitAnalysisPanel(this.state);
            window.circuitAnalysisPanel = this.circuitAnalysisPanel; // Make accessible globally

            console.log('Initializing Wire Overlap Detector...');
            this.wireOverlapDetector = new WireOverlapDetector(this.state);

            console.log('Initializing PLC I/O System...');
            this.plcIOSystem = new PLCIOSystem();
            window.plcIOSystem = this.plcIOSystem;

            console.log('Initializing PLC Simulator...');
            this.plcSimulator = new PLCSimulator(this.state);

            console.log('Initializing PLC Control Panel...');
            this.plcControlPanel = new PLCControlPanel(this.plcSimulator, this.state);
            window.plcPanel = this.plcControlPanel; // Make accessible globally for UI

            console.log('Initializing Ladder Logic Editor...');
            this.ladderEditor = new LadderLogicEditor(this.plcIOSystem);
            window.ladderEditor = this.ladderEditor;

            console.log('Initializing VFD Control Panel...');
            this.vfdControlPanel = new VFDControlPanel(this.state);
            window.vfdPanel = this.vfdControlPanel;

            console.log('Initializing Advanced Simulation Engine...');
            this.simulationEngine = new AdvancedSimulationEngine(this.state);
            window.simulationEngine = this.simulationEngine;

            console.log('Initializing Waveform Plotter...');
            // We'll initialize the plotter when needed, but ensuring the class is available
            window.WaveformPlotter = WaveformPlotter;

            console.log('Initializing Calculator Panel...');
            this.calculatorPanel = new CalculatorPanel(this.state);
            window.calculatorPanel = this.calculatorPanel;

            console.log('Initializing Motor Analysis Panel...');
            this.motorAnalysisPanel = new MotorAnalysisPanel(this.state);
            window.motorAnalysisPanel = this.motorAnalysisPanel;

            // Setup event listeners
            console.log('Setting up event listeners...');
            this.setupEventListeners();
        
            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => this.handleKeyDown(e));

            // Simulation toggle
            const simBtn = document.getElementById('btnSimulationToggle');
            if (simBtn) {
                simBtn.addEventListener('click', async () => {
                    try {
                        if (this.simulationEngine?.isRunning?.()) {
                            await this.simulationEngine.stop();
                            this.stopAnimation();
                            this.ui?.showMessage('Simulation stopped', 'info');
                        } else {
                            await this.simulationEngine.start();
                            this.startAnimation();
                            this.ui?.showMessage('Simulation started', 'success');
                        }
                    } catch (err) {
                        console.error('Simulation toggle error:', err);
                        this.ui?.showMessage('Simulation error: ' + (err?.message || err), 'error');
                    }
                });
            }

            // Run analysis
            const runAnalysisBtn = document.getElementById('btnRunAnalysis');
            if (runAnalysisBtn) {
                runAnalysisBtn.addEventListener('click', async () => {
                    try {
                        const results = await this.circuitIntegration.runAnalysis(this.state);
                        this.circuitAnalysisPanel?.updateResults(results);
                        this.circuitAnalysisPanel?.open();
                        this.ui?.showMessage('Circuit analysis completed', 'success');
                    } catch (err) {
                        console.error('Run analysis error:', err);
                        this.ui?.showMessage('Analysis error: ' + (err?.message || err), 'error');
                    }
                });
            }

            // Default to hydraulic component library
            this.ui.setupComponentPanel('hydraulic');

            // Initial render
            console.log('Initial render...');
            this.render();

            // Show welcome modal
            this.showWelcomeModal();

            // Apply theme from localStorage
            this.applyTheme();

            console.log('Hydraulic Simulator initialized successfully!');
        } catch (error) {
            console.error('Error initializing Hydraulic Simulator:', error);
            alert('Failed to initialize application. Please check the console for details.');
        }
    }

    setupEventListeners() {
        const canvas = document.getElementById('mainCanvas');

        // Mouse events
        canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        canvas.addEventListener('dblclick', (e) => this.handleDoubleClick(e));
        canvas.addEventListener('wheel', (e) => this.handleWheel(e));
        canvas.addEventListener('contextmenu', (e) => e.preventDefault());

        // Keyboard events
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));

        // Tool buttons
        document.getElementById('toolSelect')?.addEventListener('click', () => this.setTool('select'));
        document.getElementById('toolWire')?.addEventListener('click', () => this.setTool('wire'));
        document.getElementById('toolPan')?.addEventListener('click', () => this.setTool('pan'));

        // Action buttons
        document.getElementById('btnAnalyze')?.addEventListener('click', () => this.analyzeCircuit());
        document.getElementById('btnSimulate')?.addEventListener('click', () => this.runSimulation());
        document.getElementById('btnDiagnostics')?.addEventListener('click', () => this.runDiagnostics());
        document.getElementById('btnMeasure')?.addEventListener('click', () => this.toggleMeasurements());
        document.getElementById('btnScope')?.addEventListener('click', () => this.showOscilloscope());
        document.getElementById('btnCalculator')?.addEventListener('click', () => this.showCalculator());
        document.getElementById('btnMotorAnalysis')?.addEventListener('click', () => this.showMotorAnalysis());
        document.getElementById('btnVFD')?.addEventListener('click', () => this.showVFDPanel());
        document.getElementById('btnPLC')?.addEventListener('click', () => this.showPLCPanel());
        document.getElementById('btnLadder')?.addEventListener('click', () => this.showLadderEditor());
        document.getElementById('btnUndo')?.addEventListener('click', () => this.undo());
        document.getElementById('btnRedo')?.addEventListener('click', () => this.redo());
        document.getElementById('btnDelete')?.addEventListener('click', () => this.deleteSelected());
        document.getElementById('btnClear')?.addEventListener('click', () => this.clearCircuit());
        document.getElementById('btnSave')?.addEventListener('click', () => this.saveCircuit());
        document.getElementById('btnLoad')?.addEventListener('click', () => this.loadCircuit());

        // Debug Log button
        document.getElementById('btnDebugLog')?.addEventListener('click', () => {
            if (window.simulationLog) {
                window.simulationLog.toggle();
            }
        });

        // Theme toggle
        document.getElementById('btnTheme')?.addEventListener('click', () => this.toggleTheme());

        // Help
        document.getElementById('btnHelp')?.addEventListener('click', () => this.showHelp());

        // Example circuits dropdown
        this.loadExampleCircuits();
        document.getElementById('exampleCircuits')?.addEventListener('change', (e) => {
            if (e.target.value) {
                this.loadExample(e.target.value);
                e.target.value = ''; // Reset dropdown
            }
        });

        // Component Library Switcher
        const librarySelect = document.getElementById('componentLibrary');
        if (librarySelect) {
            librarySelect.addEventListener('change', (e) => {
                this.switchComponentLibrary(e.target.value);
            });
        }

        // Symbol Standard
        const symbolSelect = document.getElementById('symbolStandard');
        if (symbolSelect) {
            symbolSelect.addEventListener('change', (e) => {
                this.state.settings.symbolStandard = e.target.value;
                this.render();
            });
        }

        // Window resize
        window.addEventListener('resize', () => {
            this.canvas.resize();
            this.render();
        });
    }

    handleMouseDown(e) {
        const tool = this.tools[this.currentTool];
        if (tool && tool.onMouseDown) {
            tool.onMouseDown(e);
            this.render();
        }
    }

    handleMouseMove(e) {
        const tool = this.tools[this.currentTool];
        if (tool && tool.onMouseMove) {
            tool.onMouseMove(e);
            this.render();
        }

        // Update UI
        this.updateInfoPanel(e);
    }

    handleMouseUp(e) {
        const tool = this.tools[this.currentTool];
        if (tool && tool.onMouseUp) {
            const result = tool.onMouseUp(e);

            // Update wire routes after component movement AND rebuild obstacle map
            if (this.currentTool === 'select' && result === true) {
                // Rebuild obstacle map for accurate routing
                this.tools.wire.wireRouter.buildObstacleMap();
                // Update all wire routes
                this.tools.wire.updateWireRoutes();
                tool.wiresNeedUpdate = false;
            }

            this.render();
            this.ui.updatePropertiesPanel();
        }
    }

    handleDoubleClick(e) {
        // Get canvas position
        const rect = this.canvas.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left - this.canvas.panX) / this.canvas.zoom;
        const y = (e.clientY - rect.top - this.canvas.panY) / this.canvas.zoom;

        // Check if clicking on a component first
        const component = this.findComponentAtPosition(x, y);
        if (component) {
            // Check for VFD component
            if (component.type === 'VFD' || component.type === 'VARIABLE_FREQUENCY_DRIVE') {
                this.state.selectedComponents = [component.id];
                this.showVFDPanel();
                return;
            }

            // Check for PLC component
            if (component.type && component.type.startsWith('PLC_')) {
                this.showPLCPanel();
                return;
            }

            // Properties shown in right sidebar - no floating panel needed
            // componentPropertiesPanel disabled to avoid duplicates
        }

        // Check if clicking on a wire
        const wire = this.findWireAtPosition(x, y);
        if (wire && this.wirePropertiesPanel) {
            this.wirePropertiesPanel.show(wire.id);
        }
    }

    findComponentAtPosition(x, y) {
        // Check components in reverse order (top to bottom)
        for (let i = this.state.components.length - 1; i >= 0; i--) {
            const comp = this.state.components[i];
            if (x >= comp.x && x <= comp.x + comp.width &&
                y >= comp.y && y <= comp.y + comp.height) {
                return comp;
            }
        }
        return null;
    }

    findWireAtPosition(x, y) {
        const threshold = 5 / this.canvas.zoom;

        for (const wire of this.state.wires) {
            const route = wire.route || [];
            for (let i = 0; i < route.length - 1; i++) {
                const p1 = route[i];
                const p2 = route[i + 1];

                const distance = this.pointToLineDistance(x, y, p1.x, p1.y, p2.x, p2.y);
                if (distance < threshold) {
                    return wire;
                }
            }
        }
        return null;
    }

    findWireAtPosition(x, y) {
        const threshold = 5 / this.canvas.zoom;

        for (const wire of this.state.wires) {
            const route = wire.route || [];
            for (let i = 0; i < route.length - 1; i++) {
                const p1 = route[i];
                const p2 = route[i + 1];

                const distance = this.pointToLineDistance(x, y, p1.x, p1.y, p2.x, p2.y);
                if (distance < threshold) {
                    return wire;
                }
            }
        }
        return null;
    }

    pointToLineDistance(px, py, x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lengthSquared = dx * dx + dy * dy;

        if (lengthSquared === 0) {
            return Math.sqrt((px - x1) * (px - x1) + (py - y1) * (py - y1));
        }

        let t = ((px - x1) * dx + (py - y1) * dy) / lengthSquared;
        t = Math.max(0, Math.min(1, t));

        const projX = x1 + t * dx;
        const projY = y1 + t * dy;

        return Math.sqrt((px - projX) * (px - projX) + (py - projY) * (py - projY));
    }

    /**
     * Render waypoints for selected wires (visual feedback)
     */
    renderSelectedWireWaypoints(ctx) {
        // Show waypoints for selected wires
        const selectedWires = this.state.wires.filter(w =>
            this.state.selectedWires.includes(w.id)
        );

        if (selectedWires.length === 0) return;

        ctx.save();

        selectedWires.forEach(wire => {
            if (!wire.route || wire.route.length < 2) return;

            // Draw waypoint circles
            wire.route.forEach((waypoint, index) => {
                // Draw waypoint marker
                ctx.beginPath();
                ctx.arc(waypoint.x, waypoint.y, 4, 0, Math.PI * 2);
                ctx.fillStyle = '#2196F3';
                ctx.fill();
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Draw waypoint number
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 10px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(index.toString(), waypoint.x, waypoint.y);
            });

            // Highlight route path
            ctx.beginPath();
            ctx.moveTo(wire.route[0].x, wire.route[0].y);
            for (let i = 1; i < wire.route.length; i++) {
                ctx.lineTo(wire.route[i].x, wire.route[i].y);
            }
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 3;
            ctx.setLineDash([5, 5]);
            ctx.globalAlpha = 0.6;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.globalAlpha = 1;
        });

        ctx.restore();
    }

    handleWheel(e) {
        e.preventDefault();
        const tool = this.tools[this.currentTool];
        if (tool && tool.onWheel) {
            tool.onWheel(e);
        } else {
            // Get mouse position before zoom
            const rect = this.canvas.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate zoom delta
            const delta = e.deltaY > 0 ? 0.9 : 1.1;
            const newZoom = Math.max(0.1, Math.min(5, this.canvas.zoom * delta));

            // Update zoom and pan to keep mouse position fixed
            const factor = newZoom / this.canvas.zoom;
            this.canvas.panX = x - (x - this.canvas.panX) * factor;
            this.canvas.panY = y - (y - this.canvas.panY) * factor;
            this.canvas.zoom = newZoom;

            // Update state
            this.state.canvas.zoom = newZoom;
            this.state.canvas.panX = this.canvas.panX;
            this.state.canvas.panY = this.canvas.panY;
        }
        this.render();
        this.updateZoomLevel();
    }

    handleKeyDown(e) {
        // Tool shortcuts
        if (e.key === 'v' || e.key === 'V') {
            this.setTool('select');
        } else if (e.key === 'w' || e.key === 'W') {
            this.setTool('wire');
        } else if (e.key === 'h' || e.key === 'H') {
            this.setTool('pan');
        }

        // Action shortcuts
        else if (e.key === 'Delete') {
            this.deleteSelected();
        } else if (e.ctrlKey && e.key === 'z') {
            e.preventDefault();
            this.undo();
        } else if (e.ctrlKey && e.key === 'y') {
            e.preventDefault();
            this.redo();
        } else if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            this.saveCircuit();
        } else if (e.ctrlKey && e.key === 'o') {
            e.preventDefault();
            this.loadCircuit();
        } else if (e.ctrlKey && e.key === 'a') {
            e.preventDefault();
            this.selectAll();
        } else if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            this.copy();
        } else if (e.ctrlKey && e.key === 'v' && e.ctrlKey) {
            e.preventDefault();
            this.paste();
        }
    }

    setTool(toolName) {
        // Deactivate current tool
        const currentTool = this.tools[this.currentTool];
        if (currentTool && currentTool.deactivate) {
            currentTool.deactivate();
        }

        this.currentTool = toolName;

        // Activate new tool
        const newTool = this.tools[toolName];
        if (newTool && newTool.activate) {
            newTool.activate();
        }

        // Update UI
        document.querySelectorAll('.tool-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`tool${toolName.charAt(0).toUpperCase() + toolName.slice(1)}`)?.classList.add('active');

        this.render();
    }

    render() {
        this.renderer.render();

        // Render wire overlap warnings
        this.canvas.applyTransform();
        if (this.wireOverlapDetector) {
            this.wireOverlapDetector.highlightOverlaps(this.canvas.ctx);
        }

        // Render tool-specific overlays
        const tool = this.tools[this.currentTool];

        if (tool === this.tools.select) {
            tool.renderSelectionBox && tool.renderSelectionBox(this.canvas.ctx);
            tool.renderHandles && tool.renderHandles(this.canvas.ctx);
            tool.renderWirePreview && tool.renderWirePreview(this.canvas.ctx); // 🔌 Wire preview in select mode

            // Render waypoints for selected wires
            this.renderSelectedWireWaypoints(this.canvas.ctx);
        } else if (tool === this.tools.wire) {
            tool.renderPreview && tool.renderPreview(this.canvas.ctx);
            tool.render && tool.render(this.canvas.ctx);
        }

        this.canvas.restoreTransform();
    }

    analyzeCircuit() {
        const hasHydraulic = this.state.components?.some(c =>
            c.type && (c.type.includes('PUMP') || c.type.includes('CYLINDER') || c.type.includes('MOTOR') || c.type.includes('VALVE') || c.type.includes('ACCUMULATOR'))
        );

        // For hydraulic circuits, skip electrical validation and run hydraulic analyzer
        if (hasHydraulic) {
            const results = this.analyzer.analyzeCircuit();
            console.log('Hydraulic analysis results:', results);
            if (results.success) {
                this.ui.showMessage('Hydraulic analysis complete!', 'success');
                this.circuitAnalysisPanel?.show(results);
            } else {
                this.ui.showMessage('Analysis failed: ' + (results.error || 'Unknown error'), 'error');
                this.circuitAnalysisPanel?.show(results);
            }
            return;
        }

        // Electrical validation path (unchanged)
        if (this.circuitIntegration) {
            const validationIssues = this.circuitIntegration.validateCircuit(
                this.state.components,
                this.state.wires
            );

            if (validationIssues.length > 0) {
                const criticalIssues = validationIssues.filter(i => i.severity === 'critical');
                if (criticalIssues.length > 0) {
                    this.ui.showMessage(
                        `⚠️ ${criticalIssues[0].message} - ${criticalIssues.length} critical issue(s) found`,
                        'error'
                    );
                    this.showValidationIssues(validationIssues);
                    return;
                }
            }
        }

        const results = this.analyzer.analyzeCircuit();

        if (results.success) {
            this.ui.showMessage('Circuit analysis complete!', 'success');
            this.ui.updateAnalysisResults && this.ui.updateAnalysisResults(results);
            this.circuitAnalysisPanel?.show(results);

            if (results.warnings && results.warnings.length > 0) {
                console.warn('Circuit warnings:', results.warnings);
            }

            this.render();
        } else {
            this.ui.showMessage('Analysis failed: ' + (results.error || 'Unknown error'), 'error');
            this.circuitAnalysisPanel?.show(results);
        }
    }

    async runSimulation() {
        console.log('🚀 Running Professional Circuit Simulation...');

        const hasHydraulic = this.state.components?.some(c =>
            c.type && (c.type.includes('PUMP') || c.type.includes('CYLINDER') || c.type.includes('MOTOR') || c.type.includes('VALVE') || c.type.includes('ACCUMULATOR'))
        );

        // For hydraulic circuits, run analyzer and start animations
        if (hasHydraulic) {
            const results = this.analyzer.analyzeCircuit();
            console.log('Hydraulic simulation results:', results);
            if (results.success || results.flows) {
                this.ui.showMessage('Hydraulic simulation running with animations...', 'success');
                this.circuitAnalysisPanel?.show(results);
                this.startAnimation();
            } else {
                this.ui.showMessage(`Hydraulic simulation failed: ${results.error || 'Unknown error'}`, 'error');
                this.circuitAnalysisPanel?.show(results);
            }
            return;
        }

        if (!this.circuitIntegration) {
            this.ui.showMessage('❌ Circuit integration not available', 'error');
            return;
        }

        // Get analysis type from dropdown
        const analysisType = document.getElementById('analysisMode')?.value || 'dc';

        this.ui.showMessage(`⚙️ Running ${analysisType.toUpperCase()} Analysis...`, 'info');

        try {
            // Run Advanced Circuit Solver (Modified Nodal Analysis)
            const results = await this.circuitIntegration.runAnalysis(
                this.state.components,
                this.state.wires,
                analysisType
            );

            if (results.success) {
                console.log('✅ Simulation Results:', results);

                // Display results
                this.displaySimulationResults(results);

                // Update component measurements
                if (this.measurementIntegration) {
                    this.measurementIntegration.updateAllMeasurements(
                        this.state.components,
                        this.state.wires,
                        results
                    );
                }

                // Calculate motor starters if motors present
                const motors = this.state.components.filter(c =>
                    c.type === 'MOTOR_1PHASE' || c.type === 'MOTOR_3PHASE'
                );

                if (motors.length > 0) {
                    console.log('🔧 Calculating Motor Starter Requirements...');
                    motors.forEach(motor => {
                        const starterCalc = this.circuitIntegration.calculateMotorStarter(motor);
                        if (starterCalc) {
                            console.log(`Motor ${motor.id}:`, starterCalc);
                        }
                    });
                }

                // Calculate wire sizing for all wires
                console.log('📏 Calculating Wire Sizing...');
                this.state.wires.forEach((wire, idx) => {
                    const current = results.currents?.get(wire.id) || 1.0;
                    const wireSizing = this.circuitIntegration.calculateWireSize(current, 10);
                    if (wireSizing) {
                        console.log(`Wire ${idx}: ${wireSizing.gauge} AWG (${wireSizing.current}A capacity)`);
                    }
                });

                this.ui.showMessage(`✅ DC Simulation Complete!`, 'success');
                this.render();

            } else {
                this.ui.showMessage(`❌ Simulation Failed: ${results.error}`, 'error');
            }

        } catch (error) {
            console.error('Simulation error:', error);
            this.ui.showMessage(`❌ Simulation Error: ${error.message}`, 'error');
        }
    }

    displaySimulationResults(results) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content draggable-modal" style="max-width: 800px; max-height: 80vh; overflow-y: auto; position: fixed; top: 10%; left: 50%; transform: translateX(-50%);">
                <h2 style="cursor: move; user-select: none; padding: 10px; background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; margin: -20px -20px 20px -20px; border-radius: 8px 8px 0 0;">
                    <i class="fas fa-chart-line"></i> Simulation Results - ${results.analysisType?.toUpperCase() || 'DC'} Analysis
                </h2>
                
                <div style="margin: 20px 0;">
                    <h3>📊 Node Voltages</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="background: #f0f0f0;">
                                <th style="padding: 8px; border: 1px solid #ddd;">Node</th>
                                <th style="padding: 8px; border: 1px solid #ddd;">Voltage (V)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${Array.from(results.voltages || []).map(([node, voltage]) => `
                                <tr>
                                    <td style="padding: 8px; border: 1px solid #ddd;">${node}</td>
                                    <td style="padding: 8px; border: 1px solid #ddd;">${voltage.toFixed(3)} V</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div style="margin: 20px 0;">
                    <h3>⚡ Branch Currents</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="background: #f0f0f0;">
                                <th style="padding: 8px; border: 1px solid #ddd;">Branch</th>
                                <th style="padding: 8px; border: 1px solid #ddd;">Current (A)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${Array.from(results.currents || []).map(([branch, current]) => `
                                <tr>
                                    <td style="padding: 8px; border: 1px solid #ddd;">${branch}</td>
                                    <td style="padding: 8px; border: 1px solid #ddd;">${current.toFixed(3)} A</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                ${results.warnings && results.warnings.length > 0 ? `
                    <div style="margin: 20px 0;">
                        <h3>⚠️ Warnings</h3>
                        <ul style="color: #ff6600;">
                            ${results.warnings.map(w => `<li>${w}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                <button onclick="this.closest('.modal').remove()" class="primary-btn">Close</button>
            </div>
        `;
        document.body.appendChild(modal);

        // Make simulation results modal draggable
        const modalContent = modal.querySelector('.modal-content');
        const header = modalContent.querySelector('h2');
        this.makeDraggable(modalContent, header);
    }

    /**
     * Make element draggable by header
     */
    makeDraggable(element, header) {
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;

        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            const rect = element.getBoundingClientRect();
            initialX = e.clientX - rect.left;
            initialY = e.clientY - rect.top;
            element.style.transform = 'none';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            element.style.left = currentX + 'px';
            element.style.top = currentY + 'px';
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    runDiagnostics() {
        const report = this.diagnostics.runDiagnostics();
        const formattedReport = this.diagnostics.formatReport(report);

        // Display report in console
        console.log(formattedReport);

        // Create modal to show diagnostics
        this.showDiagnosticsModal(report);

        // Highlight problematic components
        this.highlightProblematicComponents(report);

        this.ui.showMessage('Wiring diagnostics complete! Check console for details.', 'info');
    }

    showDiagnosticsModal(report) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content diagnostics-modal">
                <span class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2><i class="fas fa-stethoscope"></i> Circuit Wiring Diagnostics</h2>
                
                <div class="diagnostics-status ${report.overall}">
                    <h3>Overall Status: ${report.overall.toUpperCase()}</h3>
                </div>
                
                <div class="diagnostics-summary">
                    <div class="stat-box">
                        <div class="stat-value">${report.components.total}</div>
                        <div class="stat-label">Total Components</div>
                    </div>
                    <div class="stat-box good">
                        <div class="stat-value">${report.components.connected}</div>
                        <div class="stat-label">Connected</div>
                    </div>
                    <div class="stat-box warning">
                        <div class="stat-value">${report.components.partiallyConnected}</div>
                        <div class="stat-label">Partial</div>
                    </div>
                    <div class="stat-box error">
                        <div class="stat-value">${report.components.isolated}</div>
                        <div class="stat-label">Isolated</div>
                    </div>
                </div>
                
                ${report.issues.length > 0 ? `
                    <div class="diagnostics-issues">
                        <h3><i class="fas fa-exclamation-triangle"></i> Issues Found (${report.issues.length})</h3>
                        ${report.issues.map((issue, idx) => `
                            <div class="issue-item ${issue.severity}">
                                <div class="issue-header">
                                    <span class="issue-number">${idx + 1}</span>
                                    <span class="issue-severity">${issue.severity}</span>
                                    <span class="issue-component">${issue.component}</span>
                                </div>
                                <div class="issue-message">${issue.message}</div>
                                <div class="issue-recommendation">
                                    <strong>Fix:</strong> ${issue.recommendation}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : '<div class="no-issues"><i class="fas fa-check-circle"></i> No issues found!</div>'}
                
                ${report.recommendations.length > 0 ? `
                    <div class="diagnostics-recommendations">
                        <h3><i class="fas fa-lightbulb"></i> Recommendations</h3>
                        ${report.recommendations.map((rec, idx) => `
                            <div class="recommendation-item ${rec.priority}">
                                <div class="rec-header">
                                    <span class="rec-number">${idx + 1}</span>
                                    <span class="rec-priority">${rec.priority}</span>
                                </div>
                                <div class="rec-message">${rec.message}</div>
                                <div class="rec-details">${rec.details}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <div class="modal-actions">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" class="btn btn-primary">
                        Close
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    showValidationIssues(issues) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content validation-report">
                <h2><i class="fas fa-exclamation-triangle"></i> Electrical Validation Issues</h2>
                <div class="validation-issues">
                    ${issues.map((issue, idx) => `
                        <div class="validation-issue ${issue.severity}">
                            <div class="issue-header">
                                <span class="issue-number">${idx + 1}</span>
                                <span class="issue-severity ${issue.severity}">${issue.severity.toUpperCase()}</span>
                                <span class="issue-type">${issue.type}</span>
                            </div>
                            <div class="issue-message">${issue.message}</div>
                            ${issue.details ? `
                                <div class="issue-details">
                                    ${JSON.stringify(issue.details, null, 2)}
                                </div>
                            ` : ''}
                            ${issue.componentId ? `
                                <button onclick="window.app.highlightComponent('${issue.componentId}')" class="btn-highlight">
                                    Highlight Component
                                </button>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
                <div class="modal-actions">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" class="btn btn-primary">
                        Close
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    highlightComponent(componentId) {
        this.state.clearSelection();
        const comp = this.state.getComponent(componentId);
        if (comp) {
            this.state.selectComponent(componentId);
            this.render();
        }
    }

    highlightProblematicComponents(report) {
        // Clear previous highlights
        this.state.components.forEach(comp => {
            delete comp.diagnostic;
        });

        // Highlight components with issues
        report.issues.forEach(issue => {
            if (issue.componentId) {
                const comp = this.state.getComponent(issue.componentId);
                if (comp) {
                    comp.diagnostic = {
                        severity: issue.severity,
                        message: issue.message
                    };
                }
            }
        });

        this.render();
    }

    toggleMeasurements() {
        this.state.settings.showVoltages = !this.state.settings.showVoltages;
        this.state.settings.showCurrents = !this.state.settings.showCurrents;
        this.render();
    }

    undo() {
        if (this.state.undo()) {
            this.ui.showMessage('Undo', 'info');
            this.render();
        }
    }

    redo() {
        if (this.state.redo()) {
            this.ui.showMessage('Redo', 'info');
            this.render();
        }
    }

    deleteSelected() {
        this.state.getSelectedComponents().forEach(comp => {
            this.state.removeComponent(comp.id);
        });

        this.state.getSelectedWires().forEach(wire => {
            this.state.removeWire(wire.id);
        });

        this.state.clearSelection();
        this.ui.showMessage('Deleted', 'info');
        this.render();
    }

    clearCircuit() {
        if (confirm('Are you sure you want to clear the entire circuit?')) {
            this.state.clearCircuit();
            this.ui.showMessage('Circuit cleared', 'info');
            this.render();
        }
    }

    saveCircuit() {
        const data = this.state.exportCircuit();
        const json = JSON.stringify(data, null, 2);
        const filename = `circuit-${Date.now()}.json`;
        Utils.downloadFile(json, filename, 'application/json');
        this.ui.showMessage('Circuit saved!', 'success');
    }

    loadCircuit() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const data = JSON.parse(event.target.result);
                        this.state.importCircuit(data);
                        this.ui.showMessage('Circuit loaded!', 'success');
                        this.canvas.fitToScreen();
                        this.render();
                    } catch (error) {
                        this.ui.showMessage('Error loading circuit: ' + error.message, 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    selectAll() {
        this.state.clearSelection();
        this.state.components.forEach(comp => {
            this.state.selectComponent(comp.id, true);
        });
        this.render();
    }

    copy() {
        this.state.copyToClipboard();
        this.ui.showMessage('Copied', 'info');
    }

    paste() {
        this.state.pasteFromClipboard();
        this.ui.showMessage('Pasted', 'info');
        this.render();
    }

    toggleTheme() {
        const newTheme = this.state.settings.theme === 'dark' ? 'light' : 'dark';
        this.state.settings.theme = newTheme;
        localStorage.setItem('theme', newTheme);
        this.applyTheme();
        this.render();
    }

    applyTheme() {
        document.body.className = this.state.settings.theme + '-theme';
        const icon = document.querySelector('#btnTheme i');
        if (icon) {
            icon.className = this.state.settings.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    updateInfoPanel(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);
        const zoomLevel = document.getElementById('zoomLevel');
        const canvasPos = document.getElementById('canvasPos');

        if (zoomLevel) {
            zoomLevel.textContent = `Zoom: ${Math.round(this.state.canvas.zoom * 100)}%`;
        }
        if (canvasPos) {
            canvasPos.textContent = `Position: ${Math.round(pos.x)}, ${Math.round(pos.y)}`;
        }
    }

    updateZoomLevel() {
        const zoomLevel = document.getElementById('zoomLevel');
        if (zoomLevel) {
            zoomLevel.textContent = `Zoom: ${Math.round(this.state.canvas.zoom * 100)}%`;
        }
    }

    showWelcomeModal() {
        const modal = document.getElementById('welcomeModal');
        if (!modal) return;

        // Show modal on first visit
        const hasVisited = localStorage.getItem('hasVisited');
        if (hasVisited) {
            modal.classList.add('hidden');
        }

        // Close button handler
        const closeBtn = document.getElementById('btnCloseWelcome');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
                localStorage.setItem('hasVisited', 'true');
            });
        }
    }

    showHelp() {
        // Create floating help window
        const existingHelp = document.getElementById('floatingHelp');
        if (existingHelp) {
            existingHelp.remove();
            return;
        }

        const helpWindow = document.createElement('div');
        helpWindow.id = 'floatingHelp';
        helpWindow.className = 'floating-window';
        helpWindow.innerHTML = `
            <div class="floating-header">
                <h3><i class="fas fa-question-circle"></i> Help & Shortcuts</h3>
                <button class="floating-close" onclick="document.getElementById('floatingHelp').remove()">×</button>
            </div>
            <div class="floating-content">
                <div class="help-section">
                    <h4><i class="fas fa-tools"></i> Tools</h4>
                    <ul>
                        <li><kbd>V</kbd> Selection Tool</li>
                        <li><kbd>W</kbd> Wire Tool</li>
                        <li><kbd>H</kbd> Pan Tool</li>
                    </ul>
                </div>
                <div class="help-section">
                    <h4><i class="fas fa-keyboard"></i> Shortcuts</h4>
                    <ul>
                        <li><kbd>Ctrl+Z</kbd> Undo</li>
                        <li><kbd>Ctrl+Y</kbd> Redo</li>
                        <li><kbd>Ctrl+S</kbd> Save Circuit</li>
                        <li><kbd>Ctrl+O</kbd> Load Circuit</li>
                        <li><kbd>Ctrl+A</kbd> Select All</li>
                        <li><kbd>Delete</kbd> Delete Selected</li>
                    </ul>
                </div>
                <div class="help-section">
                    <h4><i class="fas fa-bolt"></i> Analysis Tools</h4>
                    <ul>
                        <li>Click <strong>Analyze Circuit</strong> for validation</li>
                        <li>Click <strong>Simulate</strong> for circuit analysis</li>
                        <li>Use oscilloscope for waveform analysis</li>
                        <li>Add meters (V/A/W) for measurements</li>
                    </ul>
                </div>
                <div class="help-section">
                    <h4><i class="fas fa-calculator"></i> Calculation Helpers</h4>
                    <ul>
                        <li>Ohm's Law: V = I × R</li>
                        <li>Power: P = V × I = I² × R = V²/R</li>
                        <li>Series R: R_total = R1 + R2 + ...</li>
                        <li>Parallel R: 1/R_total = 1/R1 + 1/R2 + ...</li>
                        <li>RC Time: τ = R × C</li>
                        <li>Frequency: f = 1/(2π√(LC))</li>
                    </ul>
                </div>
            </div>
        `;

        document.body.appendChild(helpWindow);

        // Make it draggable
        this.makeWindowDraggable(helpWindow);
    }

    makeWindowDraggable(element) {
        const header = element.querySelector('.floating-header');
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

        header.onmousedown = dragMouseDown;

        function dragMouseDown(e) {
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }

        function elementDrag(e) {
            e.preventDefault();
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            element.style.top = (element.offsetTop - pos2) + "px";
            element.style.left = (element.offsetLeft - pos1) + "px";
        }

        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
        }
    }

    showOscilloscope() {
        const existingScope = document.getElementById('floatingScope');
        if (existingScope) {
            existingScope.remove();
            return;
        }

        const scopeWindow = document.createElement('div');
        scopeWindow.id = 'floatingScope';
        scopeWindow.className = 'floating-window';
        scopeWindow.style.width = '500px';
        scopeWindow.innerHTML = `
            <div class="floating-header">
                <h3><i class="fas fa-chart-line"></i> Oscilloscope</h3>
                <button class="floating-close" onclick="document.getElementById('floatingScope').remove()">×</button>
            </div>
            <div class="floating-content">
                <div class="scope-panel">
                    <canvas id="scopeCanvas" class="scope-canvas" width="460" height="200"></canvas>
                    <div class="scope-controls">
                        <div>
                            <label>Time/Div (ms):</label>
                            <input type="range" id="scopeTimeScale" min="1" max="100" value="10">
                            <span id="scopeTimeValue">10</span>
                        </div>
                        <div>
                            <label>Volt/Div:</label>
                            <input type="range" id="scopeVoltScale" min="1" max="50" value="5">
                            <span id="scopeVoltValue">5</span>
                        </div>
                    </div>
                    <div style="text-align: center; padding: 10px;">
                        <button class="calc-btn" onclick="app.recordScopeData()">Start Recording</button>
                        <button class="calc-btn" onclick="app.stopScopeData()">Stop</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(scopeWindow);
        this.makeWindowDraggable(scopeWindow);

        // Initialize scope canvas
        this.initScopeCanvas();
    }

    initScopeCanvas() {
        const canvas = document.getElementById('scopeCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Draw grid
        ctx.strokeStyle = '#0f0';
        ctx.lineWidth = 0.5;

        // Vertical lines
        for (let x = 0; x <= canvas.width; x += 46) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y <= canvas.height; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Center lines (brighter)
        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);
        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();
    }

    recordScopeData() {
        this.ui.showMessage('Oscilloscope recording started', 'info');
    }

    stopScopeData() {
        this.ui.showMessage('Oscilloscope recording stopped', 'info');
    }

    showCalculator() {
        // Use new CalculatorPanel if available
        if (this.calculatorPanel) {
            this.calculatorPanel.toggle();
            return;
        }

        // Fallback to old calculator
        const existingCalc = document.getElementById('floatingCalculator');
        if (existingCalc) {
            existingCalc.remove();
            return;
        }

        const calcWindow = document.createElement('div');
        calcWindow.id = 'floatingCalculator';
        calcWindow.className = 'floating-window calculator-window';
        calcWindow.innerHTML = `
            <div class="floating-header">
                <h3><i class="fas fa-calculator"></i> Electrical Calculator</h3>
                <button class="floating-close" onclick="document.getElementById('floatingCalculator').remove()">×</button>
            </div>
            <div class="floating-content">
                <div class="calc-section">
                    <h4>Ohm's Law (V = I × R)</h4>
                    <div class="calc-input-group">
                        <label>Voltage (V):</label>
                        <input type="number" id="calcV" placeholder="Enter voltage">
                    </div>
                    <div class="calc-input-group">
                        <label>Current (A):</label>
                        <input type="number" id="calcI" placeholder="Enter current">
                    </div>
                    <div class="calc-input-group">
                        <label>Resistance (Ω):</label>
                        <input type="number" id="calcR" placeholder="Enter resistance">
                    </div>
                    <div class="calc-buttons">
                        <button class="calc-btn" onclick="app.calculateOhmsLaw()">Calculate</button>
                        <button class="calc-btn" onclick="app.clearCalculator()">Clear</button>
                    </div>
                    <div id="calcResult" class="calc-result" style="display: none;"></div>
                </div>
                
                <div class="calc-section" style="margin-top: 20px;">
                    <h4>Power Formulas</h4>
                    <div class="help-section">
                        <ul>
                            <li>P = V × I</li>
                            <li>P = I² × R</li>
                            <li>P = V² / R</li>
                        </ul>
                    </div>
                </div>
                
                <div class="calc-section" style="margin-top: 20px;">
                    <h4>Series/Parallel Resistors</h4>
                    <div class="calc-input-group">
                        <label>R1 (Ω):</label>
                        <input type="number" id="calcR1" placeholder="Resistor 1">
                    </div>
                    <div class="calc-input-group">
                        <label>R2 (Ω):</label>
                        <input type="number" id="calcR2" placeholder="Resistor 2">
                    </div>
                    <div class="calc-buttons">
                        <button class="calc-btn" onclick="app.calculateSeries()">Series</button>
                        <button class="calc-btn" onclick="app.calculateParallel()">Parallel</button>
                    </div>
                    <div id="calcResistorResult" class="calc-result" style="display: none;"></div>
                </div>
            </div>
        `;

        document.body.appendChild(calcWindow);
        this.makeWindowDraggable(calcWindow);
    }

    calculateOhmsLaw() {
        const v = parseFloat(document.getElementById('calcV').value);
        const i = parseFloat(document.getElementById('calcI').value);
        const r = parseFloat(document.getElementById('calcR').value);

        const result = document.getElementById('calcResult');
        result.style.display = 'block';

        if (!isNaN(v) && !isNaN(i)) {
            const calcR = v / i;
            result.innerHTML = `R = ${calcR.toFixed(2)} Ω<br>P = ${(v * i).toFixed(2)} W`;
        } else if (!isNaN(v) && !isNaN(r)) {
            const calcI = v / r;
            result.innerHTML = `I = ${calcI.toFixed(3)} A<br>P = ${(v * calcI).toFixed(2)} W`;
        } else if (!isNaN(i) && !isNaN(r)) {
            const calcV = i * r;
            result.innerHTML = `V = ${calcV.toFixed(2)} V<br>P = ${(i * calcV).toFixed(2)} W`;
        } else {
            result.innerHTML = 'Please enter at least 2 values';
        }
    }

    clearCalculator() {
        document.getElementById('calcV').value = '';
        document.getElementById('calcI').value = '';
        document.getElementById('calcR').value = '';
        document.getElementById('calcResult').style.display = 'none';
    }

    showMotorAnalysis() {
        const selected = this.state.getSelectedComponents();
        const motorComponent = selected.find(c => 
            c.type === '3phase_motor' || 
            c.type === 'motor' || 
            c.name?.toLowerCase().includes('motor')
        );

        if (this.motorAnalysisPanel) {
            this.motorAnalysisPanel.show(motorComponent);
        }
    }

    calculateSeries() {
        const r1 = parseFloat(document.getElementById('calcR1').value);
        const r2 = parseFloat(document.getElementById('calcR2').value);

        const result = document.getElementById('calcResistorResult');
        if (!isNaN(r1) && !isNaN(r2)) {
            result.style.display = 'block';
            result.innerHTML = `R_total = ${(r1 + r2).toFixed(2)} Ω`;
        } else {
            result.style.display = 'block';
            result.innerHTML = 'Please enter both resistor values';
        }
    }

    calculateParallel() {
        const r1 = parseFloat(document.getElementById('calcR1').value);
        const r2 = parseFloat(document.getElementById('calcR2').value);

        const result = document.getElementById('calcResistorResult');
        if (!isNaN(r1) && !isNaN(r2)) {
            const rTotal = (r1 * r2) / (r1 + r2);
            result.style.display = 'block';
            result.innerHTML = `R_total = ${rTotal.toFixed(2)} Ω`;
        } else {
            result.style.display = 'block';
            result.innerHTML = 'Please enter both resistor values';
        }
    }

    async switchComponentLibrary(filter) {
        this.state.settings.componentLibraryFilter = filter;

        // Filter components by main category - only show selected type
        if (filter === 'electrical') {
            this.ui.setupComponentPanel('ELECTRICAL');
            this.ui.showMessage('⚡ Electrical Power & Control Components', 'info');
        } else if (filter === 'electronics') {
            this.ui.setupComponentPanel('ELECTRONICS');
            this.ui.showMessage('🔌 Electronics & Semiconductors Components', 'info');
        }
    }

    async loadExampleCircuits() {
        try {
            // Try multiple filenames and add cache-busting to avoid stale data
            const candidates = [
                'example-circuits.json',
                './example-circuits.json',
                '/example-circuits.json',
                'hydraulic-examples.json',
                './hydraulic-examples.json',
                '/hydraulic-examples.json'
            ];

            let lastError = null;
            let data = null;
            for (const url of candidates) {
                const bust = url + (url.includes('?') ? '&' : '?') + 't=' + Date.now();
                try {
                    const response = await fetch(bust, { cache: 'no-store' });
                    if (!response.ok) {
                        lastError = new Error(`HTTP ${response.status} ${response.statusText}`);
                        console.warn('Fetch failed for', url, lastError.message);
                        continue;
                    }

                    const contentType = response.headers.get('content-type') || '';
                    if (!contentType.includes('application/json')) {
                        lastError = new Error('Non-JSON response, trying next candidate');
                        console.warn('Skipping non-JSON response for', url);
                        continue;
                    }

                    try {
                        const parsed = await response.json();
                        if (Array.isArray(parsed.examples) && parsed.examples.length > 0) {
                            data = parsed;
                            console.log('Loaded examples from', url, 'count:', parsed.examples.length);
                            break;
                        } else {
                            lastError = new Error('Examples array missing or empty');
                            console.warn('No examples found in', url);
                        }
                    } catch (parseErr) {
                        lastError = parseErr;
                        console.warn('JSON parse failed for', url, parseErr.message);
                    }
                } catch (err) {
                    lastError = err;
                    console.warn('Fetch error for', url, err.message);
                }
            }

            if (!data) {
                throw lastError || new Error('Unable to load any examples JSON');
            }

            const loadedCount = data.examples.length;
            this.examples = data.examples;
            console.log('Loaded examples:', loadedCount, 'circuits');

            const select = document.getElementById('exampleCircuits');
            if (!select) {
                console.error('Example circuits dropdown not found');
                return;
            }

            // clear old options except placeholder
            while (select.options.length > 1) select.remove(1);

            // Group by category (fallback to "Uncategorized")
            const categories = {};
            this.examples.forEach(ex => {
                const cat = ex.category || 'Uncategorized';
                if (!categories[cat]) {
                    categories[cat] = [];
                }
                categories[cat].push(ex);
            });

            // Add options grouped by category
            Object.keys(categories).sort().forEach(category => {
                const optgroup = document.createElement('optgroup');
                optgroup.label = category + ' (' + categories[category].length + ')';
                categories[category].forEach(ex => {
                    const option = document.createElement('option');
                    option.value = ex.id;
                    option.textContent = ex.name;
                    option.title = ex.description;
                    optgroup.appendChild(option);
                });
                select.appendChild(optgroup);
            });
            if (select.options.length <= 1) {
                console.warn('Examples appear empty after load. Falling back to built-in examples.');
                // Populate dropdown from fallback examples
                const fallback = this.getFallbackExamples();
                this.examples = fallback;
                const optgroup = document.createElement('optgroup');
                optgroup.label = 'Fallback (' + fallback.length + ')';
                fallback.forEach(ex => {
                    const option = document.createElement('option');
                    option.value = ex.id;
                    option.textContent = ex.name;
                    option.title = ex.description;
                    optgroup.appendChild(option);
                });
                select.appendChild(optgroup);
                this.ui?.showMessage('Using fallback examples (JSON not loaded).', 'warning');
            }

            this.ui?.showMessage('Examples ready: ' + this.examples.length, 'success');
            console.log('Example circuits loaded successfully');
        } catch (error) {
            console.error('Failed to load example circuits:', error);
            this.ui?.showMessage('Failed to load example circuits: ' + (error?.message || error), 'error');
        }
    }

    // Helper function to get terminal position with rotation support
    getTerminalPosition(component, terminalIndex) {
        if (!component.terminals || !component.terminals[terminalIndex]) {
            console.warn('Terminal not found:', component.id, terminalIndex);
            return null;
        }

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

    getFallbackExamples() {
        // Minimal always-available examples to keep the dropdown usable if JSON fails
        return [
            {
                id: 'fallback-basic-loop',
                name: 'Fallback: Pump to Motor',
                category: 'Power & Control',
                description: 'Simple pump → relief → motor → tank loop',
                circuit: {
                    components: [
                        { id: 'tank1', type: 'RESERVOIR', x: 120, y: 420 },
                        { id: 'pump1', type: 'PUMP', x: 260, y: 280, properties: { displacement: '10' } },
                        { id: 'relief1', type: 'PRESSURE_RELIEF', x: 460, y: 280, properties: { setPoint: '200' } },
                        { id: 'motor1', type: 'MOTOR', x: 660, y: 280, properties: { displacement: '12' } }
                    ],
                    connections: [
                        { from: { compId: 'tank1', termIndex: 0 }, to: { compId: 'pump1', termIndex: 0 } },
                        { from: { compId: 'pump1', termIndex: 1 }, to: { compId: 'relief1', termIndex: 0 } },
                        { from: { compId: 'relief1', termIndex: 1 }, to: { compId: 'motor1', termIndex: 0 } },
                        { from: { compId: 'motor1', termIndex: 1 }, to: { compId: 'tank1', termIndex: 0 } }
                    ]
                }
            },
            {
                id: 'fallback-cylinder',
                name: 'Fallback: Cylinder Extend/Retract',
                category: 'Actuation',
                description: 'Pump → 4/3 valve → double-acting cylinder with tank return',
                circuit: {
                    components: [
                        { id: 'tank1', type: 'RESERVOIR', x: 120, y: 480 },
                        { id: 'pump1', type: 'PUMP', x: 200, y: 320, properties: { displacement: '10' } },
                        { id: 'valve1', type: 'DIRECTIONAL_CONTROL', x: 380, y: 320, properties: { spoolType: '4/3' } },
                        { id: 'cyl1', type: 'CYLINDER', x: 640, y: 320, properties: { bore: '40', stroke: '250' } }
                    ],
                    connections: [
                        { from: { compId: 'tank1', termIndex: 0 }, to: { compId: 'pump1', termIndex: 0 } },
                        { from: { compId: 'pump1', termIndex: 1 }, to: { compId: 'valve1', termIndex: 0 } },
                        { from: { compId: 'valve1', termIndex: 1 }, to: { compId: 'tank1', termIndex: 0 } },
                        { from: { compId: 'valve1', termIndex: 2 }, to: { compId: 'cyl1', termIndex: 0 } },
                        { from: { compId: 'valve1', termIndex: 3 }, to: { compId: 'cyl1', termIndex: 1 } },
                        { from: { compId: 'cyl1', termIndex: 2 }, to: { compId: 'tank1', termIndex: 0 } }
                    ]
                }
            }
        ];
    }

    loadExample(exampleId) {
        const example = this.examples?.find(ex => ex.id === exampleId);
        if (!example) return;

        console.log('Loading example:', example.name);

        // Clear current circuit
        this.state.components = [];
        this.state.wires = [];
        this.state.connections = [];

        // Load components with proper structure from ComponentDefinitions
        example.circuit.components.forEach(compData => {
            const def = COMPONENT_DEFINITIONS[compData.type];
            if (!def) {
                console.warn('Unknown component type:', compData.type);
                return;
            }

            // Extract property values from the properties object
            const propertyValues = {};
            if (compData.properties) {
                Object.keys(compData.properties).forEach(key => {
                    propertyValues[key] = compData.properties[key];
                });
            }

            const component = {
                id: compData.id,
                type: compData.type,
                x: compData.x,
                y: compData.y,
                rotation: compData.rotation || 0,
                w: def.w || 80,
                h: def.h || 60,
                terminals: def.terminals ? JSON.parse(JSON.stringify(def.terminals)) : [],
                properties: JSON.parse(JSON.stringify(def.properties || {})),
                propertiesValues: propertyValues,
                value: compData.properties?.value || def.defaultValue || ''
            };

            console.log('Added component:', component);
            this.state.addComponent(component);
            
            // Initialize animation for this component
            if (this.animator) {
                this.animator.initComponent(component.id, component.type);
            }
        });

        // Build obstacle map FIRST before calculating any routes
        if (this.tools.wire && this.tools.wire.wireRouter) {
            this.tools.wire.wireRouter.buildObstacleMap();
            console.log('Wire router obstacle map built with', this.state.components.length, 'components');
        }

        // Load hydraulic connections (pipes)
        if (example.circuit.connections && Array.isArray(example.circuit.connections)) {
            example.circuit.connections.forEach(conn => {
                if (!conn.from || !conn.to) return;
                this.state.connections.push({
                    id: conn.id || `conn_${Date.now()}_${Math.random()}`,
                    from: conn.from,
                    to: conn.to,
                    type: 'PIPE'
                });
            });
        }

        // Load wires and calculate routes properly (if provided)
        if (example.circuit.wires && Array.isArray(example.circuit.wires)) {
            example.circuit.wires.forEach(wireData => {
                const fromComp = this.state.getComponent(wireData.from.componentId);
                const toComp = this.state.getComponent(wireData.to.componentId);

                if (!fromComp || !toComp) {
                    console.warn('Wire references missing component:', wireData);
                    return;
                }

                // Calculate proper route using WireTool's router
                const fromTerminal = this.getTerminalPosition(fromComp, wireData.from.terminalIndex);
                const toTerminal = this.getTerminalPosition(toComp, wireData.to.terminalIndex);

                if (!fromTerminal || !toTerminal) {
                    console.warn('Wire terminals not found:', wireData);
                    return;
                }

                // Create wire with calculated route
                const wire = {
                    id: wireData.id || `wire_${Date.now()}_${Math.random()}`,
                    from: wireData.from,
                    to: wireData.to,
                    route: null, // Will be calculated next
                    customRoute: false
                };

                // Calculate route using the wire tool's router with obstacle avoidance
                if (this.tools.wire && this.tools.wire.wireRouter) {
                    const route = this.tools.wire.wireRouter.calculateRoute(
                        { x: fromTerminal.x, y: fromTerminal.y },
                        { x: toTerminal.x, y: toTerminal.y },
                        { excludeComponentIds: [wireData.from.componentId, wireData.to.componentId] }
                    );
                    
                    if (route && route.length > 0) {
                        wire.route = route;
                        console.log(`Wire ${wire.id}: route calculated with ${route.length} points`);
                    } else {
                        console.warn(`Wire ${wire.id}: route calculation failed, will use fallback`);
                    }
                }

                this.state.addWire(wire);
            });
        }

        console.log('Loaded components:', this.state.components.length);
        console.log('Loaded connections:', this.state.connections.length);
        console.log('Loaded wires:', this.state.wires.length);

        // Initialize PLC system after circuit load
        if (this.plcSimulator) {
            this.plcSimulator.initialize();
            console.log('PLC system initialized');
        }

        this.render();
        this.ui.showMessage(`Loaded: ${example.name}`, 'success');

        // Auto-run hydraulic analysis for the loaded example and show panel
        try {
            const results = this.analyzer?.analyzeCircuit?.();
            if (results) {
                console.log('Auto analysis results:', results);
                this.circuitAnalysisPanel?.updateResults(results);
                this.circuitAnalysisPanel?.open();
            }
        } catch (err) {
            console.warn('Auto analysis failed after load:', err?.message || err);
        }

        // Optionally start animations to visualize the system immediately
        try {
            this.startAnimation?.();
        } catch (err) {
            console.warn('Auto animation start failed:', err?.message || err);
        }
    }

    showVFDPanel() {
        if (this.vfdControlPanel) {
            const selectedVFD = this.state.components.find(c =>
                this.state.selectedComponents.includes(c.id) && c.type === 'VFD'
            );

            if (selectedVFD) {
                this.vfdControlPanel.show(selectedVFD.id);
            } else {
                this.ui.showMessage('Please select a VFD component first', 'info');
            }
        }
    }

    showPLCPanel() {
        if (this.plcControlPanel) {
            // Re-scan circuit for PLC components before showing panel
            if (this.plcSimulator) {
                this.plcSimulator.initialize();
            }
            this.plcControlPanel.show();
        }
    }

    /**
     * Start component animations
     */
    startAnimation() {
        if (!this.animator) return;

        console.log('Starting component animations...');

        // Initialize all components for animation
        this.state.components.forEach(comp => {
            this.animator.initComponent(comp.id, comp.type);
        });

        // Start all animations
        this.animator.startAll(1.0);

        // Start animation loop
        if (!this.animationLoop) {
            const animate = () => {
                this.animator.update(0.016); // ~60fps
                this.render();
                this.animationLoop = requestAnimationFrame(animate);
            };
            this.animationLoop = requestAnimationFrame(animate);
        }
    }

    /**
     * Stop component animations
     */
    stopAnimation() {
        if (!this.animator) return;

        console.log('Stopping component animations...');

        // Stop all animations
        this.animator.stopAll();

        // Cancel animation loop
        if (this.animationLoop) {
            cancelAnimationFrame(this.animationLoop);
            this.animationLoop = null;
        }

        this.render();
    }

    /**
     * Reset all animations
     */
    resetAnimation() {
        if (!this.animator) return;

        console.log('Resetting animations...');
        this.animator.reset();
        this.render();
    }
}
// Initialize application
window.app = new HydraulicSimulator();
