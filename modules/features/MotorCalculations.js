/**
 * PROFESSIONAL MOTOR CALCULATIONS MODULE
 * Electrical Engineer-Grade Calculations
 * Based on IEEE, IEC 60034, and NEMA MG1 standards
 */

export class MotorCalculations {
    constructor() {
        this.constants = {
            // Standard synchronous speeds (rpm) at 50Hz
            SYNC_SPEEDS_50HZ: { 2: 3000, 4: 1500, 6: 1000, 8: 750, 10: 600, 12: 500 },
            // Standard synchronous speeds (rpm) at 60Hz
            SYNC_SPEEDS_60HZ: { 2: 3600, 4: 1800, 6: 1200, 8: 900, 10: 720, 12: 600 },
            // Typical slip values by power range
            TYPICAL_SLIP: {
                small: 0.05,    // < 10 kW
                medium: 0.03,   // 10-100 kW
                large: 0.02     // > 100 kW
            }
        };
    }

    /**
     * Calculate comprehensive motor parameters
     * @param {Object} motorProps - Motor properties from component
     * @returns {Object} Complete motor performance data
     */
    calculateMotorParameters(motorProps) {
        const power = this.parsePower(motorProps.power || '5kW');
        const voltage = parseFloat(motorProps.voltage) || 400;
        const frequency = parseFloat(motorProps.frequency) || 50;
        const poles = this.parsePolesNumber(motorProps.poles || '4P');
        const efficiency = this.parseEfficiency(motorProps.efficiency || '89.5%');
        const powerFactor = parseFloat(motorProps.powerFactor) || 0.85;
        const connection = motorProps.connection || 'Delta/Star';
        
        // Calculate synchronous speed
        const syncSpeed = (120 * frequency) / poles;
        
        // Estimate slip based on motor size
        const slip = this.estimateSlip(power);
        
        // Calculate rated speed
        const ratedSpeed = syncSpeed * (1 - slip);
        
        // Calculate torque (Newton-meters)
        const torque = (power * 1000 * 60) / (2 * Math.PI * ratedSpeed);
        
        // Calculate starting torque (typical 1.5-2.5 x rated)
        const startingTorque = torque * 2.0;
        
        // Calculate breakdown torque (typical 2-3 x rated)
        const breakdownTorque = torque * 2.5;
        
        // Calculate full load current
        const current = this.calculateCurrent(power, voltage, efficiency, powerFactor, connection);
        
        // Calculate starting current (typical 5-7 x rated)
        const startingCurrent = current * 6;
        
        // Calculate no-load current (typical 30-40% of rated)
        const noLoadCurrent = current * 0.35;
        
        // Calculate power input
        const inputPower = power / (efficiency / 100);
        
        // Calculate reactive power
        const apparentPower = inputPower / powerFactor;
        const reactivePower = Math.sqrt(apparentPower * apparentPower - inputPower * inputPower);
        
        // Calculate losses
        const totalLosses = inputPower - power;
        const copperLosses = totalLosses * 0.55;  // ~55% of total losses
        const ironLosses = totalLosses * 0.25;     // ~25% of total losses
        const mechanicalLosses = totalLosses * 0.15; // ~15% of total losses
        const strayLosses = totalLosses * 0.05;    // ~5% of total losses
        
        // Calculate thermal parameters
        const heatGeneration = totalLosses * 1000; // Watts
        const thermalTimeConstant = this.estimateThermalTimeConstant(power);
        
        // Calculate rotor parameters
        const rotorFrequency = slip * frequency;
        const rotorSpeed = ratedSpeed;
        
        return {
            // Basic Parameters
            ratedPower: power,
            ratedPowerKW: power,
            ratedPowerHP: power * 1.341,
            voltage: voltage,
            frequency: frequency,
            poles: poles,
            
            // Speed Parameters
            synchronousSpeed: Math.round(syncSpeed),
            ratedSpeed: Math.round(ratedSpeed),
            slip: (slip * 100).toFixed(2) + '%',
            slipRPM: Math.round(syncSpeed - ratedSpeed),
            
            // Torque Parameters (Nm)
            ratedTorque: torque.toFixed(2),
            startingTorque: startingTorque.toFixed(2),
            breakdownTorque: breakdownTorque.toFixed(2),
            pullUpTorque: (torque * 1.3).toFixed(2),
            
            // Current Parameters (A)
            ratedCurrent: current.toFixed(2),
            startingCurrent: startingCurrent.toFixed(2),
            noLoadCurrent: noLoadCurrent.toFixed(2),
            lockedRotorCurrent: startingCurrent.toFixed(2),
            
            // Power Parameters (kW)
            inputPower: inputPower.toFixed(3),
            outputPower: power.toFixed(3),
            apparentPower: apparentPower.toFixed(3),
            reactivePower: reactivePower.toFixed(3),
            
            // Efficiency & Power Factor
            efficiency: efficiency.toFixed(2) + '%',
            powerFactor: powerFactor.toFixed(3),
            cosφ: powerFactor.toFixed(3),
            tanφ: (reactivePower / inputPower).toFixed(3),
            
            // Losses (kW)
            totalLosses: totalLosses.toFixed(3),
            copperLosses: copperLosses.toFixed(3),
            ironLosses: ironLosses.toFixed(3),
            mechanicalLosses: mechanicalLosses.toFixed(3),
            strayLoadLosses: strayLosses.toFixed(3),
            
            // Thermal Parameters
            heatGeneration: heatGeneration.toFixed(0) + ' W',
            thermalTimeConstant: thermalTimeConstant + ' min',
            maxAmbientTemp: '40°C',
            temperatureRise: this.estimateTemperatureRise(motorProps.insulationClass),
            
            // Rotor Parameters
            rotorFrequency: rotorFrequency.toFixed(2) + ' Hz',
            rotorSpeed: Math.round(rotorSpeed) + ' rpm',
            
            // Starting Characteristics
            startingMethod: this.recommendStartingMethod(power),
            startingTime: this.estimateStartingTime(power, torque) + ' s',
            inertiaMoment: this.estimateInertia(power).toFixed(4) + ' kg·m²',
            
            // Connection Details
            connection: connection,
            starVoltage: connection.includes('Star') ? (voltage / Math.sqrt(3)).toFixed(0) + ' V' : 'N/A',
            deltaVoltage: connection.includes('Delta') ? voltage + ' V' : 'N/A',
            
            // Service Factor
            serviceFactor: this.getServiceFactor(motorProps.duty || 'S1'),
            overloadCapacity: '110% for 2 hrs, 115% for 1 hr',
            
            // Standards Compliance
            standard: motorProps.standard || 'IEC 60034',
            efficiencyClass: motorProps.efficiencyClass || 'IE3',
            
            // Additional Calculated Values
            currentDensity: this.estimateCurrentDensity(current, power).toFixed(2) + ' A/mm²',
            fluxDensity: this.estimateFluxDensity(voltage, frequency).toFixed(3) + ' T',
            slipFrequency: rotorFrequency.toFixed(2) + ' Hz'
        };
    }

    /**
     * Calculate motor current based on connection type
     */
    calculateCurrent(powerKW, voltage, efficiency, powerFactor, connection) {
        const inputPowerKW = powerKW / (efficiency / 100);
        
        if (connection.includes('Star') || connection === 'Delta/Star') {
            // Line current for star connection
            return (inputPowerKW * 1000) / (Math.sqrt(3) * voltage * powerFactor);
        } else if (connection === 'Delta') {
            // Line current for delta connection
            return (inputPowerKW * 1000) / (Math.sqrt(3) * voltage * powerFactor);
        }
        
        return (inputPowerKW * 1000) / (Math.sqrt(3) * voltage * powerFactor);
    }

    /**
     * Parse power rating from string (supports HP and kW)
     */
    parsePower(powerStr) {
        if (typeof powerStr === 'number') return powerStr;
        
        const match = powerStr.match(/([\d.]+)\s*(kW|HP|hp)/i);
        if (!match) return 5; // default 5kW
        
        const value = parseFloat(match[1]);
        const unit = match[2].toUpperCase();
        
        if (unit === 'HP') {
            return value * 0.746; // Convert HP to kW
        }
        return value;
    }

    /**
     * Parse number of poles from string
     */
    parsePolesNumber(polesStr) {
        const match = polesStr.match(/(\d+)P/i);
        return match ? parseInt(match[1]) : 4;
    }

    /**
     * Parse efficiency percentage
     */
    parseEfficiency(effStr) {
        if (typeof effStr === 'number') return effStr;
        const match = effStr.match(/([\d.]+)/);
        return match ? parseFloat(match[1]) : 89.5;
    }

    /**
     * Estimate slip based on motor size
     */
    estimateSlip(powerKW) {
        if (powerKW < 10) return this.constants.TYPICAL_SLIP.small;
        if (powerKW < 100) return this.constants.TYPICAL_SLIP.medium;
        return this.constants.TYPICAL_SLIP.large;
    }

    /**
     * Estimate thermal time constant
     */
    estimateThermalTimeConstant(powerKW) {
        // Larger motors have longer thermal time constants
        if (powerKW < 5) return 15;
        if (powerKW < 20) return 30;
        if (powerKW < 100) return 60;
        return 90;
    }

    /**
     * Estimate temperature rise based on insulation class
     */
    estimateTemperatureRise(insulationClass) {
        const rises = {
            'B': '80°C',
            'F': '105°C',
            'H': '125°C'
        };
        return rises[insulationClass?.charAt(0)] || '105°C';
    }

    /**
     * Recommend starting method based on power
     */
    recommendStartingMethod(powerKW) {
        if (powerKW < 5) return 'Direct-On-Line (DOL)';
        if (powerKW < 15) return 'Star-Delta or DOL with Soft Start';
        if (powerKW < 50) return 'Soft Starter or VFD';
        return 'VFD Recommended';
    }

    /**
     * Estimate starting time
     */
    estimateStartingTime(powerKW, torque) {
        // Typical starting times
        if (powerKW < 10) return 1.5;
        if (powerKW < 50) return 2.5;
        return 3.5;
    }

    /**
     * Estimate rotor inertia
     */
    estimateInertia(powerKW) {
        // Empirical formula: J ≈ 0.04 × P^0.9
        return 0.04 * Math.pow(powerKW, 0.9);
    }

    /**
     * Get service factor based on duty type
     */
    getServiceFactor(dutyType) {
        const factors = {
            'S1': '1.0 (Continuous)',
            'S2': '1.15 (Short-time)',
            'S3': '1.15 (Intermittent)',
            'S6': '1.0 (Continuous Periodic)'
        };
        return factors[dutyType.split(' ')[0]] || '1.0';
    }

    /**
     * Estimate current density in windings
     */
    estimateCurrentDensity(current, powerKW) {
        // Typical values: 4-6 A/mm² for standard motors
        return 5.0;
    }

    /**
     * Estimate magnetic flux density
     */
    estimateFluxDensity(voltage, frequency) {
        // B = V / (4.44 × f × N × A)
        // Typical air gap flux density: 0.7-0.9 T
        return 0.8;
    }

    /**
     * Calculate torque-speed curve points
     */
    getTorqueSpeedCurve(motorData) {
        const points = [];
        const syncSpeed = motorData.synchronousSpeed;
        const ratedTorque = parseFloat(motorData.ratedTorque);
        const startingTorque = parseFloat(motorData.startingTorque);
        const breakdownTorque = parseFloat(motorData.breakdownTorque);
        
        // Generate curve from 0 to synchronous speed
        for (let speed = 0; speed <= syncSpeed; speed += syncSpeed / 20) {
            let torque;
            if (speed === 0) {
                torque = startingTorque;
            } else if (speed < syncSpeed * 0.2) {
                // Starting region
                torque = startingTorque + (breakdownTorque - startingTorque) * (speed / (syncSpeed * 0.2));
            } else if (speed < syncSpeed * 0.8) {
                // Breakdown torque region
                torque = breakdownTorque - (breakdownTorque - ratedTorque) * ((speed - syncSpeed * 0.2) / (syncSpeed * 0.6));
            } else {
                // Rated operation region
                torque = ratedTorque * (syncSpeed - speed) / (syncSpeed * 0.2);
            }
            
            points.push({ speed: Math.round(speed), torque: torque.toFixed(2) });
        }
        
        return points;
    }

    /**
     * Calculate current-speed curve
     */
    getCurrentSpeedCurve(motorData) {
        const points = [];
        const syncSpeed = motorData.synchronousSpeed;
        const ratedCurrent = parseFloat(motorData.ratedCurrent);
        const startingCurrent = parseFloat(motorData.startingCurrent);
        
        for (let speed = 0; speed <= syncSpeed; speed += syncSpeed / 20) {
            let current;
            if (speed === 0) {
                current = startingCurrent;
            } else {
                // Exponential decay from starting to rated current
                current = ratedCurrent + (startingCurrent - ratedCurrent) * Math.exp(-speed / (syncSpeed * 0.3));
            }
            
            points.push({ speed: Math.round(speed), current: current.toFixed(2) });
        }
        
        return points;
    }
}
