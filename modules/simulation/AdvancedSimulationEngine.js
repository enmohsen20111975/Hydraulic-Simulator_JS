/**
 * Advanced Simulation Integration Module (Hydraulic-only)
 * Provides hydraulic circuit simulation capabilities
 * Electrical solvers removed - hydraulic focus only
 */

// Electrical solvers removed (not needed for hydraulic simulator)
// import { SPICESolver } from '../simulation/SPICESolver.js';
// import { TransientSolver } from '../simulation/TransientSolver.js';
// import { ACSolver } from '../simulation/ACSolver.js';
import { WaveformPlotter } from '../ui/WaveformPlotter.js';

export class AdvancedSimulationEngine {
    constructor(state) {
        this.state = state;
        
        // No electrical solvers - hydraulic only
        // Simulation results
        this.results = {
            dc: null,
            transient: null,
            ac: null
        };
        
        // Waveform plotters
        this.plotters = new Map();
        
        // Simulation state
        this.running = false;
        this.animationFrame = null;
        
        console.log('Advanced Simulation Engine initialized (Hydraulic-only)');
    }
    
    /**
     * Start hydraulic simulation
     */
    async start() {
        if (this.running) {
            console.log('Simulation already running');
            return;
        }
        
        this.running = true;
        console.log('🔄 Starting hydraulic simulation...');
        
        // Run simulation loop
        this.simulationLoop();
        
        return { success: true, message: 'Hydraulic simulation started' };
    }
    
    /**
     * Stop hydraulic simulation
     */
    async stop() {
        if (!this.running) {
            console.log('Simulation not running');
            return;
        }
        
        this.running = false;
        
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
        
        console.log('⏹️ Hydraulic simulation stopped');
        return { success: true, message: 'Hydraulic simulation stopped' };
    }
    
    /**
     * Check if simulation is running
     */
    isRunning() {
        return this.running;
    }
    
    /**
     * Main simulation loop
     */
    simulationLoop() {
        if (!this.running) return;
        
        // Calculate hydraulic flow and pressure for each component
        this.updateHydraulicSystem();
        
        // Update visualization
        if (window.app && window.app.render) {
            window.app.render();
        }
        
        // Continue loop
        this.animationFrame = requestAnimationFrame(() => this.simulationLoop());
    }
    
    /**
     * Update hydraulic system calculations
     */
    updateHydraulicSystem() {
        const components = this.state.components || [];
        
        // Simple hydraulic simulation
        components.forEach(comp => {
            if (comp.type === 'PUMP') {
                comp.flowRate = comp.flowRate || 100; // L/min
                comp.pressure = comp.pressure || 210; // bar
            } else if (comp.type === 'MOTOR') {
                comp.flowRate = comp.flowRate || 80; // L/min
                comp.speed = comp.speed || 1500; // rpm
            }
        });
    }
    
    /**
     * Run DC Analysis (not applicable for hydraulic systems)
     */
    runDCAnalysis() {
        console.log('DC Analysis not applicable for hydraulic systems');
        return null;
    }
    
    /**
     * Run Transient Analysis (placeholder)
     */
    runTransientAnalysis(options = {}) {
        console.log('=== TRANSIENT ANALYSIS ===');
        
        const defaultOptions = {
            timeStep: 10e-6,  // 10µs
            stopTime: 0.1,    // 100ms
            method: 'trapezoidal'
        };
        
        const params = { ...defaultOptions, ...options };
        
        try {
            this.results.transient = this.transientSolver.solve(params);
            console.log('✓ Transient Analysis complete');
            this.displayTransientResults();
            return this.results.transient;
        } catch (error) {
            console.error('Transient Analysis error:', error);
            return null;
        }
    }
    
    /**
     * Run AC Analysis
     */
    runACAnalysis(options = {}) {
        console.log('=== AC ANALYSIS ===');
        
        const defaultOptions = {
            startFreq: 1,
            stopFreq: 1e6,
            pointsPerDecade: 20
        };
        
        const params = { ...defaultOptions, ...options };
        
        try {
            this.results.ac = this.acSolver.solve(params);
            console.log('✓ AC Analysis complete');
            this.displayACResults();
            return this.results.ac;
        } catch (error) {
            console.error('AC Analysis error:', error);
            return null;
        }
    }
    
    /**
     * Display DC results in console
     */
    displayDCResults() {
        if (!this.results.dc) return;
        
        console.log('\n--- Node Voltages ---');
        this.results.dc.nodeVoltages.forEach((voltage, nodeId) => {
            if (nodeId !== '0' && nodeId !== 'ground' && nodeId !== 'GND') {
                console.log(`  Node ${nodeId}: ${voltage.toFixed(3)} V`);
            }
        });
        
        console.log('\n--- Branch Currents ---');
        this.results.dc.branchCurrents.forEach((current, compId) => {
            const comp = this.state.components.find(c => c.id === compId);
            const label = comp ? comp.label || comp.type : compId;
            console.log(`  ${label}: ${(current * 1000).toFixed(3)} mA`);
        });
        
        // Calculate total power
        const power = this.spiceSolver.calculatePower(this.results.dc);
        let totalPower = 0;
        power.forEach(p => totalPower += Math.abs(p));
        console.log(`\n--- Total Power: ${totalPower.toFixed(3)} W ---`);
    }
    
    /**
     * Display Transient results summary
     */
    displayTransientResults() {
        if (!this.results.transient) return;
        
        console.log('\n--- Transient Analysis Summary ---');
        console.log(`  Time points: ${this.results.transient.time.length}`);
        console.log(`  Duration: ${this.results.transient.time[this.results.transient.time.length - 1].toFixed(6)} s`);
        
        // Show RMS values for each node
        console.log('\n--- Node RMS Voltages ---');
        this.results.transient.nodeVoltages.forEach((waveform, nodeId) => {
            if (nodeId !== '0' && nodeId !== 'ground' && nodeId !== 'GND') {
                const rms = this.transientSolver.calculateRMS(waveform);
                const peak = this.transientSolver.findPeak(waveform);
                console.log(`  Node ${nodeId}: RMS=${rms.toFixed(3)}V, Peak=${peak.toFixed(3)}V`);
            }
        });
    }
    
    /**
     * Display AC results summary
     */
    displayACResults() {
        if (!this.results.ac) return;
        
        console.log('\n--- AC Analysis Summary ---');
        console.log(`  Frequency points: ${this.results.ac.frequency.length}`);
        console.log(`  Range: ${this.results.ac.frequency[0].toFixed(2)} Hz to ${this.results.ac.frequency[this.results.ac.frequency.length - 1].toFixed(2)} Hz`);
    }
    
    /**
     * Plot transient waveform
     */
    plotTransientWaveform(nodeId, canvasId) {
        if (!this.results.transient) {
            console.error('No transient results available');
            return;
        }
        
        const waveform = this.transientSolver.getNodeWaveform(nodeId);
        
        if (!waveform || waveform.voltage.length === 0) {
            console.error(`No waveform data for node ${nodeId}`);
            return;
        }
        
        // Create or get plotter
        let plotter = this.plotters.get(canvasId);
        if (!plotter) {
            plotter = new WaveformPlotter(canvasId, {
                title: `Node ${nodeId} - Transient Analysis`,
                xlabel: 'Time (s)',
                ylabel: 'Voltage (V)'
            });
            this.plotters.set(canvasId, plotter);
        }
        
        // Add trace
        plotter.clearTraces();
        plotter.addTrace({
            x: waveform.time,
            y: waveform.voltage,
            label: `V(${nodeId})`,
            color: '#00ff00'
        });
        
        plotter.draw();
    }
    
    /**
     * Plot Bode diagram
     */
    plotBodeDiagram(nodeId, canvasIdMag, canvasIdPhase) {
        if (!this.results.ac) {
            console.error('No AC results available');
            return;
        }
        
        const bode = this.acSolver.getBodePlot(nodeId);
        
        if (!bode) {
            console.error(`No Bode plot data for node ${nodeId}`);
            return;
        }
        
        // Magnitude plot
        let plotterMag = this.plotters.get(canvasIdMag);
        if (!plotterMag) {
            plotterMag = new WaveformPlotter(canvasIdMag, {
                title: `Node ${nodeId} - Magnitude`,
                xlabel: 'Frequency (Hz)',
                ylabel: 'Magnitude (dB)'
            });
            this.plotters.set(canvasIdMag, plotterMag);
        }
        
        plotterMag.clearTraces();
        plotterMag.addTrace({
            x: bode.frequency,
            y: bode.magnitudeDB,
            label: `|V(${nodeId})|`,
            color: '#00ff00'
        });
        plotterMag.draw();
        
        // Phase plot
        let plotterPhase = this.plotters.get(canvasIdPhase);
        if (!plotterPhase) {
            plotterPhase = new WaveformPlotter(canvasIdPhase, {
                title: `Node ${nodeId} - Phase`,
                xlabel: 'Frequency (Hz)',
                ylabel: 'Phase (degrees)'
            });
            this.plotters.set(canvasIdPhase, plotterPhase);
        }
        
        plotterPhase.clearTraces();
        plotterPhase.addTrace({
            x: bode.frequency,
            y: bode.phase,
            label: `∠V(${nodeId})`,
            color: '#ff0000'
        });
        plotterPhase.draw();
    }
    
    /**
     * Export results to JSON
     */
    exportResults() {
        return {
            dc: this.results.dc,
            transient: this.results.transient ? {
                time: this.results.transient.time,
                nodeVoltages: Array.from(this.results.transient.nodeVoltages.entries())
            } : null,
            ac: this.results.ac ? {
                frequency: this.results.ac.frequency,
                nodes: Array.from(this.results.ac.nodes.entries())
            } : null
        };
    }
    
    /**
     * Get analysis type recommendation based on circuit
     */
    recommendAnalysis() {
        const hasAC = this.state.components.some(c => 
            c.type === 'AC_SOURCE' || c.type === 'vac_source'
        );
        
        const hasReactive = this.state.components.some(c =>
            c.type === 'CAPACITOR' || c.type === 'INDUCTOR' ||
            c.type === 'capacitor_standard' || c.type === 'inductor_standard'
        );
        
        if (hasAC && hasReactive) {
            return ['dc', 'transient', 'ac'];
        } else if (hasReactive) {
            return ['dc', 'transient'];
        } else {
            return ['dc'];
        }
    }
}
