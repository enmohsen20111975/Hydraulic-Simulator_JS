/**
 * Circuit Integration Module
 * Connects hydraulic circuit calculations to the simulator
 */

export class CircuitIntegration {
    constructor(state) {
        this.state = state;
        this.calculator = null;
        this.engineer = null;
        this.solver = null;
        
        this.initializeModules();
    }

    async initializeModules() {
        try {
            // Dynamically import calculation modules
            const { default: CircuitCalculator } = await import('../calculations/CircuitCalculator.js').catch(() => ({ default: null }));
            
            if (CircuitCalculator) this.calculator = new CircuitCalculator();
            
            console.log('✅ Hydraulic circuit integration modules loaded');
        } catch (error) {
            console.warn('⚠️ Some calculation modules not available:', error);
        }
    }

    /**
     * Auto-calculate motor starter requirements when motor is added
     */
    calculateMotorStarter(motorComponent) {
        if (!this.engineer) return null;
        
        const power = parseFloat(motorComponent.properties?.power) || 0.5;
        const voltage = parseFloat(motorComponent.properties?.voltage) || 400;
        
        return this.engineer.calculateMotorStarter(power, voltage);
    }

    /**
     * Calculate wire size based on current and length
     */
    calculateWireSize(current, length = 10, maxVoltageDrop = 3) {
        if (!this.engineer) return null;
        
        return this.engineer.calculateWireSize(current, length, maxVoltageDrop);
    }

    /**
     * Validate circuit for electrical errors
     */
    validateCircuit(components, wires) {
        const issues = [];
        
        // Check for short circuits
        const shortCircuits = this.detectShortCircuits(components, wires);
        if (shortCircuits.length > 0) {
            issues.push({
                type: 'error',
                severity: 'critical',
                message: 'Short circuit detected!',
                details: shortCircuits
            });
        }
        
        // Check for missing ground
        const hasGround = components.some(c => c.type === 'GROUND');
        if (!hasGround) {
            issues.push({
                type: 'warning',
                severity: 'high',
                message: 'No ground connection found'
            });
        }
        
        // Check motor protection
        components.forEach(comp => {
            if (comp.type.includes('MOTOR')) {
                const hasProtection = this.checkMotorProtection(comp, components, wires);
                if (!hasProtection) {
                    issues.push({
                        type: 'warning',
                        severity: 'medium',
                        message: `Motor ${comp.id} has no overcurrent protection`,
                        componentId: comp.id
                    });
                }
            }
        });
        
        return issues;
    }

    /**
     * Detect short circuits (direct phase-to-phase or phase-to-neutral connections)
     */
    detectShortCircuits(components, wires) {
        const shortCircuits = [];
        
        // Build connection map
        const connections = new Map();
        wires.forEach(wire => {
            const fromKey = `${wire.from.componentId}_${wire.from.terminalIndex}`;
            const toKey = `${wire.to.componentId}_${wire.to.terminalIndex}`;
            
            if (!connections.has(fromKey)) connections.set(fromKey, []);
            if (!connections.has(toKey)) connections.set(toKey, []);
            
            connections.get(fromKey).push(toKey);
            connections.get(toKey).push(fromKey);
        });
        
        // Check for phase-to-phase connections without loads
        components.forEach(comp => {
            if (comp.type === 'THREE_PHASE_SOURCE' || comp.type === 'AC_SOURCE') {
                const terminals = comp.terminals || [];
                terminals.forEach((term1, i) => {
                    terminals.forEach((term2, j) => {
                        if (i >= j) return;
                        
                        const key1 = `${comp.id}_${i}`;
                        const key2 = `${comp.id}_${j}`;
                        
                        // Check if directly connected
                        const connected1 = connections.get(key1) || [];
                        const connected2 = connections.get(key2) || [];
                        
                        const directConnection = connected1.some(c => connected2.includes(c));
                        if (directConnection) {
                            shortCircuits.push({
                                component: comp.id,
                                terminal1: i,
                                terminal2: j,
                                type: 'phase-to-phase'
                            });
                        }
                    });
                });
            }
        });
        
        return shortCircuits;
    }

    /**
     * Check if motor has proper overcurrent protection
     */
    checkMotorProtection(motor, components, wires) {
        // Find CB/MCB connected to motor
        const motorWires = wires.filter(w => 
            w.from.componentId === motor.id || w.to.componentId === motor.id
        );
        
        for (const wire of motorWires) {
            const otherCompId = wire.from.componentId === motor.id ? 
                wire.to.componentId : wire.from.componentId;
            const otherComp = components.find(c => c.id === otherCompId);
            
            if (otherComp && (otherComp.type === 'MCB' || otherComp.type === 'MCCB')) {
                return true;
            }
        }
        
        return false;
    }

    /**
     * Run DC/AC analysis using advanced solver
     */
    async runAnalysis(components, wires, analysisType = 'dc') {
        if (!this.solver) {
            return { success: false, error: 'Solver not available' };
        }
        
        return this.solver.simulate(components, wires, analysisType);
    }
}
