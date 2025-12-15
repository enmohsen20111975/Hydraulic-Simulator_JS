/**
 * Basic Hydraulic Circuit Analysis Engine
 * Provides fundamental flow, pressure, and force calculations
 */

export class BasicAnalysis {
    static analyzeCircuit(state) {
        const analysis = {
            components: state.components.length,
            connections: state.connections.length,
            flows: {},
            pressures: {},
            forces: {},
            warnings: [],
            summary: ''
        };

        if (!state.components || state.components.length === 0) {
            analysis.warnings.push('⚠ No components in circuit');
            return analysis;
        }

        if (!state.connections || state.connections.length === 0) {
            analysis.warnings.push('⚠ No connections between components');
        }

        // Identify component types
        const pumps = state.components.filter(c => c.type === 'PUMP');
        const motors = state.components.filter(c => c.type === 'MOTOR' || c.type === 'MOTOR_LINEAR');
        const cylinders = state.components.filter(c => c.type === 'CYLINDER' || c.type === 'SINGLE_ACTING_CYLINDER');
        const reliefs = state.components.filter(c => c.type === 'PRESSURE_RELIEF');
        const accumulators = state.components.filter(c => c.type === 'ACCUMULATOR' || c.type === 'ACCUMULATOR_PISTON');
        const valves = state.components.filter(c => c.type === 'FLOW_CONTROL' || c.type === 'DIRECTIONAL_CONTROL');

        console.log('BasicAnalysis found components:', {
            pumps: pumps.length,
            motors: motors.length,
            cylinders: cylinders.length,
            reliefs: reliefs.length,
            accumulators: accumulators.length,
            valves: valves.length,
            total: state.components.length
        });

        if (pumps.length === 0) {
            analysis.warnings.push('⚠ No pump in circuit - no flow source');
        }

        // ========== FLOW CALCULATION ==========
        let totalFlow = 0;
        pumps.forEach(pump => {
            const dispProps = pump.propertiesValues || {};
            const dispDefault = pump.properties?.displacement?.default || 10;
            const displ = parseFloat(dispProps.displacement || dispDefault);
            const speedDefault = pump.properties?.speed?.default || 1450;
            const speed = parseFloat(dispProps.speed || speedDefault);
            
            // Flow in l/min = (cc/rev * rpm) / 1000
            const flow = (displ * speed) / 1000;
            totalFlow += flow;
            analysis.flows[pump.id] = flow.toFixed(2) + ' l/min';
        });

        // Distribute flow among motors and cylinders
        const actuators = [...motors, ...cylinders];
        if (actuators.length > 0 && totalFlow > 0) {
            const flowPerActuator = totalFlow / actuators.length;
            motors.forEach(m => {
                analysis.flows[m.id] = (flowPerActuator * 0.8).toFixed(2) + ' l/min';
            });
            cylinders.forEach(c => {
                analysis.flows[c.id] = (flowPerActuator * 0.7).toFixed(2) + ' l/min';
            });
        }

        // ========== PRESSURE CALCULATION ==========
        let systemPressure = 0;
        reliefs.forEach(relief => {
            const spProps = relief.propertiesValues || {};
            const spDefault = relief.properties?.setPoint?.default || 210;
            const sp = parseFloat(spProps.setPoint || spDefault);
            systemPressure = Math.max(systemPressure, sp);
        });
        
        if (systemPressure === 0) {
            systemPressure = 210; // Default hydraulic system pressure
        }
        analysis.pressures['System'] = systemPressure + ' bar';

        // Accumulator precharge
        accumulators.forEach(acc => {
            const preProps = acc.propertiesValues || {};
            const preDefault = acc.properties?.preCharge?.default || 100;
            const preCharge = parseFloat(preProps.preCharge || preDefault);
            analysis.pressures[acc.id] = preCharge + ' bar (precharge)';
        });

        // ========== CYLINDER FORCE CALCULATION ==========
        cylinders.forEach(cyl => {
            const boreProps = cyl.propertiesValues || {};
            const boreDefault = cyl.properties?.bore?.default || 32;
            const bore = parseFloat(boreProps.bore || boreDefault); // mm
            const rodDiamDefault = cyl.properties?.rodDiameter?.default || 20;
            const rodDiam = parseFloat(boreProps.rodDiameter || rodDiamDefault);

            // Force = pressure * area (in N)
            const capEndArea = Math.PI * Math.pow(bore / 2, 2); // mm²
            const capEndForce = (capEndArea * systemPressure) / 100; // Convert to N (bar·mm² to N)
            
            const rodArea = Math.PI * Math.pow(rodDiam / 2, 2);
            const rodEndForce = ((capEndArea - rodArea) * systemPressure) / 100;

            analysis.forces[cyl.id + '_extend'] = (capEndForce / 1000).toFixed(2) + ' kN (extend)';
            analysis.forces[cyl.id + '_retract'] = (rodEndForce / 1000).toFixed(2) + ' kN (retract)';
        });

        // ========== MOTOR TORQUE CALCULATION ==========
        motors.forEach(motor => {
            const dispProps = motor.propertiesValues || {};
            const dispDefault = motor.properties?.displacement?.default || 10;
            const displ = parseFloat(dispProps.displacement || dispDefault);
            
            // Torque (N·m) = (displacement * pressure) / (2π)
            // displacement in cc/rev, convert to m³/rev = displ / 1e6
            const torque = ((displ / 1e6) * systemPressure * 1e5) / (2 * Math.PI);
            analysis.forces[motor.id + '_torque'] = (torque / 1000).toFixed(2) + ' kN·m';
        });

        // ========== SUMMARY ==========
        const pumpInfo = pumps.length > 0 ? `${totalFlow.toFixed(1)} l/min` : 'None';
        const motorInfo = motors.length > 0 ? `${motors.length} motor(s)` : '';
        const cylInfo = cylinders.length > 0 ? `${cylinders.length} cylinder(s)` : '';
        const actuatorInfo = [motorInfo, cylInfo].filter(x => x).join(', ');

        analysis.summary = `System: ${systemPressure} bar | Flow: ${pumpInfo} | Actuators: ${actuatorInfo || 'None'}`;

        return analysis;
    }
}
