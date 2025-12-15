/**
 * INTEGRATION EXAMPLES - DEPRECATED (Electrical)
 * This file contained electrical component examples and is no longer used
 * 
 * Hydraulic simulator is now hydraulic-only
 */

// Removed electrical imports - not needed for hydraulic simulator
// import ElectricalEngineeringCalculations from '../modules/features/ElectricalEngineeringCalculations.js';
// import ElectricalComponentsExtended from '../modules/features/ElectricalComponentsExtended.js';
// import ElectricalComponentsFinal from '../modules/features/ElectricalComponentsFinal.js';

// Initialize all calculators
const calc = new ElectricalEngineeringCalculations();
const calcExt = new ElectricalComponentsExtended();
const calcFinal = new ElectricalComponentsFinal();

/**
 * ========================================================================
 * EXAMPLE 1: Complete Industrial Motor Drive System
 * ========================================================================
 * Components: 3-Phase Supply → MCB → Contactor → Cable → 3-Phase Motor
 */
export function example1_MotorDrive() {
    console.log('\n=== EXAMPLE 1: Industrial Motor Drive ===\n');
    
    // Step 1: 3-Phase Power Supply
    const supply = calc.calculate3PhaseSourceProperties({
        voltage: 400,
        frequency: 50,
        power: '100kVA',
        connection: 'Star',
        powerFactor: 0.85,
        impedance: 0.05
    });
    console.log('Supply:', supply.lineVoltage, supply.shortCircuitCurrent);
    
    // Step 2: Motor (already have MotorCalculations.js)
    const motor = {
        power: 15,      // kW
        voltage: 400,
        poles: 4
    };
    const motorCurrent = (motor.power * 1000) / (Math.sqrt(3) * 400 * 0.85);
    console.log('Motor Current:', motorCurrent.toFixed(2), 'A');
    
    // Step 3: Contactor sizing
    const contactor = calcExt.calculateContactorProperties({
        current: motorCurrent,
        coilVoltage: 230,
        poles: 3,
        category: 'AC-3',
        voltage: 400
    });
    console.log('Contactor:', contactor.ratedOperationalCurrent);
    console.log('Motor Power Rating:', contactor.motorPower);
    
    // Step 4: Protection - MCCB
    const mccb = calc.calculateCircuitBreakerProperties({
        rating: Math.ceil(motorCurrent * 1.25),
        poles: 3,
        breakingCapacity: '25kA',
        tripCurve: 'D',
        voltage: 400
    });
    console.log('MCCB:', mccb.nominalCurrent, mccb.instantaneousTripRange);
    
    // Step 5: Cable sizing
    const cable = calcExt.calculateCableProperties({
        current: motorCurrent,
        length: 50,
        voltage: 400,
        phases: 3,
        material: 'Copper',
        insulation: 'XLPE',
        installation: 'Conduit',
        ambientTemp: 40,
        grouping: 1
    });
    console.log('Cable:', cable.recommendedSize);
    console.log('Voltage Drop:', cable.voltageDropPercent);
    console.log('Cable Compliance:', cable.voltageDropCompliance);
    
    console.log('\n✅ Complete motor drive system calculated!\n');
}

/**
 * ========================================================================
 * EXAMPLE 2: Solar Battery Backup System with DC Loads
 * ========================================================================
 * Components: Battery → DC-DC Converter → DC Load (LED, Motor, etc.)
 */
export function example2_SolarBackup() {
    console.log('\n=== EXAMPLE 2: Solar Battery Backup ===\n');
    
    // Step 1: Battery Bank
    const battery = calc.calculateBatteryProperties({
        voltage: 48,
        capacity: 200,      // Ah
        chemistry: 'LiFePO4',
        cRate: 0.5
    });
    console.log('Battery:', battery.nominalVoltage);
    console.log('Energy Capacity:', battery.energyCapacity);
    console.log('Usable Energy:', battery.usableEnergy);
    console.log('Max Continuous Current:', battery.maxContinuousCurrent);
    console.log('Cycle Life:', battery.cycleLife);
    
    // Step 2: DC-DC Converter (Buck converter 48V → 24V)
    const converter = calc.calculateDCSourceProperties({
        voltage: 24,
        current: 20,
        regulation: 0.5,
        ripple: 50,
        efficiency: 94
    });
    console.log('\nDC-DC Converter:', converter.nominalVoltage);
    console.log('Max Power:', converter.maxPower);
    console.log('Efficiency:', converter.efficiency);
    console.log('Ripple:', converter.rippleVoltage);
    
    // Step 3: Calculate backup time
    const loadPower = 24 * 20;  // 480W
    const batteryEnergy = parseFloat(battery.usableEnergy.split(' ')[0]);
    const backupTime = batteryEnergy / loadPower;
    console.log('\nLoad Power:', loadPower, 'W');
    console.log('Backup Time:', backupTime.toFixed(1), 'hours');
    
    // Step 4: Cable from battery to converter
    const dcCable = calcExt.calculateCableProperties({
        current: 20,
        length: 5,
        voltage: 48,
        phases: 1,
        material: 'Copper',
        insulation: 'PVC',
        installation: 'Air',
        ambientTemp: 25,
        grouping: 1
    });
    console.log('\nDC Cable:', dcCable.recommendedSize);
    console.log('Voltage Drop:', dcCable.voltageDropPercent);
    
    console.log('\n✅ Solar backup system calculated!\n');
}

/**
 * ========================================================================
 * EXAMPLE 3: LED Lighting Circuit Design
 * ========================================================================
 * Components: AC Supply → MCB → Cable → LED Fixtures
 */
export function example3_LEDLighting() {
    console.log('\n=== EXAMPLE 3: LED Lighting Circuit ===\n');
    
    const numLEDs = 20;
    
    // Step 1: Single LED fixture properties
    const led = calcFinal.calculateLEDProperties({
        power: 18,
        voltage: 230,
        efficacy: 130,
        colorTemp: 4000,
        cri: 90,
        life: 50000
    });
    console.log('Single LED:', led.ratedPower);
    console.log('Luminous Flux:', led.luminousFlux);
    console.log('Efficacy:', led.luminousEfficacy);
    console.log('Lifetime:', led.ratedLifetime);
    console.log('Equivalent Incandescent:', led.equivalentIncandescent);
    
    // Step 2: Total circuit load
    const totalPower = 18 * numLEDs;
    const totalCurrent = parseFloat(led.current) * numLEDs;
    const totalLumens = parseFloat(led.luminousFlux) * numLEDs;
    console.log('\nCircuit Total (' + numLEDs + ' LEDs):');
    console.log('Total Power:', totalPower, 'W');
    console.log('Total Current:', totalCurrent.toFixed(2), 'A');
    console.log('Total Luminous Flux:', totalLumens.toFixed(0), 'lm');
    
    // Step 3: Protection - MCB
    const mcb = calc.calculateCircuitBreakerProperties({
        rating: 6,  // Minimum for lighting
        poles: 1,
        breakingCapacity: '6kA',
        tripCurve: 'B',
        voltage: 230
    });
    console.log('\nMCB:', mcb.nominalCurrent);
    console.log('Trip Curve:', mcb.tripCurve);
    console.log('Application:', mcb.application);
    
    // Step 4: Cable sizing
    const cable = calcExt.calculateCableProperties({
        current: totalCurrent,
        length: 40,
        voltage: 230,
        phases: 1,
        material: 'Copper',
        insulation: 'PVC',
        installation: 'Conduit',
        ambientTemp: 25,
        grouping: 2
    });
    console.log('\nCable:', cable.recommendedSize);
    console.log('Voltage Drop:', cable.voltageDropPercent);
    console.log('Ampacity:', cable.ampacity);
    
    // Step 5: Energy savings
    const incandescentEquivalent = parseFloat(led.equivalentIncandescent) * numLEDs;
    const energySavings = (incandescentEquivalent - totalPower) * 2000 / 1000;
    console.log('\nEnergy Savings:');
    console.log('vs Incandescent (' + incandescentEquivalent + 'W):', energySavings.toFixed(0), 'kWh/year');
    console.log('CO2 Reduction:', (energySavings * 0.5).toFixed(0), 'kg/year');
    
    console.log('\n✅ LED lighting circuit calculated!\n');
}

/**
 * ========================================================================
 * EXAMPLE 4: Power Electronics - MOSFET Switch Design
 * ========================================================================
 * Components: DC Source → MOSFET → Load
 */
export function example4_PowerElectronics() {
    console.log('\n=== EXAMPLE 4: MOSFET Switch Circuit ===\n');
    
    // Step 1: DC Power Supply
    const psu = calc.calculateDCSourceProperties({
        voltage: 48,
        current: 30,
        regulation: 0.3,
        ripple: 100,
        efficiency: 90
    });
    console.log('PSU:', psu.nominalVoltage);
    console.log('Max Power:', psu.maxPower);
    console.log('Output Voltage Range:', psu.outputVoltageRange);
    
    // Step 2: MOSFET selection
    const mosfet = calcExt.calculateMOSFETProperties({
        type: 'N-Channel',
        id: 40,
        vds: 100,
        rdson: 0.015,
        qg: 85,
        vgs_drive: 12,
        frequency: 50000
    });
    console.log('\nMOSFET:', mosfet.mosfetType);
    console.log('Rds(on):', mosfet.rdsonAt25C);
    console.log('Conduction Loss:', mosfet.conductionLoss);
    console.log('Switching Loss:', mosfet.switchingLoss);
    console.log('Total Power:', mosfet.totalPowerDissipation);
    console.log('Heatsink Required:', mosfet.heatsinkRequired);
    
    // Step 3: Gate driver calculation
    console.log('\nGate Driver:');
    console.log('Gate Charge:', mosfet.totalGateCharge);
    console.log('Peak Gate Current:', mosfet.peakGateCurrent);
    console.log('Gate Drive Power:', mosfet.gateDrivePower);
    
    // Step 4: Thermal analysis
    const powerDiss = parseFloat(mosfet.totalPowerDissipation);
    const thermalR = parseFloat(mosfet.thermalResistance);
    const tempRise = powerDiss * thermalR;
    console.log('\nThermal:');
    console.log('Power Dissipation:', powerDiss, 'W');
    console.log('Thermal Resistance:', thermalR, '°C/W');
    console.log('Temperature Rise:', tempRise.toFixed(1), '°C');
    
    console.log('\n✅ MOSFET circuit calculated!\n');
}

/**
 * ========================================================================
 * EXAMPLE 5: Transformer & Rectifier Power Supply
 * ========================================================================
 * Components: AC → Transformer → Rectifier → Filter Capacitor → DC Output
 */
export function example5_PowerSupply() {
    console.log('\n=== EXAMPLE 5: Transformer Power Supply ===\n');
    
    // Step 1: Input AC source
    const acInput = calc.calculateACSourceProperties({
        voltage: 230,
        frequency: 50,
        power: '0.5kVA',
        powerFactor: 0.7,
        impedance: 0.1
    });
    console.log('AC Input:', acInput.ratedVoltage, acInput.frequency);
    
    // Step 2: Step-down transformer
    const transformer = calc.calculateTransformerProperties({
        power: '0.5kVA',
        primaryVoltage: 230,
        secondaryVoltage: 24,
        frequency: 50,
        efficiency: 95
    });
    console.log('\nTransformer:');
    console.log('Turns Ratio:', transformer.turnsRatio);
    console.log('Secondary Voltage:', transformer.secondaryVoltage);
    console.log('Secondary Current:', transformer.secondaryCurrent);
    console.log('Efficiency:', transformer.efficiency);
    console.log('Voltage Regulation:', transformer.voltageRegulation);
    
    // Step 3: Rectifier diodes (4 for bridge)
    const diode = calcExt.calculateDiodeProperties({
        type: 'Rectifier',
        current: 5,
        voltage: 100,
        vf: 0.9
    });
    console.log('\nRectifier Diodes:');
    console.log('Type:', diode.diodeType);
    console.log('Forward Voltage:', diode.forwardVoltage);
    console.log('Max Current:', diode.maxAverageCurrent);
    console.log('Surge Current:', diode.nonRepetitiveSurge);
    
    // Step 4: Filter capacitor
    const capacitor = calc.calculateCapacitorProperties({
        capacitance: '4700uF',
        voltage: 50,
        type: 'Electrolytic',
        frequency: 100  // Rectified frequency
    });
    console.log('\nFilter Capacitor:');
    console.log('Capacitance:', capacitor.capacitance);
    console.log('ESR:', capacitor.esr);
    console.log('Ripple Current:', capacitor.maxRippleCurrent);
    console.log('Rated Life:', capacitor.ratedLife);
    
    // Step 5: Calculate output voltage
    const vSecondary = 24;
    const vDrop = 0.9 * 2;  // 2 diodes in series
    const vDcNoLoad = vSecondary * Math.sqrt(2) - vDrop;
    const vDcLoad = vDcNoLoad * 0.95;  // 5% regulation
    console.log('\nDC Output:');
    console.log('No-Load DC:', vDcNoLoad.toFixed(1), 'V');
    console.log('Full-Load DC:', vDcLoad.toFixed(1), 'V');
    console.log('Ripple:', capacitor.rippleVoltage);
    
    console.log('\n✅ Power supply calculated!\n');
}

/**
 * ========================================================================
 * EXAMPLE 6: Passive Filter Design (LC Filter)
 * ========================================================================
 */
export function example6_PassiveFilter() {
    console.log('\n=== EXAMPLE 6: LC Filter Design ===\n');
    
    const frequency = 50;
    const cutoffFreq = 500;  // Hz
    
    // Step 1: Inductor
    const inductor = calc.calculateInductorProperties({
        inductance: '10mH',
        current: 5,
        dcr: 0.5,
        frequency: frequency,
        core: 'Ferrite'
    });
    console.log('Inductor:');
    console.log('Inductance:', inductor.inductance);
    console.log('Reactance at', frequency + 'Hz:', inductor.reactance);
    console.log('Quality Factor:', inductor.qualityFactor);
    console.log('Saturation Current:', inductor.saturationCurrent);
    
    // Step 2: Capacitor
    const capacitor = calc.calculateCapacitorProperties({
        capacitance: '100uF',
        voltage: 400,
        type: 'Film',
        frequency: frequency
    });
    console.log('\nCapacitor:');
    console.log('Capacitance:', capacitor.capacitance);
    console.log('Reactance at', frequency + 'Hz:', capacitor.reactance);
    console.log('ESR:', capacitor.esr);
    console.log('Max Ripple Current:', capacitor.maxRippleCurrent);
    
    // Step 3: Calculate filter characteristics
    const L = 0.01;  // 10mH in H
    const C = 100e-6;  // 100uF in F
    const fc = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const impedance50Hz = Math.abs(2 * Math.PI * frequency * L - 1 / (2 * Math.PI * frequency * C));
    
    console.log('\nFilter Characteristics:');
    console.log('Cutoff Frequency:', fc.toFixed(1), 'Hz');
    console.log('Impedance at 50Hz:', impedance50Hz.toFixed(2), 'Ω');
    console.log('Attenuation at 50Hz:', (20 * Math.log10(fc / frequency)).toFixed(1), 'dB');
    
    console.log('\n✅ LC filter calculated!\n');
}

/**
 * ========================================================================
 * EXAMPLE 7: Complete Facility Power Distribution
 * ========================================================================
 */
export function example7_PowerDistribution() {
    console.log('\n=== EXAMPLE 7: Facility Power Distribution ===\n');
    
    // Main incoming supply
    const mainSupply = calc.calculate3PhaseSourceProperties({
        voltage: 400,
        frequency: 50,
        power: '500kVA',
        connection: 'Star',
        powerFactor: 0.9,
        impedance: 0.02
    });
    console.log('Main Supply:');
    console.log('Short Circuit Power:', mainSupply.shortCircuitPower);
    console.log('Short Circuit Current:', mainSupply.shortCircuitCurrent);
    
    // Main MCCB
    const mainMCCB = calc.calculateCircuitBreakerProperties({
        rating: 630,
        poles: 4,
        breakingCapacity: '50kA',
        tripCurve: 'C',
        voltage: 400
    });
    console.log('\nMain MCCB:', mainMCCB.nominalCurrent);
    console.log('Breaking Capacity:', mainMCCB.breakingCapacity);
    
    // Feeder cables to sub-distribution boards
    const feeder1 = calcExt.calculateCableProperties({
        current: 100,
        length: 80,
        voltage: 400,
        phases: 3,
        material: 'Copper',
        insulation: 'XLPE',
        installation: 'Buried',
        ambientTemp: 25,
        grouping: 4
    });
    console.log('\nFeeder 1 (Motor loads):');
    console.log('Cable Size:', feeder1.recommendedSize);
    console.log('Voltage Drop:', feeder1.voltageDropPercent);
    console.log('Ampacity:', feeder1.ampacity);
    
    const feeder2 = calcExt.calculateCableProperties({
        current: 63,
        length: 60,
        voltage: 400,
        phases: 3,
        material: 'Copper',
        insulation: 'XLPE',
        installation: 'Buried',
        ambientTemp: 25,
        grouping: 4
    });
    console.log('\nFeeder 2 (Lighting & sockets):');
    console.log('Cable Size:', feeder2.recommendedSize);
    console.log('Voltage Drop:', feeder2.voltageDropPercent);
    
    console.log('\n✅ Power distribution calculated!\n');
}

/**
 * ========================================================================
 * RUN ALL EXAMPLES
 * ========================================================================
 */
export function runAllExamples() {
    example1_MotorDrive();
    example2_SolarBackup();
    example3_LEDLighting();
    example4_PowerElectronics();
    example5_PowerSupply();
    example6_PassiveFilter();
    example7_PowerDistribution();
    
    console.log('\n🎉 ALL EXAMPLES COMPLETED! 🎉\n');
    console.log('You now have professional electrical engineering calculations');
    console.log('for ALL components in your simulator!\n');
}

// Run examples if this file is executed directly
if (typeof window !== 'undefined') {
    // Browser environment
    window.ElectricalExamples = {
        runAllExamples,
        example1_MotorDrive,
        example2_SolarBackup,
        example3_LEDLighting,
        example4_PowerElectronics,
        example5_PowerSupply,
        example6_PassiveFilter,
        example7_PowerDistribution
    };
    
    console.log('Electrical Engineering Examples loaded!');
    console.log('Run: ElectricalExamples.runAllExamples()');
}
