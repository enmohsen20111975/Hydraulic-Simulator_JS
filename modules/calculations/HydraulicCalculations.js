/**
 * Hydraulic Calculations Module
 * Performs hydraulic system calculations (pressure, flow, power)
 */

export class HydraulicCalculations {
    /**
     * Calculate flow rate through an orifice (Bernoulli equation)
     * Q = Cd * A * sqrt(2 * DP / ρ)
     */
    static calculateOrificeFlow(areaMm2, pressureDropBar, fluidDensity = 900) {
        const areaM2 = areaMm2 / 1e6;
        const dpPa = pressureDropBar * 1e5;
        const cd = 0.62; // Discharge coefficient
        const flow = cd * areaM2 * Math.sqrt(2 * dpPa / fluidDensity);
        return flow * 60000; // Convert to l/min
    }

    /**
     * Calculate pressure drop through a pipe
     * DP = (λ/D) * (L/D) * (ρ * v²) / 2
     * Using Darcy-Weisbach equation
     */
    static calculatePressureDrop(flowLmin, pipeDiameterMm, pipeLength, fluidDensity = 900) {
        const flowM3s = flowLmin / 60000;
        const areaM2 = Math.PI * Math.pow(pipeDiameterMm / 2000, 2);
        const velocityMs = flowM3s / areaM2;
        
        // Reynolds number
        const viscosity = 0.04; // Pa·s for ISO 46 fluid
        const re = (fluidDensity * velocityMs * (pipeDiameterMm / 1000)) / viscosity;
        
        // Friction factor (Haaland equation for turbulent flow)
        let f;
        if (re < 2300) {
            f = 64 / re; // Laminar
        } else {
            const relRoughness = 0.000045 / (pipeDiameterMm / 1000);
            f = Math.pow(-2 * Math.log10(relRoughness / 3.7 + 5.74 / Math.pow(re, 0.9)), -2);
        }
        
        const dpPa = f * (pipeLength / (pipeDiameterMm / 1000)) * (fluidDensity * velocityMs * velocityMs) / 2;
        return dpPa / 1e5; // Convert to bar
    }

    /**
     * Calculate cylinder force
     * F = P * A - P * A_rod (for cap-end pressure)
     */
    static calculateCylinderForce(boreMm, rodMm, pressureBar) {
        const boreArea = Math.PI * Math.pow(boreMm / 2, 2);
        const rodArea = Math.PI * Math.pow(rodMm / 2, 2);
        const effArea = boreArea - rodArea;
        const forceMm2 = pressureBar * 1e5 * (effArea / 1e6);
        return forceMm2; // Return in Newtons
    }

    /**
     * Calculate pump output
     * Q = (Displacement * Speed) / 1000
     */
    static calculatePumpFlow(displacementCcRev, speedRpm, volumetricEff = 0.95) {
        return (displacementCcRev * speedRpm * volumetricEff) / 1000;
    }

    /**
     * Calculate pump power
     * P = (P * Q) / 600
     */
    static calculatePumpPower(pressureBar, flowLmin, mechanicalEff = 0.92) {
        const powerKw = (pressureBar * flowLmin) / 600;
        return powerKw / mechanicalEff;
    }

    /**
     * Calculate motor speed
     * N = (Q * 1000) / (Displacement * Efficiency)
     */
    static calculateMotorSpeed(flowLmin, displacementCcRev, volumetricEff = 0.94) {
        return (flowLmin * 1000) / (displacementCcRev * volumetricEff);
    }

    /**
     * Calculate motor torque
     * T = (Displacement * Pressure) / (2 * PI)
     */
    static calculateMotorTorque(displacementCcRev, pressureBar, mechanicalEff = 0.91) {
        return (displacementCcRev * pressureBar * 1e5) / (2 * Math.PI * 1e6) * mechanicalEff;
    }

    /**
     * Calculate accumulator usable volume
     * V_usable = V * ((P_max/P_min) - 1) / (P_max/P_min)^(1/gamma)
     */
    static calculateAccumulatorVolume(totalVolume, pMin, pMax, preCharge, gamma = 1.4) {
        const pMinAbs = pMin + 1; // Add atmospheric pressure
        const pMaxAbs = pMax + 1;
        const preChargeAbs = preCharge + 1;
        
        const term1 = Math.pow(pMaxAbs / preChargeAbs, 1 / gamma);
        const term2 = Math.pow(pMinAbs / preChargeAbs, 1 / gamma);
        
        return totalVolume * (term1 - term2);
    }

    /**
     * Calculate accumulator charge time
     * Based on isothermal compression
     */
    static calculateChargeTime(accumulatorVolume, pumpFlow, pInitial, pFinal) {
        if (pFinal <= pInitial) return 0;
        const flowM3s = pumpFlow / 60000;
        const volumeM3 = accumulatorVolume / 1000;
        return (volumeM3 / flowM3s) * Math.log(pFinal / pInitial);
    }

    /**
     * Calculate relief valve hysteresis (cracking vs closing)
     */
    static calculateRelief(setPointBar, loadPressure, hysteresisBar = 5) {
        return {
            crackingPressure: setPointBar,
            closingPressure: setPointBar - hysteresisBar,
            isOpen: loadPressure >= setPointBar,
            overflow: Math.max(0, loadPressure - setPointBar)
        };
    }

    /**
     * Calculate heat generation
     * Heat = (DP * Q) / 600 (in kW)
     */
    static calculateHeatGeneration(pressureDropBar, flowLmin) {
        return (pressureDropBar * flowLmin) / 600;
    }

    /**
     * Calculate filter pressure drop
     * Increases with clogging: DP_clogged = DP_clean * (1 + clogging_factor)
     */
    static calculateFilterPressureDrop(flowLmin, baseDropBar, cloggingFactor = 0) {
        return baseDropBar * (1 + cloggingFactor);
    }

    /**
     * Calculate system efficiency
     */
    static calculateSystemEfficiency(inputPower, outputPower) {
        return (outputPower / inputPower) * 100;
    }

    /**
     * Analyze circuit topology and calculate system metrics
     */
    static analyzeHydraulicCircuit(components, connections) {
        const analysis = {
            totalPumpFlow: 0,
            totalSystemPressure: 0,
            totalPowerInput: 0,
            totalHeatGeneration: 0,
            warnings: [],
            errors: []
        };

        // Find pump components
        const pumps = components.filter(c => c.type === 'PUMP');
        const motors = components.filter(c => c.type === 'MOTOR');
        const cylinders = components.filter(c => c.type === 'CYLINDER' || c.type === 'SINGLE_ACTING_CYLINDER');
        const reliefs = components.filter(c => c.type === 'PRESSURE_RELIEF');

        if (pumps.length === 0) {
            analysis.errors.push('No pump in circuit');
        }

        if (reliefs.length === 0) {
            analysis.warnings.push('No pressure relief valve - circuit may be unsafe');
        }

        // Calculate total pump flow
        pumps.forEach(pump => {
            const props = pump.properties || {};
            const speed = parseFloat(props.speed?.default || 1450);
            const displacement = parseFloat(props.displacement?.default || 10);
            const flow = this.calculatePumpFlow(displacement, speed);
            analysis.totalPumpFlow += flow;
        });

        // Find max pressure setting
        if (reliefs.length > 0) {
            const relief = reliefs[0];
            const props = relief.properties || {};
            analysis.totalSystemPressure = parseFloat(props.setPoint?.default || 210);
        }

        // Calculate power
        if (pumps.length > 0 && analysis.totalSystemPressure > 0) {
            const pump = pumps[0];
            const props = pump.properties || {};
            const mechEff = parseFloat(props.mechanicalEff?.default || 92) / 100;
            analysis.totalPowerInput = this.calculatePumpPower(analysis.totalSystemPressure, analysis.totalPumpFlow, mechEff);
        }

        // Check for load balancing
        if (motors.length + cylinders.length > 1 && analysis.totalPumpFlow > 0) {
            analysis.warnings.push('Multiple actuators - ensure proper flow control');
        }

        return analysis;
    }
}

export default HydraulicCalculations;
