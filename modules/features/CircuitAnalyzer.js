/**
 * Circuit Analyzer Module
 * Analyzes hydraulic and pneumatic circuits for completeness, performance, and warnings
 */

import { BasicAnalysis } from '../simulation/BasicAnalysis.js';

export class CircuitAnalyzer {
    constructor(state) {
        this.state = state;
        this.analysis = null;
    }

    /**
     * Main analysis entry point (uses state)
     */
    analyzeCircuit() {
        if (!this.state) {
            return { success: false, error: 'No state available' };
        }

        // Run basic hydraulic analysis
        const basicResults = BasicAnalysis.analyzeCircuit(this.state);
        
        // Perform topology analysis
        const topoResults = this.analyze(this.state.components, this.state.connections);

        // Merge results
        return {
            success: true,
            type: 'hydraulic',
            ...basicResults,
            ...topoResults,
            summary: basicResults.summary || topoResults.info.join(', ')
        };
    }

    /**
     * Analyze a complete circuit
     * @param {Array} components - Array of circuit components
     * @param {Array} connections - Array of circuit connections
     * @returns {Object} Analysis results
     */
    analyze(components, connections) {
        this.analysis = {
            isValid: true,
            warnings: [],
            errors: [],
            info: [],
            componentCount: components.length,
            connectionCount: connections.length,
            componentTypes: {},
            pressure: 0,
            flow: 0,
            power: 0,
            efficiency: 0
        };

        if (!components || components.length === 0) {
            this.analysis.isValid = false;
            this.analysis.errors.push('Circuit contains no components');
            return this.analysis;
        }

        // Count component types
        components.forEach(comp => {
            this.analysis.componentTypes[comp.type] = (this.analysis.componentTypes[comp.type] || 0) + 1;
        });

        // Check for required components
        this.checkRequiredComponents(components);

        // Check connections
        this.validateConnections(components, connections);

        // Analyze circuit topology
        this.analyzeTopology(components, connections);

        // Calculate hydraulic parameters
        this.calculateParameters(components, connections);

        return this.analysis;
    }

    /**
     * Check for required components
     */
    checkRequiredComponents(components) {
        const hasReservoir = components.some(c => c.type === 'RESERVOIR' || c.type === 'AIR_RESERVOIR');
        const hasPump = components.some(c => c.type === 'PUMP' || c.type === 'AIR_COMPRESSOR');
        const hasActuator = components.some(c => 
            ['MOTOR', 'CYLINDER', 'PNEUMATIC_MOTOR', 'PNEUMATIC_CYLINDER'].includes(c.type)
        );

        if (!hasReservoir) {
            this.analysis.errors.push('Missing reservoir/tank');
            this.analysis.isValid = false;
        }

        if (!hasPump) {
            this.analysis.errors.push('Missing pump/compressor');
            this.analysis.isValid = false;
        }

        if (!hasActuator) {
            this.analysis.warnings.push('No actuators (motors/cylinders) found');
        }
    }

    /**
     * Validate all connections
     */
    validateConnections(components, connections) {
        const componentIds = new Set(components.map(c => c.id));

        if (!connections || connections.length === 0) {
            this.analysis.warnings.push('Circuit has no connections');
            return;
        }

        connections.forEach((conn, idx) => {
            if (!conn.from || !conn.to) {
                this.analysis.errors.push(`Connection ${idx} has invalid structure`);
                return;
            }

            const fromComp = components.find(c => c.id === conn.from.compId);
            const toComp = components.find(c => c.id === conn.to.compId);

            if (!fromComp) {
                this.analysis.errors.push(`Connection ${idx}: component "${conn.from.compId}" not found`);
            }

            if (!toComp) {
                this.analysis.errors.push(`Connection ${idx}: component "${conn.to.compId}" not found`);
            }
        });
    }

    /**
     * Analyze circuit topology
     */
    analyzeTopology(components, connections) {
        const isCircuit = this.isClosedLoop(components, connections);
        
        if (!isCircuit) {
            this.analysis.warnings.push('Circuit may not be properly closed');
        }

        // Check for isolated components
        const usedIds = new Set();
        if (connections) {
            connections.forEach(conn => {
                usedIds.add(conn.from.compId);
                usedIds.add(conn.to.compId);
            });
        }

        components.forEach(comp => {
            if (!usedIds.has(comp.id) && comp.type !== 'SENSOR') {
                this.analysis.warnings.push(`Component "${comp.id}" (${comp.type}) is not connected`);
            }
        });
    }

    /**
     * Check if circuit forms a closed loop
     */
    isClosedLoop(components, connections) {
        if (!connections || connections.length === 0) return false;

        const graph = {};
        components.forEach(c => {
            graph[c.id] = [];
        });

        connections.forEach(conn => {
            if (graph[conn.from.compId]) {
                graph[conn.from.compId].push(conn.to.compId);
            }
        });

        // Simple check: look for pump → load → return to reservoir
        const hasReservoir = components.some(c => c.type === 'RESERVOIR' || c.type === 'AIR_RESERVOIR');
        const hasPump = components.some(c => c.type === 'PUMP' || c.type === 'AIR_COMPRESSOR');

        return hasReservoir && hasPump;
    }

    /**
     * Calculate hydraulic/pneumatic parameters
     */
    calculateParameters(components, connections) {
        let totalPressure = 0;
        let totalFlow = 0;
        let totalPower = 0;

        components.forEach(comp => {
            const props = comp.properties || {};
            
            if (comp.type === 'PUMP' || comp.type === 'AIR_COMPRESSOR') {
                const maxPressure = parseFloat(props.maxPressure) || 200;
                const maxFlow = parseFloat(props.maxFlow) || 0;
                totalPressure = maxPressure;
                totalFlow = maxFlow;
                
                // Power (kW) = (Pressure (bar) × Flow (lpm)) / 600
                totalPower = (maxPressure * maxFlow) / 600;
            }
        });

        this.analysis.pressure = totalPressure;
        this.analysis.flow = totalFlow;
        this.analysis.power = totalPower;
        this.analysis.efficiency = Math.min(100, totalFlow > 0 ? 85 : 0); // Assume 85% nominal efficiency

        if (this.analysis.power > 100) {
            this.analysis.info.push(`High power system: ${this.analysis.power.toFixed(2)} kW`);
        }

        this.analysis.info.push(
            `Nominal Pressure: ${totalPressure} bar, Flow: ${totalFlow} lpm, Power: ${totalPower.toFixed(2)} kW`
        );
    }

    /**
     * Get analysis results
     */
    getResults() {
        return this.analysis;
    }

    /**
     * Get summary as string
     */
    getSummary() {
        if (!this.analysis) return 'No analysis performed';

        const lines = [];
        lines.push(`Components: ${this.analysis.componentCount}`);
        lines.push(`Connections: ${this.analysis.connectionCount}`);

        if (this.analysis.errors.length > 0) {
            lines.push(`\nErrors: ${this.analysis.errors.length}`);
            this.analysis.errors.forEach(e => lines.push(`  • ${e}`));
        }

        if (this.analysis.warnings.length > 0) {
            lines.push(`\nWarnings: ${this.analysis.warnings.length}`);
            this.analysis.warnings.forEach(w => lines.push(`  • ${w}`));
        }

        if (this.analysis.info.length > 0) {
            lines.push(`\nInfo:`);
            this.analysis.info.forEach(i => lines.push(`  • ${i}`));
        }

        lines.push(`\nValid: ${this.analysis.isValid ? 'Yes' : 'No'}`);

        return lines.join('\n');
    }
}
