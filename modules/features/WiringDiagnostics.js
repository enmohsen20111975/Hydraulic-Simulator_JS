/**
 * Wiring Diagnostics Tool
 * Provides detailed analysis and recommendations for circuit wiring issues
 * Includes wire property validation, routing analysis, and electrical calculations
 */

export class WiringDiagnostics {
    constructor(state) {
        this.state = state;
        
        // Wire property standards (AWG - American Wire Gauge)
        this.wireStandards = {
            '18AWG': { diameter: 1.024, resistance: 0.0211, maxCurrent: 10, tempRating: 60 },
            '16AWG': { diameter: 1.291, resistance: 0.0133, maxCurrent: 13, tempRating: 60 },
            '14AWG': { diameter: 1.628, resistance: 0.00835, maxCurrent: 15, tempRating: 60 },
            '12AWG': { diameter: 2.053, resistance: 0.00526, maxCurrent: 20, tempRating: 60 },
            '10AWG': { diameter: 2.588, resistance: 0.00331, maxCurrent: 30, tempRating: 60 },
            '8AWG': { diameter: 3.264, resistance: 0.00208, maxCurrent: 40, tempRating: 75 },
            '6AWG': { diameter: 4.115, resistance: 0.00131, maxCurrent: 55, tempRating: 75 },
            '4AWG': { diameter: 5.189, resistance: 0.000825, maxCurrent: 70, tempRating: 75 },
            '2AWG': { diameter: 6.544, resistance: 0.000519, maxCurrent: 95, tempRating: 75 },
            '1/0AWG': { diameter: 8.252, resistance: 0.000327, maxCurrent: 125, tempRating: 75 }
        };
        
        // Maximum voltage drop percentages (NEC recommendations)
        this.voltageDropLimits = {
            branch: 3,      // 3% for branch circuits
            feeder: 2,      // 2% for feeders
            combined: 5     // 5% combined maximum
        };
        
        // Wire materials and their properties
        this.wireMaterials = {
            copper: { resistivity: 1.724e-8, tempCoeff: 0.00393, cost: 1.0 },
            aluminum: { resistivity: 2.826e-8, tempCoeff: 0.00403, cost: 0.6 },
            silver: { resistivity: 1.59e-8, tempCoeff: 0.0038, cost: 50.0 }
        };
    }

    /**
     * Run complete diagnostic check on circuit wiring
     */
    runDiagnostics() {
        const report = {
            timestamp: new Date().toISOString(),
            overall: 'unknown',
            components: {
                total: this.state.components.length,
                connected: 0,
                isolated: 0,
                partiallyConnected: 0
            },
            wiring: {
                totalWires: this.state.wires.length,
                totalLength: 0,
                avgLength: 0,
                voltageDropIssues: 0,
                currentCapacityIssues: 0,
                routingIssues: 0
            },
            issues: [],
            recommendations: [],
            wiringMap: this.generateWiringMap(),
            wireAnalysis: this.analyzeWireProperties(),
            routingAnalysis: this.analyzeWireRouting()
        };

        // Check each component type
        this.checkPowerSources(report);
        this.check3PhaseMotors(report);
        this.checkSinglePhaseMotors(report);
        this.checkLoads(report);
        this.checkProtectionDevices(report);
        this.checkGrounding(report);
        
        // Analyze wire properties and routing
        this.validateWireProperties(report);
        this.checkVoltageDrop(report);
        this.checkCurrentCapacity(report);
        this.checkWireRouting(report);
        this.checkSignalIntegrity(report);

        // Determine overall status
        const errorCount = report.issues.filter(i => i.severity === 'error').length;
        const warningCount = report.issues.filter(i => i.severity === 'warning').length;

        if (errorCount === 0 && warningCount === 0) {
            report.overall = 'good';
        } else if (errorCount === 0) {
            report.overall = 'fair';
        } else {
            report.overall = 'poor';
        }

        return report;
    }

    /**
     * Check power sources (AC, DC, 3-Phase)
     */
    checkPowerSources(report) {
        const sources = this.state.components.filter(c => 
            c.type === 'AC_SOURCE' || 
            c.type === 'DC_SOURCE' || 
            c.type === 'THREE_PHASE_SOURCE' ||
            c.type === 'BATTERY'
        );

        if (sources.length === 0) {
            report.issues.push({
                severity: 'error',
                component: 'Circuit',
                message: 'No power source found in circuit',
                recommendation: 'Add an AC Source, DC Source, or 3-Phase Source from the component library'
            });
            return;
        }

        sources.forEach(source => {
            const connections = this.getComponentConnections(source.id);
            
            if (connections.wires.length === 0) {
                report.issues.push({
                    severity: 'error',
                    component: source.label || source.type,
                    componentId: source.id,
                    message: 'Power source has no connections',
                    recommendation: 'Connect the power source terminals to circuit components'
                });
            }

            // Check for proper load connection
            if (!this.hasProperLoad(source.id)) {
                report.issues.push({
                    severity: 'warning',
                    component: source.label || source.type,
                    componentId: source.id,
                    message: 'Power source has no resistive load or motor connected',
                    recommendation: 'Connect a load (resistor, motor, or other consuming device) to complete the circuit'
                });
            }
        });
    }

    /**
     * Check 3-phase motors
     */
    check3PhaseMotors(report) {
        const motors = this.state.components.filter(c => c.type === 'MOTOR_3PHASE');

        motors.forEach(motor => {
            const connections = this.getComponentConnections(motor.id);
            const terminals = motor.terminals || [];

            if (connections.wires.length === 0) {
                report.issues.push({
                    severity: 'error',
                    component: '3-Phase Motor',
                    componentId: motor.id,
                    message: 'Motor is not connected to any power source',
                    recommendation: 'Connect all 3 motor terminals (U, V, W) to the 3-phase source terminals (R, S, T)'
                });
                report.components.isolated++;
            } else if (connections.wires.length < 3) {
                report.issues.push({
                    severity: 'error',
                    component: '3-Phase Motor',
                    componentId: motor.id,
                    message: `Motor needs 3 phase connections, only ${connections.wires.length} connected`,
                    recommendation: this.get3PhaseMotorWiringGuide()
                });
                report.components.partiallyConnected++;
            } else {
                report.components.connected++;
                
                // Check if connected to 3-phase source
                const connectedTo3Phase = this.isConnectedTo3PhaseSource(motor.id);
                if (!connectedTo3Phase) {
                    report.issues.push({
                        severity: 'warning',
                        component: '3-Phase Motor',
                        componentId: motor.id,
                        message: 'Motor may not be connected to a 3-phase source',
                        recommendation: 'Verify connection to THREE_PHASE_SOURCE component'
                    });
                }
            }
        });
    }

    /**
     * Check single-phase motors
     */
    checkSinglePhaseMotors(report) {
        const motors = this.state.components.filter(c => c.type === 'MOTOR_1PHASE');

        motors.forEach(motor => {
            const connections = this.getComponentConnections(motor.id);

            if (connections.wires.length === 0) {
                report.issues.push({
                    severity: 'error',
                    component: 'Single-Phase Motor',
                    componentId: motor.id,
                    message: 'Motor is not connected',
                    recommendation: 'Connect motor terminals to Line (L) and Neutral (N) from AC source'
                });
                report.components.isolated++;
            } else if (connections.wires.length < 2) {
                report.issues.push({
                    severity: 'error',
                    component: 'Single-Phase Motor',
                    componentId: motor.id,
                    message: 'Motor needs both Line and Neutral connections',
                    recommendation: 'Connect the second motor terminal to complete the circuit'
                });
                report.components.partiallyConnected++;
            } else {
                report.components.connected++;
            }
        });
    }

    /**
     * Check resistive loads and other components
     */
    checkLoads(report) {
        const loads = this.state.components.filter(c => 
            c.type === 'RESISTOR' || 
            c.type === 'CAPACITOR' || 
            c.type === 'INDUCTOR'
        );

        loads.forEach(load => {
            const connections = this.getComponentConnections(load.id);

            if (connections.wires.length === 0) {
                report.issues.push({
                    severity: 'info',
                    component: load.type,
                    componentId: load.id,
                    message: `${load.type} is not connected to circuit`,
                    recommendation: 'Connect component terminals to include in circuit analysis'
                });
                report.components.isolated++;
            } else if (connections.wires.length < 2) {
                report.issues.push({
                    severity: 'warning',
                    component: load.type,
                    componentId: load.id,
                    message: `${load.type} has only one terminal connected`,
                    recommendation: 'Components need both terminals connected to function in circuit'
                });
                report.components.partiallyConnected++;
            } else {
                report.components.connected++;
            }
        });
    }

    /**
     * Check protection devices (MCB, MCCB, RCD)
     */
    checkProtectionDevices(report) {
        const protectionDevices = this.state.components.filter(c => 
            c.type === 'MCB' || 
            c.type === 'MCCB' || 
            c.type === 'RCD' ||
            c.type === 'CONTACTOR'
        );

        if (protectionDevices.length === 0) {
            const hasMotors = this.state.components.some(c => 
                c.type === 'MOTOR_3PHASE' || c.type === 'MOTOR_1PHASE'
            );
            
            if (hasMotors) {
                report.recommendations.push({
                    priority: 'high',
                    message: 'Consider adding protection devices (MCB/Contactor) for motor safety',
                    details: 'Motors should typically be protected with circuit breakers and controlled via contactors'
                });
            }
        }
    }

    /**
     * Check grounding
     */
    checkGrounding(report) {
        const grounds = this.state.components.filter(c => c.type === 'GROUND');
        
        if (grounds.length === 0) {
            report.recommendations.push({
                priority: 'medium',
                message: 'No ground reference found in circuit',
                details: 'Add a GROUND component to establish voltage reference point for analysis'
            });
        }
    }

    /**
     * Get all wires connected to a component
     */
    getComponentConnections(componentId) {
        const wires = this.state.wires.filter(w => 
            w.from.componentId === componentId || 
            w.to.componentId === componentId
        );

        const connectedComponents = new Set();
        wires.forEach(w => {
            if (w.from.componentId !== componentId) {
                connectedComponents.add(w.from.componentId);
            }
            if (w.to.componentId !== componentId) {
                connectedComponents.add(w.to.componentId);
            }
        });

        return {
            wires,
            connectedTo: Array.from(connectedComponents)
        };
    }

    /**
     * Check if component has proper load
     */
    hasProperLoad(sourceId) {
        const connections = this.getComponentConnections(sourceId);
        
        return connections.connectedTo.some(compId => {
            const comp = this.state.getComponent(compId);
            return comp && (
                comp.type === 'RESISTOR' ||
                comp.type === 'MOTOR_1PHASE' ||
                comp.type === 'MOTOR_3PHASE' ||
                comp.type === 'CAPACITOR' ||
                comp.type === 'INDUCTOR'
            );
        });
    }

    /**
     * Check if motor is connected to 3-phase source
     */
    isConnectedTo3PhaseSource(motorId) {
        const connections = this.getComponentConnections(motorId);
        
        return connections.connectedTo.some(compId => {
            const comp = this.state.getComponent(compId);
            return comp && comp.type === 'THREE_PHASE_SOURCE';
        });
    }

    /**
     * Generate wiring map showing all connections
     */
    generateWiringMap() {
        const map = {};

        this.state.components.forEach(comp => {
            const connections = this.getComponentConnections(comp.id);
            map[comp.id] = {
                type: comp.type,
                label: comp.label || comp.type,
                connectedTo: connections.connectedTo.map(id => {
                    const c = this.state.getComponent(id);
                    return {
                        id,
                        type: c?.type,
                        label: c?.label || c?.type
                    };
                }),
                wireCount: connections.wires.length
            };
        });

        return map;
    }

    /**
     * Get wiring guide for 3-phase motor
     */
    get3PhaseMotorWiringGuide() {
        return `
STEP-BY-STEP: Connect 3-Phase Motor to 3-Phase Source

1. Locate the 3-Phase Source terminals:
   - R (Red) - Top terminal
   - S (Yellow) - Middle terminal  
   - T (Blue) - Bottom terminal

2. Locate the Motor terminals:
   - U - Top terminal
   - V - Middle terminal
   - W - Bottom terminal

3. Make the connections:
   - Connect Source R → Motor U
   - Connect Source S → Motor V
   - Connect Source T → Motor W

4. Verify all 3 phases are connected
5. Run "Analyze Circuit" to check operation
        `.trim();
    }

    /**
     * Format diagnostic report for display
     */
    formatReport(report) {
        let output = `
═══════════════════════════════════════
    CIRCUIT WIRING DIAGNOSTICS REPORT
═══════════════════════════════════════

Timestamp: ${report.timestamp}
Overall Status: ${report.overall.toUpperCase()}

COMPONENT SUMMARY:
- Total Components: ${report.components.total}
- Properly Connected: ${report.components.connected}
- Partially Connected: ${report.components.partiallyConnected}
- Isolated: ${report.components.isolated}

WIRING SUMMARY:
- Total Wires: ${report.wiring.totalWires}
- Total Length: ${report.wiring.totalLength.toFixed(2)} units
- Average Length: ${report.wiring.avgLength.toFixed(2)} units
- Voltage Drop Issues: ${report.wiring.voltageDropIssues}
- Current Capacity Issues: ${report.wiring.currentCapacityIssues}
- Routing Issues: ${report.wiring.routingIssues}

`;

        if (report.issues.length > 0) {
            output += `\nISSUES FOUND (${report.issues.length}):\n`;
            output += '─'.repeat(45) + '\n';
            
            report.issues.forEach((issue, idx) => {
                output += `\n${idx + 1}. [${issue.severity.toUpperCase()}] ${issue.component}\n`;
                output += `   Problem: ${issue.message}\n`;
                output += `   Fix: ${issue.recommendation}\n`;
            });
        }

        if (report.recommendations.length > 0) {
            output += `\n\nRECOMMENDATIONS (${report.recommendations.length}):\n`;
            output += '─'.repeat(45) + '\n';
            
            report.recommendations.forEach((rec, idx) => {
                output += `\n${idx + 1}. [${rec.priority.toUpperCase()}] ${rec.message}\n`;
                output += `   ${rec.details}\n`;
            });
        }

        output += '\n' + '═'.repeat(45) + '\n';
        
        return output;
    }

    /**
     * Analyze wire properties across the circuit
     */
    analyzeWireProperties() {
        const analysis = {
            totalLength: 0,
            byGauge: {},
            byMaterial: {},
            avgResistance: 0,
            totalResistance: 0
        };

        this.state.wires.forEach(wire => {
            const length = this.calculateWireLength(wire);
            analysis.totalLength += length;

            // Default to 14AWG copper if not specified
            const gauge = wire.gauge || '14AWG';
            const material = wire.material || 'copper';

            if (!analysis.byGauge[gauge]) {
                analysis.byGauge[gauge] = { count: 0, length: 0 };
            }
            analysis.byGauge[gauge].count++;
            analysis.byGauge[gauge].length += length;

            if (!analysis.byMaterial[material]) {
                analysis.byMaterial[material] = { count: 0, length: 0 };
            }
            analysis.byMaterial[material].count++;
            analysis.byMaterial[material].length += length;

            // Calculate resistance
            const wireSpec = this.wireStandards[gauge];
            if (wireSpec) {
                const resistance = wireSpec.resistance * length;
                analysis.totalResistance += resistance;
            }
        });

        if (this.state.wires.length > 0) {
            analysis.avgResistance = analysis.totalResistance / this.state.wires.length;
        }

        return analysis;
    }

    /**
     * Analyze wire routing patterns
     */
    analyzeWireRouting() {
        const analysis = {
            straightWires: 0,
            bentWires: 0,
            crossings: 0,
            parallelRuns: 0,
            avgBends: 0,
            longRuns: []
        };

        this.state.wires.forEach(wire => {
            // Count bends in wire path
            const bends = wire.path ? wire.path.length - 2 : 0;
            
            if (bends === 0) {
                analysis.straightWires++;
            } else {
                analysis.bentWires++;
            }

            // Check for long runs (potential voltage drop issues)
            const length = this.calculateWireLength(wire);
            if (length > 100) { // Threshold for "long run"
                analysis.longRuns.push({
                    wireId: wire.id,
                    length: length,
                    from: wire.from.componentId,
                    to: wire.to.componentId
                });
            }
        });

        // Detect wire crossings
        analysis.crossings = this.detectWireCrossings();

        // Detect parallel runs (for interference analysis)
        analysis.parallelRuns = this.detectParallelWires();

        if (this.state.wires.length > 0) {
            analysis.avgBends = analysis.bentWires / this.state.wires.length;
        }

        return analysis;
    }

    /**
     * Validate wire properties against electrical requirements
     */
    validateWireProperties(report) {
        this.state.wires.forEach(wire => {
            const gauge = wire.gauge || '14AWG';
            const material = wire.material || 'copper';
            const wireSpec = this.wireStandards[gauge];

            if (!wireSpec) {
                report.issues.push({
                    severity: 'warning',
                    component: `Wire ${wire.id}`,
                    componentId: wire.id,
                    message: `Unknown wire gauge: ${gauge}`,
                    recommendation: 'Use standard AWG wire sizes (18AWG to 1/0AWG) for accurate calculations'
                });
                report.wiring.currentCapacityIssues++;
            }

            // Check if wire material is appropriate
            if (!this.wireMaterials[material]) {
                report.issues.push({
                    severity: 'info',
                    component: `Wire ${wire.id}`,
                    componentId: wire.id,
                    message: `Non-standard wire material: ${material}`,
                    recommendation: 'Standard materials are copper, aluminum, or silver'
                });
            }
        });
    }

    /**
     * Check for voltage drop issues
     * Formula: V_drop = I × R = I × (ρ × L / A)
     */
    checkVoltageDrop(report) {
        this.state.wires.forEach(wire => {
            const current = this.estimateWireCurrent(wire);
            const length = this.calculateWireLength(wire);
            const gauge = wire.gauge || '14AWG';
            const wireSpec = this.wireStandards[gauge];

            if (!wireSpec || current === 0) return;

            // Calculate voltage drop: V = I × R × L
            const resistance = wireSpec.resistance; // Ohms per unit length
            const voltageDrop = current * resistance * length;

            // Get source voltage for percentage calculation
            const sourceVoltage = this.getSourceVoltage(wire);
            const dropPercent = (voltageDrop / sourceVoltage) * 100;

            // Check against NEC limits
            if (dropPercent > this.voltageDropLimits.branch) {
                report.issues.push({
                    severity: 'warning',
                    component: `Wire ${wire.id}`,
                    componentId: wire.id,
                    message: `Excessive voltage drop: ${dropPercent.toFixed(2)}% (limit: ${this.voltageDropLimits.branch}%)`,
                    recommendation: `Use larger wire gauge. Current: ${current.toFixed(2)}A, Length: ${length.toFixed(2)}, Drop: ${voltageDrop.toFixed(2)}V. Recommended: ${this.recommendWireGauge(current, length, sourceVoltage)}`
                });
                report.wiring.voltageDropIssues++;
            }
        });
    }

    /**
     * Check wire current capacity (ampacity)
     */
    checkCurrentCapacity(report) {
        this.state.wires.forEach(wire => {
            const current = this.estimateWireCurrent(wire);
            const gauge = wire.gauge || '14AWG';
            const wireSpec = this.wireStandards[gauge];

            if (!wireSpec) return;

            // Apply derating factors for bundling, temperature, etc.
            const deratingFactor = 0.8; // 80% for typical installation
            const maxCurrent = wireSpec.maxCurrent * deratingFactor;

            if (current > maxCurrent) {
                report.issues.push({
                    severity: 'error',
                    component: `Wire ${wire.id}`,
                    componentId: wire.id,
                    message: `Wire overcurrent: ${current.toFixed(2)}A exceeds rated capacity of ${maxCurrent.toFixed(2)}A (${gauge})`,
                    recommendation: `SAFETY HAZARD: Use minimum ${this.recommendWireGaugeForCurrent(current)} to safely carry ${current.toFixed(2)}A`
                });
                report.wiring.currentCapacityIssues++;
            } else if (current > maxCurrent * 0.8) {
                report.recommendations.push({
                    priority: 'medium',
                    message: `Wire ${wire.id} operating near capacity (${(current/maxCurrent*100).toFixed(0)}%)`,
                    details: `Consider upgrading from ${gauge} to next larger size for safety margin and heat dissipation`
                });
            }
        });
    }

    /**
     * Check wire routing for best practices
     */
    checkWireRouting(report) {
        const routing = report.routingAnalysis;

        // Check for excessive wire crossings
        if (routing.crossings > this.state.wires.length * 0.3) {
            report.recommendations.push({
                priority: 'low',
                message: `High number of wire crossings detected (${routing.crossings})`,
                details: 'Consider reorganizing component layout to reduce wire crossings and improve clarity'
            });
            report.wiring.routingIssues++;
        }

        // Check for excessively long wire runs
        routing.longRuns.forEach(run => {
            report.recommendations.push({
                priority: 'medium',
                message: `Long wire run detected: ${run.length.toFixed(2)} units`,
                details: `Wire between components may be too long. Consider repositioning components closer together to reduce wire length and voltage drop`
            });
            report.wiring.routingIssues++;
        });

        // Check for parallel high-current wires (interference)
        if (routing.parallelRuns > 5) {
            report.recommendations.push({
                priority: 'low',
                message: `Multiple parallel wire runs detected (${routing.parallelRuns})`,
                details: 'Parallel wires carrying AC current can cause electromagnetic interference. Consider spacing them apart or using shielded cables'
            });
        }
    }

    /**
     * Check for signal integrity issues
     */
    checkSignalIntegrity(report) {
        // Check for power and signal wire proximity
        const powerWires = this.state.wires.filter(w => this.isPowerWire(w));
        const signalWires = this.state.wires.filter(w => this.isSignalWire(w));

        powerWires.forEach(powerWire => {
            signalWires.forEach(signalWire => {
                if (this.wiresAreClose(powerWire, signalWire, 10)) {
                    report.recommendations.push({
                        priority: 'medium',
                        message: 'Power and signal wires in close proximity',
                        details: 'Separate power wires from signal wires by at least 10 units to minimize electromagnetic interference and noise'
                    });
                }
            });
        });
    }

    /**
     * Calculate wire length from endpoints
     */
    calculateWireLength(wire) {
        const from = this.getTerminalPosition(wire.from.componentId, wire.from.terminalIndex);
        const to = this.getTerminalPosition(wire.to.componentId, wire.to.terminalIndex);

        if (!from || !to) return 0;

        // If wire has path, calculate total path length
        if (wire.path && wire.path.length > 0) {
            let totalLength = 0;
            for (let i = 0; i < wire.path.length - 1; i++) {
                const p1 = wire.path[i];
                const p2 = wire.path[i + 1];
                totalLength += Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
            }
            return totalLength;
        }

        // Otherwise, straight-line distance
        return Math.sqrt(Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2));
    }

    /**
     * Estimate current flowing through a wire
     */
    estimateWireCurrent(wire) {
        // Get connected components
        const fromComp = this.state.getComponent(wire.from.componentId);
        const toComp = this.state.getComponent(wire.to.componentId);

        if (!fromComp || !toComp) return 0;

        // Check if either component has calculated current
        const fromCurrent = this.state.getCurrent(fromComp.id);
        const toCurrent = this.state.getCurrent(toComp.id);

        if (fromCurrent !== undefined && fromCurrent !== 0) return Math.abs(fromCurrent);
        if (toCurrent !== undefined && toCurrent !== 0) return Math.abs(toCurrent);

        // Estimate based on component types
        if (fromComp.type === 'MOTOR_3PHASE' || toComp.type === 'MOTOR_3PHASE') {
            const motor = fromComp.type === 'MOTOR_3PHASE' ? fromComp : toComp;
            const powerHP = parseFloat(motor.properties?.power?.default || '5');
            const voltage = parseFloat(motor.properties?.voltage?.default || '400');
            return (powerHP * 746) / (Math.sqrt(3) * voltage * 0.85 * 0.9);
        }

        if (fromComp.type === 'MOTOR_1PHASE' || toComp.type === 'MOTOR_1PHASE') {
            const motor = fromComp.type === 'MOTOR_1PHASE' ? fromComp : toComp;
            const powerHP = parseFloat(motor.properties?.power?.default || '0.5');
            const voltage = parseFloat(motor.properties?.voltage?.default || '230');
            return (powerHP * 746) / (voltage * 0.8 * 0.85);
        }

        // Default conservative estimate
        return 10; // 10A default
    }

    /**
     * Get source voltage for a wire
     */
    getSourceVoltage(wire) {
        const fromComp = this.state.getComponent(wire.from.componentId);
        const toComp = this.state.getComponent(wire.to.componentId);

        // Check for voltage sources
        if (fromComp?.type === 'THREE_PHASE_SOURCE' || fromComp?.type === 'AC_SOURCE') {
            return parseFloat(fromComp.properties?.voltage?.default || '230');
        }
        if (toComp?.type === 'THREE_PHASE_SOURCE' || toComp?.type === 'AC_SOURCE') {
            return parseFloat(toComp.properties?.voltage?.default || '230');
        }

        // Default voltage
        return 230;
    }

    /**
     * Recommend appropriate wire gauge based on current and length
     */
    recommendWireGauge(current, length, voltage) {
        const maxDropPercent = this.voltageDropLimits.branch;
        const maxDropVoltage = (maxDropPercent / 100) * voltage;
        const maxResistance = maxDropVoltage / current;
        const maxResistancePerUnit = maxResistance / length;

        // Find smallest gauge that meets requirements
        const gauges = Object.keys(this.wireStandards).reverse(); // Start from largest
        for (const gauge of gauges) {
            const spec = this.wireStandards[gauge];
            if (spec.resistance <= maxResistancePerUnit && spec.maxCurrent >= current) {
                return gauge;
            }
        }

        return '1/0AWG'; // Largest available
    }

    /**
     * Recommend wire gauge based on current alone
     */
    recommendWireGaugeForCurrent(current) {
        const gauges = Object.keys(this.wireStandards).reverse();
        for (const gauge of gauges) {
            const spec = this.wireStandards[gauge];
            if (spec.maxCurrent * 0.8 >= current) { // 80% derating
                return gauge;
            }
        }
        return '1/0AWG';
    }

    /**
     * Detect wire crossings
     */
    detectWireCrossings() {
        let crossings = 0;
        const wires = this.state.wires;

        for (let i = 0; i < wires.length; i++) {
            for (let j = i + 1; j < wires.length; j++) {
                if (this.wiresIntersect(wires[i], wires[j])) {
                    crossings++;
                }
            }
        }

        return crossings;
    }

    /**
     * Detect parallel wire runs
     */
    detectParallelWires() {
        let parallelCount = 0;
        const wires = this.state.wires;

        for (let i = 0; i < wires.length; i++) {
            for (let j = i + 1; j < wires.length; j++) {
                if (this.wiresAreParallel(wires[i], wires[j])) {
                    parallelCount++;
                }
            }
        }

        return parallelCount;
    }

    /**
     * Check if two wires intersect
     */
    wiresIntersect(wire1, wire2) {
        // Simplified intersection check
        // In practice, would check each segment of the wire paths
        return false; // Placeholder
    }

    /**
     * Check if two wires are parallel
     */
    wiresAreParallel(wire1, wire2) {
        // Simplified parallel check
        return false; // Placeholder
    }

    /**
     * Check if two wires are close to each other
     */
    wiresAreClose(wire1, wire2, threshold) {
        // Simplified proximity check
        return false; // Placeholder
    }

    /**
     * Check if wire carries power
     */
    isPowerWire(wire) {
        const from = this.state.getComponent(wire.from.componentId);
        const to = this.state.getComponent(wire.to.componentId);

        const powerTypes = ['AC_SOURCE', 'DC_SOURCE', 'THREE_PHASE_SOURCE', 'BATTERY', 
                           'MOTOR_1PHASE', 'MOTOR_3PHASE', 'VFD'];

        return powerTypes.includes(from?.type) || powerTypes.includes(to?.type);
    }

    /**
     * Check if wire carries signals
     */
    isSignalWire(wire) {
        const from = this.state.getComponent(wire.from.componentId);
        const to = this.state.getComponent(wire.to.componentId);

        const signalTypes = ['SENSOR', 'CONTROLLER', 'LOGIC_GATE', 'OPAMP'];

        return signalTypes.includes(from?.type) || signalTypes.includes(to?.type);
    }

    /**
     * Get terminal position in canvas coordinates
     */
    getTerminalPosition(componentId, terminalIndex) {
        const comp = this.state.getComponent(componentId);
        if (!comp || !comp.terminals) return null;

        const terminal = comp.terminals[terminalIndex];
        if (!terminal) return null;

        return {
            x: comp.x + terminal.x,
            y: comp.y + terminal.y
        };
    }
}
