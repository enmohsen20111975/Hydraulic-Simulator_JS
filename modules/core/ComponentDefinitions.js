/**
 * Component Definitions for Electrical & Electronics Simulator
 * Component categories are now managed by UnifiedComponentLibrary
 * This file contains the actual component definitions with terminals, sizes, properties
 */

// Import categories from UnifiedComponentLibrary
import { COMPONENT_CATEGORIES as UNIFIED_CATEGORIES } from './UnifiedComponentLibrary.js';

export const MAIN_CATEGORIES = {
    ELECTRICAL: 'Electrical Power & Control',
    ELECTRONICS: 'Electronics & Semiconductors'
};

// Build COMPONENT_CATEGORIES from UnifiedComponentLibrary's component map
export const COMPONENT_CATEGORIES = {};
Object.entries(UNIFIED_CATEGORIES || {}).forEach(([catName, catData]) => {
    if (catData && catData.components) {
        COMPONENT_CATEGORIES[catName] = {
            main: catData.main,
            symbol: catData.symbol,
            components: Object.keys(catData.components)
        };
    }
});

export const COMPONENT_DEFINITIONS = {
    // ==================== ELECTRICAL POWER SOURCES ====================
    AC_SOURCE: {
        label: 'AC Source',
        category: 'Power Sources',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'L' },
            { x: 80, y: 40, type: 'N' }
        ],
        properties: {
            voltage: { type: 'text', label: 'Voltage', default: '230V', unit: 'V' },
            frequency: { type: 'select', label: 'Frequency', default: '50Hz', options: ['50Hz', '60Hz', '400Hz'], unit: 'Hz' },
            impedance: { type: 'text', label: 'Source Impedance', default: '0.1Ω', unit: 'Ω' },
            shortCircuitPower: { type: 'select', label: 'Short Circuit Power', default: '10kA', options: ['1kA', '3kA', '6kA', '10kA', '25kA', '50kA'] },
            powerFactor: { type: 'text', label: 'Power Factor', default: '1.0', unit: '' },
            thd: { type: 'text', label: 'THD', default: '0%', unit: '%' },
            color: { type: 'select', label: 'Wire Color', default: 'Brown', options: ['Brown', 'Black', 'Grey', 'Red', 'Custom'] }
        },
        defaultValue: '230V AC',
        description: 'Single-phase AC power source'
    },

    DC_SOURCE: {
        label: 'DC Source',
        category: 'Power Sources',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: '+' },
            { x: 80, y: 40, type: '-' }
        ],
        properties: {
            voltage: { type: 'text', label: 'Voltage', default: '24V', unit: 'V' },
            current: { type: 'text', label: 'Max Current', default: '10A', unit: 'A' },
            regulation: { type: 'text', label: 'Voltage Regulation', default: '0.5%', unit: '%' },
            ripple: { type: 'text', label: 'Ripple Voltage', default: '10mV', unit: 'mV' },
            sourceType: { type: 'select', label: 'Source Type', default: 'PSU', options: ['PSU', 'Battery', 'Solar Panel', 'Generator'] },
            polarity: { type: 'select', label: 'Polarity Protection', default: 'Yes', options: ['Yes', 'No'] },
            shortCircuit: { type: 'select', label: 'Short Circuit Protection', default: 'Yes', options: ['Yes', 'No'] }
        },
        defaultValue: '24V DC',
        description: 'DC power source'
    },

    THREE_PHASE_SOURCE: {
        label: '3-Phase Source',
        category: 'Power Sources',
        w: 120,
        h: 120,
        terminals: [
            { x: 0, y: 30, type: 'R' },
            { x: 0, y: 60, type: 'S' },
            { x: 0, y: 90, type: 'T' },
            { x: 120, y: 60, type: 'N' }
        ],
        properties: {
            voltage: { type: 'text', label: 'Line Voltage', default: '400V', unit: 'V' },
            frequency: { type: 'select', label: 'Frequency', default: '50Hz', options: ['50Hz', '60Hz'], unit: 'Hz' },
            phaseSequence: { type: 'select', label: 'Phase Sequence', default: 'RST', options: ['RST', 'RTS'] },
            connection: { type: 'select', label: 'Connection', default: 'Star', options: ['Star', 'Delta'] },
            imbalance: { type: 'text', label: 'Voltage Imbalance', default: '0%', unit: '%' },
            impedance: { type: 'text', label: 'Source Impedance', default: '0.1Ω', unit: 'Ω' },
            shortCircuitCurrent: { type: 'text', label: 'Isc', default: '25kA', unit: 'kA' },
            grounding: { type: 'select', label: 'Grounding', default: 'TN-S', options: ['TN-S', 'TN-C', 'TT', 'IT'] }
        },
        defaultValue: '400V 3-Phase',
        description: 'Three-phase power source'
    },

    BATTERY: {
        label: 'Battery',
        category: 'Power Sources',
        w: 80,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: '+' },
            { x: 80, y: 30, type: '-' }
        ],
        properties: {
            voltage: { type: 'select', label: 'Nominal Voltage', default: '12V', options: ['1.5V', '3.7V', '6V', '12V', '24V', '48V'], unit: 'V' },
            capacity: { type: 'text', label: 'Capacity', default: '7Ah', unit: 'Ah' },
            chemistry: { type: 'select', label: 'Chemistry', default: 'Lead-Acid', options: ['Lead-Acid', 'Li-Ion', 'Li-Po', 'NiMH', 'NiCd', 'LiFePO4'] },
            internalResistance: { type: 'text', label: 'Internal R', default: '50mΩ', unit: 'Ω' },
            cRate: { type: 'text', label: 'Discharge Rate', default: '0.2C', unit: 'C' },
            soc: { type: 'text', label: 'State of Charge', default: '100%', unit: '%' },
            cycles: { type: 'text', label: 'Cycle Life', default: '500', unit: 'cycles' },
            tempRange: { type: 'text', label: 'Operating Temp', default: '-20~60°C', unit: '°C' },
            bms: { type: 'select', label: 'BMS', default: 'No', options: ['Yes', 'No'] }
        },
        defaultValue: '12V',
        description: 'Battery'
    },

    GROUND: {
        label: 'Ground',
        category: 'Power Sources',
        w: 40,
        h: 40,
        terminals: [{ x: 20, y: 0, type: 'GND' }],
        properties: {
            groundType: {
                type: 'select', label: 'Ground Type', default: 'Earth Ground',
                options: ['Earth Ground', 'Chassis Ground', 'Signal Ground', 'Digital Ground', 'Analog Ground', 'Floating Ground'], unit: ''
            },
            earthResistance: {
                type: 'select', label: 'Earth Resistance', default: '<5Ω',
                options: ['<1Ω', '<5Ω', '<10Ω', '<25Ω', '<100Ω'], unit: ''
            },
            earthingSystem: {
                type: 'select', label: 'Earthing System', default: 'TN-S',
                options: ['TT', 'TN-S', 'TN-C', 'TN-C-S', 'IT'], unit: ''
            },
            groundingMethod: {
                type: 'select', label: 'Grounding Method', default: 'Rod Electrode',
                options: ['Rod Electrode', 'Plate Electrode', 'Foundation Electrode', 'Grounding Grid', 'Chemical Electrode'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60364',
                options: ['IEC 60364', 'IEEE 142', 'NEC Article 250', 'BS 7671'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Ground / Earth'
    },

    CURRENT_SOURCE: {
        label: 'Current Source',
        category: 'Power Sources',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: '+' },
            { x: 80, y: 40, type: '-' }
        ],
        properties: {
            currentOutput: {
                type: 'select', label: 'Output Current', default: '1A',
                options: ['1mA', '10mA', '100mA', '1A', '5A', '10A', '20A'], unit: ''
            },
            currentRange: {
                type: 'select', label: 'Current Range', default: '0-1A',
                options: ['0-10mA', '0-100mA', '0-1A', '0-5A', '0-10A', '0-20A'], unit: ''
            },
            complianceVoltage: {
                type: 'select', label: 'Compliance Voltage', default: '30V',
                options: ['5V', '10V', '20V', '30V', '50V', '100V'], unit: ''
            },
            outputImpedance: {
                type: 'select', label: 'Output Impedance', default: '>1MΩ',
                options: ['>100kΩ', '>1MΩ', '>10MΩ'], unit: ''
            },
            currentRegulation: {
                type: 'select', label: 'Current Regulation', default: '±0.1%',
                options: ['±0.01%', '±0.05%', '±0.1%', '±0.5%', '±1%'], unit: ''
            },
            accuracy: {
                type: 'select', label: 'Accuracy', default: '±1%',
                options: ['±0.1%', '±0.5%', '±1%', '±2%'], unit: ''
            },
            temperatureCoefficient: {
                type: 'select', label: 'Temp Coefficient', default: '50 ppm/°C',
                options: ['10 ppm/°C', '25 ppm/°C', '50 ppm/°C', '100 ppm/°C'], unit: ''
            },
            protectionFeatures: {
                type: 'select', label: 'Protection', default: 'Overcurrent',
                options: ['None', 'Overcurrent', 'Overvoltage', 'Overcurrent + Overvoltage'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60950',
                options: ['IEC 60950', 'IEC 61010', 'UL 61010'], unit: ''
            }
        },
        defaultValue: '1A',
        description: 'Constant current source'
    },

    PULSE_SOURCE: {
        label: 'Pulse Generator',
        category: 'Power Sources',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: '+' },
            { x: 80, y: 40, type: '-' }
        ],
        properties: {
            vHigh: {
                type: 'select', label: 'High Voltage', default: '5V',
                options: ['3.3V', '5V', '12V', '15V', '24V', '48V'], unit: ''
            },
            vLow: {
                type: 'select', label: 'Low Voltage', default: '0V',
                options: ['0V', '-5V', '-12V', '-15V'], unit: ''
            },
            frequency: {
                type: 'select', label: 'Frequency', default: '1kHz',
                options: ['1Hz', '10Hz', '100Hz', '1kHz', '10kHz', '100kHz', '1MHz', '10MHz'], unit: ''
            },
            dutyCycle: {
                type: 'select', label: 'Duty Cycle', default: '50%',
                options: ['10%', '20%', '25%', '33%', '50%', '66%', '75%', '90%'], unit: ''
            },
            riseTime: {
                type: 'select', label: 'Rise Time', default: '10ns',
                options: ['1ns', '5ns', '10ns', '50ns', '100ns', '1µs', '10µs'], unit: ''
            },
            fallTime: {
                type: 'select', label: 'Fall Time', default: '10ns',
                options: ['1ns', '5ns', '10ns', '50ns', '100ns', '1µs', '10µs'], unit: ''
            },
            impedance: {
                type: 'select', label: 'Output Impedance', default: '50Ω',
                options: ['50Ω', '75Ω', '600Ω', '1kΩ'], unit: ''
            },
            waveform: {
                type: 'select', label: 'Waveform', default: 'Square',
                options: ['Square', 'Pulse Train', 'PWM'], unit: ''
            },
            outputLoad: {
                type: 'select', label: 'Max Output Current', default: '50mA',
                options: ['10mA', '50mA', '100mA', '500mA', '1A'], unit: ''
            }
        },
        defaultValue: '5V Pulse',
        description: 'Pulse/Square wave generator'
    },

    // ==================== CONTROLLED SOURCES ====================
    VCVS: {
        label: 'VCVS',
        category: 'Controlled Sources',
        w: 100,
        h: 80,
        terminals: [
            { x: 0, y: 20, type: 'V+' },
            { x: 0, y: 60, type: 'V-' },
            { x: 100, y: 40, type: 'Out+' },
            { x: 100, y: 40, type: 'Out-' }
        ],
        properties: {
            voltageGain: {
                type: 'select', label: 'Voltage Gain (Av)', default: '10',
                options: ['0.1', '1', '2', '5', '10', '20', '50', '100', '1000'], unit: ''
            },
            inputImpedance: {
                type: 'select', label: 'Input Impedance', default: '1MΩ',
                options: ['10kΩ', '100kΩ', '1MΩ', '10MΩ', 'Infinite'], unit: ''
            },
            outputImpedance: {
                type: 'select', label: 'Output Impedance', default: '50Ω',
                options: ['0Ω (Ideal)', '1Ω', '10Ω', '50Ω', '100Ω'], unit: ''
            },
            bandwidth: {
                type: 'select', label: 'Bandwidth', default: '1MHz',
                options: ['100kHz', '1MHz', '10MHz', '100MHz', 'DC-Infinity'], unit: ''
            },
            maxOutputVoltage: {
                type: 'select', label: 'Max Output Voltage', default: '±15V',
                options: ['±5V', '±10V', '±15V', '±24V'], unit: ''
            },
            maxOutputCurrent: {
                type: 'select', label: 'Max Output Current', default: '100mA',
                options: ['10mA', '50mA', '100mA', '500mA', '1A'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Amplifier Model',
                options: ['Amplifier Model', 'Buffer', 'Instrumentation', 'Simulation'], unit: ''
            }
        },
        defaultValue: 'Gain: 10',
        description: 'Voltage Controlled Voltage Source'
    },

    VCCS: {
        label: 'VCCS',
        category: 'Controlled Sources',
        w: 100,
        h: 80,
        terminals: [
            { x: 0, y: 20, type: 'V+' },
            { x: 0, y: 60, type: 'V-' },
            { x: 100, y: 40, type: 'Out+' },
            { x: 100, y: 40, type: 'Out-' }
        ],
        properties: {
            transconductance: {
                type: 'select', label: 'Transconductance (gm)', default: '0.1S',
                options: ['1mS', '10mS', '100mS', '0.1S', '1S', '10S'], unit: ''
            },
            inputImpedance: {
                type: 'select', label: 'Input Impedance', default: '1MΩ',
                options: ['10kΩ', '100kΩ', '1MΩ', '10MΩ', 'Infinite'], unit: ''
            },
            outputImpedance: {
                type: 'select', label: 'Output Impedance', default: '1MΩ',
                options: ['10kΩ', '100kΩ', '1MΩ', '10MΩ', 'Infinite'], unit: ''
            },
            maxOutputCurrent: {
                type: 'select', label: 'Max Output Current', default: '100mA',
                options: ['1mA', '10mA', '100mA', '1A', '10A'], unit: ''
            },
            complianceVoltage: {
                type: 'select', label: 'Compliance Voltage', default: '±15V',
                options: ['±5V', '±10V', '±15V', '±24V', '±100V'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'OTA Model',
                options: ['OTA Model', 'Current Mirror', 'Active Load', 'Gyrator'], unit: ''
            }
        },
        defaultValue: '0.1 S',
        description: 'Voltage Controlled Current Source'
    },

    CCVS: {
        label: 'CCVS',
        category: 'Controlled Sources',
        w: 100,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'I+' },
            { x: 100, y: 40, type: 'Out+' }
        ],
        properties: {
            transresistance: {
                type: 'select', label: 'Transresistance (Rm)', default: '100Ω',
                options: ['1Ω', '10Ω', '100Ω', '1kΩ', '10kΩ', '100kΩ', '1MΩ'], unit: ''
            },
            inputImpedance: {
                type: 'select', label: 'Input Impedance', default: '1Ω',
                options: ['0Ω (Ideal)', '0.1Ω', '1Ω', '10Ω', '100Ω'], unit: ''
            },
            outputImpedance: {
                type: 'select', label: 'Output Impedance', default: '50Ω',
                options: ['0Ω (Ideal)', '1Ω', '10Ω', '50Ω', '100Ω'], unit: ''
            },
            maxOutputVoltage: {
                type: 'select', label: 'Max Output Voltage', default: '±15V',
                options: ['±5V', '±10V', '±15V', '±24V', '±100V'], unit: ''
            },
            maxInputCurrent: {
                type: 'select', label: 'Max Input Current', default: '100mA',
                options: ['1mA', '10mA', '100mA', '1A', '10A'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Transimpedance Amp',
                options: ['Transimpedance Amp', 'Current Sensor', 'Photodiode Amp', 'Simulation'], unit: ''
            }
        },
        defaultValue: '100 Ω',
        description: 'Current Controlled Voltage Source'
    },

    CCCS: {
        label: 'CCCS',
        category: 'Controlled Sources',
        w: 100,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'I+' },
            { x: 100, y: 40, type: 'Out+' }
        ],
        properties: {
            currentGain: {
                type: 'select', label: 'Current Gain (Ai)', default: '100',
                options: ['0.1', '1', '2', '5', '10', '20', '50', '100', '1000'], unit: ''
            },
            inputImpedance: {
                type: 'select', label: 'Input Impedance', default: '1Ω',
                options: ['0Ω (Ideal)', '0.1Ω', '1Ω', '10Ω', '100Ω'], unit: ''
            },
            outputImpedance: {
                type: 'select', label: 'Output Impedance', default: '1MΩ',
                options: ['10kΩ', '100kΩ', '1MΩ', '10MΩ', 'Infinite'], unit: ''
            },
            maxOutputCurrent: {
                type: 'select', label: 'Max Output Current', default: '1A',
                options: ['10mA', '100mA', '1A', '10A', '100A'], unit: ''
            },
            maxInputCurrent: {
                type: 'select', label: 'Max Input Current', default: '100mA',
                options: ['1mA', '10mA', '100mA', '1A', '10A'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Current Mirror',
                options: ['Current Mirror', 'Current Amplifier', 'Norton Amp', 'Current Conveyor'], unit: ''
            }
        },
        defaultValue: 'Gain: 100',
        description: 'Current Controlled Current Source'
    },

    // ==================== POWER DISTRIBUTION ====================
    MCB: {
        label: 'MCB',
        category: 'Power Distribution',
        w: 50,
        h: 90,
        terminals: [
            { x: 25, y: 0, type: 'in' },
            { x: 25, y: 90, type: 'out' }
        ],
        properties: {
            rating: { type: 'select', label: 'Rating', default: '16A', options: ['2A', '4A', '6A', '10A', '13A', '16A', '20A', '25A', '32A', '40A', '50A', '63A'] },
            type: { type: 'select', label: 'Trip Curve', default: 'C', options: ['B (3-5xIn)', 'C (5-10xIn)', 'D (10-20xIn)', 'K (8-14xIn)'] },
            poles: { type: 'select', label: 'Poles', default: '1P', options: ['1P', '2P', '3P', '4P', '1P+N', '3P+N'] },
            breakingCapacity: { type: 'select', label: 'Breaking Capacity', default: '6kA', options: ['3kA', '6kA', '10kA', '16kA', '25kA'] },
            voltage: { type: 'select', label: 'Rated Voltage', default: '230/400V', options: ['230V', '230/400V', '400V', '440V'] },
            standard: { type: 'select', label: 'Standard', default: 'IEC 60898', options: ['IEC 60898', 'IEC 60947-2', 'UL 489'] },
            mountingWidth: { type: 'text', label: 'Width (DIN)', default: '18mm', unit: 'mm' }
        },
        defaultValue: '16A Type C',
        description: 'Miniature Circuit Breaker'
    },

    MCCB: {
        label: 'MCCB',
        category: 'Power Distribution',
        w: 80,
        h: 120,
        terminals: [
            { x: 40, y: 0, type: 'in' },
            { x: 40, y: 120, type: 'out' }
        ],
        properties: {
            rating: { type: 'select', label: 'Frame Size', default: '100A', options: ['63A', '100A', '125A', '160A', '250A', '400A', '630A', '800A', '1600A'] },
            adjustableTrip: { type: 'text', label: 'Trip Range', default: '80-100A', unit: 'A' },
            poles: { type: 'select', label: 'Poles', default: '3P', options: ['2P', '3P', '4P'] },
            breakingCapacity: { type: 'select', label: 'Icu', default: '35kA', options: ['15kA', '25kA', '35kA', '50kA', '70kA', '100kA', '150kA'] },
            voltage: { type: 'select', label: 'Rated Voltage', default: '690V', options: ['415V', '440V', '500V', '690V', '1000V'] },
            thermalTrip: { type: 'select', label: 'Thermal Protection', default: 'Yes', options: ['Yes', 'No'] },
            magneticTrip: { type: 'select', label: 'Magnetic Trip', default: 'Adjustable', options: ['Fixed', 'Adjustable'] },
            category: { type: 'select', label: 'Category', default: 'B', options: ['A (No Time Delay)', 'B (3ms @ 10In)'] }
        },
        defaultValue: '100A',
        description: 'Molded Case Circuit Breaker'
    },

    RCD: {
        label: 'RCD',
        category: 'Power Distribution',
        w: 70,
        h: 100,
        terminals: [
            { x: 20, y: 0, type: 'L_in' },
            { x: 50, y: 0, type: 'N_in' },
            { x: 20, y: 100, type: 'L_out' },
            { x: 50, y: 100, type: 'N_out' }
        ],
        properties: {
            sensitivity: { type: 'select', label: 'IΔn Sensitivity', default: '30mA', options: ['10mA', '30mA', '100mA', '300mA', '500mA', '1A'] },
            type: { type: 'select', label: 'Type', default: 'AC', options: ['AC (Sinusoidal)', 'A (AC+DC Pulsating)', 'B (AC+DC)', 'F (High Freq)'] },
            poles: { type: 'select', label: 'Poles', default: '2P', options: ['2P', '4P'] },
            rated: { type: 'select', label: 'Rated Current', default: '40A', options: ['25A', '40A', '63A', '80A', '100A'] },
            tripTime: { type: 'select', label: 'Trip Time', default: 'Instantaneous', options: ['Instantaneous (<30ms)', 'S-Type (130-500ms)', 'Time Delayed'] },
            immunity: { type: 'select', label: 'Surge Immunity', default: 'Standard', options: ['Standard', 'Enhanced (SI)'] },
            testButton: { type: 'select', label: 'Test Button', default: 'Yes', options: ['Yes', 'No'] }
        },
        defaultValue: '30mA',
        description: 'Residual Current Device'
    },

    FUSE: {
        label: 'Fuse',
        category: 'Power Distribution & Protection',
        w: 60,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'in' },
            { x: 60, y: 20, type: 'out' }
        ],
        properties: {
            rating: { type: 'select', label: 'Current Rating', default: '10A', options: ['0.5A', '1A', '2A', '3A', '5A', '6A', '10A', '13A', '16A', '20A', '25A', '32A', '50A', '63A', '80A', '100A'] },
            voltage: { type: 'select', label: 'Voltage Rating', default: '250V', options: ['32V', '125V', '250V', '400V', '500V', '690V'] },
            type: { type: 'select', label: 'Characteristic', default: 'gL/gG', options: ['gL/gG (General)', 'aM (Motor)', 'gR/gS (Semiconductor)', 'gD (Mining)', 'FF (Fast)', 'T (Slow Blow)'] },
            breakingCapacity: { type: 'select', label: 'Breaking Capacity', default: '50kA', options: ['10kA', '20kA', '50kA', '80kA', '100kA', '120kA'] },
            i2t: { type: 'text', label: 'I²t Rating', default: '150A²s', unit: 'A²s' },
            voltageDrop: { type: 'text', label: 'Voltage Drop', default: '0.1V', unit: 'V' },
            size: { type: 'select', label: 'Size', default: '10x38mm', options: ['5x20mm', '6x30mm', '10x38mm', '14x51mm', '22x58mm'] },
            standard: { type: 'select', label: 'Standard', default: 'IEC 60269', options: ['IEC 60269', 'UL', 'BS 88'] }
        },
        defaultValue: '10A',
        description: 'Electrical fuse'
    },

    // ==================== MOTORS & DRIVES ====================
    MOTOR_1PHASE: {
        label: '1-Phase Motor',
        category: 'Motors & Drives',
        w: 100,
        h: 100,
        terminals: [
            { x: 0, y: 40, type: 'L' },
            { x: 0, y: 60, type: 'N' }
        ],
        properties: {
            power: { type: 'select', label: 'Power', default: '0.5HP', options: ['0.12HP', '0.25HP', '0.33HP', '0.5HP', '0.75HP', '1HP', '1.5HP', '2HP', '3HP'] },
            voltage: { type: 'select', label: 'Voltage', default: '230V', options: ['110V', '115V', '200V', '220V', '230V', '240V'] },
            frequency: { type: 'select', label: 'Frequency', default: '50Hz', options: ['50Hz', '60Hz'] },
            speed: { type: 'text', label: 'Speed', default: '1400rpm', unit: 'rpm' },
            type: { type: 'select', label: 'Motor Type', default: 'Capacitor Start', options: ['Split Phase', 'Capacitor Start', 'Capacitor Run', 'Permanent Split', 'Shaded Pole'] },
            efficiency: { type: 'select', label: 'Efficiency Class', default: 'IE2', options: ['IE1', 'IE2', 'IE3'] },
            powerFactor: { type: 'text', label: 'Power Factor', default: '0.8', unit: '' },
            insulationClass: { type: 'select', label: 'Insulation', default: 'F', options: ['B (130°C)', 'F (155°C)', 'H (180°C)'] },
            ipRating: { type: 'select', label: 'IP Rating', default: 'IP55', options: ['IP44', 'IP54', '555', 'IP65', 'IP66'] },
            startingTorque: { type: 'text', label: 'Starting Torque', default: '150%', unit: '%' },
            serviceFactor: { type: 'text', label: 'Service Factor', default: '1.15', unit: '' },
            mountingType: { type: 'select', label: 'Mounting', default: 'B3 (Foot)', options: ['B3 (Foot)', 'B5 (Flange)', 'B14 (Face)', 'B35 (Foot+Flange)'] }
        },
        defaultValue: '0.5HP',
        description: 'Single-phase motor'
    },

    MOTOR_3PHASE: {
        label: '3-Phase Motor',
        category: 'Motors & Drives',
        w: 120,
        h: 120,
        terminals: [
            { x: 0, y: 30, type: 'U' },
            { x: 0, y: 60, type: 'V' },
            { x: 0, y: 90, type: 'W' }
        ],
        properties: {
            power: { type: 'select', label: 'Power', default: '5HP', options: ['0.5HP', '1HP', '2HP', '3HP', '5HP', '7.5HP', '10HP', '15HP', '20HP', '25HP', '30HP', '40HP', '50HP'] },
            voltage: { type: 'select', label: 'Voltage', default: '400V', options: ['220V', '380V', '400V', '415V', '440V', '460V', '690V'] },
            frequency: { type: 'select', label: 'Frequency', default: '50Hz', options: ['50Hz', '60Hz'] },
            poles: { type: 'select', label: 'Poles', default: '4P', options: ['2P (3000rpm)', '4P (1500rpm)', '6P (1000rpm)', '8P (750rpm)'] },
            speed: { type: 'text', label: 'Rated Speed', default: '1440rpm', unit: 'rpm' },
            connection: { type: 'select', label: 'Connection', default: 'Delta/Star', options: ['Delta', 'Star', 'Delta/Star'] },
            efficiency: { type: 'select', label: 'Efficiency', default: 'IE3', options: ['IE1 (Standard)', 'IE2 (High)', 'IE3 (Premium)', 'IE4 (Super Premium)', 'IE5 (Ultra Premium)'] },
            powerFactor: { type: 'text', label: 'Power Factor', default: '0.85', unit: '' },
            current: { type: 'text', label: 'Rated Current', default: '10A', unit: 'A' },
            torque: { type: 'text', label: 'Rated Torque', default: '25Nm', unit: 'Nm' },
            startingCurrent: { type: 'text', label: 'Starting Current', default: '6xIn', unit: 'xIn' },
            insulationClass: { type: 'select', label: 'Insulation', default: 'F', options: ['B (130°C)', 'F (155°C)', 'H (180°C)'] },
            ipRating: { type: 'select', label: 'IP Rating', default: 'IP55', options: ['IP23', 'IP44', 'IP54', 'IP55', 'IP65', 'IP66', 'IP67'] },
            coolingMethod: { type: 'select', label: 'Cooling', default: 'IC411 (Fan)', options: ['IC01 (Natural)', 'IC411 (Fan)', 'IC416 (Forced Air)', 'IC81W (Water)'] },
            dutyType: { type: 'select', label: 'Duty Type', default: 'S1', options: ['S1 (Continuous)', 'S2 (Short Time)', 'S3 (Intermittent)', 'S6 (Continuous Periodic)'] },
            frameSize: { type: 'select', label: 'Frame', default: 'IEC 132', options: ['IEC 80', 'IEC 90', 'IEC 100', 'IEC 112', 'IEC 132', 'IEC 160', 'IEC 180', 'IEC 200'] }
        },
        defaultValue: '5HP',
        description: 'Three-phase induction motor'
    },

    VFD: {
        label: 'VFD',
        category: 'Motors & Drives',
        w: 100,
        h: 140,
        terminals: [
            { x: 0, y: 35, type: 'R_in' },
            { x: 0, y: 70, type: 'S_in' },
            { x: 0, y: 105, type: 'T_in' },
            { x: 100, y: 35, type: 'U_out' },
            { x: 100, y: 70, type: 'V_out' },
            { x: 100, y: 105, type: 'W_out' }
        ],
        properties: {
            power: { type: 'select', label: 'Power Rating', default: '2.2kW', options: ['0.37kW', '0.75kW', '1.1kW', '1.5kW', '2.2kW', '3.0kW', '3.7kW', '5.5kW', '7.5kW', '11kW', '15kW', '22kW', '30kW', '37kW', '45kW', '55kW', '75kW', '90kW', '110kW', '132kW'] },
            inputVoltage: { type: 'select', label: 'Input Voltage', default: '400V 3Ph', options: ['230V 1Ph', '230V 3Ph', '400V 3Ph', '460V 3Ph', '690V 3Ph'] },
            outputVoltage: { type: 'select', label: 'Output Voltage', default: '0-400V', options: ['0-230V', '0-400V', '0-460V', '0-690V'] },
            outputCurrent: { type: 'text', label: 'Output Current', default: '5A', unit: 'A' },
            overloadCapacity: { type: 'select', label: 'Overload', default: '150% 60s', options: ['120% Continuous', '150% 60s', '180% 1s', '200% 0.5s'] },
            controlMode: { type: 'select', label: 'Control Mode', default: 'V/f', options: ['V/f (Scalar)', 'Sensorless Vector', 'Closed Loop Vector', 'Direct Torque'] },
            carrierFreq: { type: 'select', label: 'Carrier Frequency', default: '4kHz', options: ['2kHz', '4kHz', '8kHz', '12kHz', '16kHz'] },
            freqRange: { type: 'text', label: 'Frequency Range', default: '0-400Hz', unit: 'Hz' },
            accelTime: { type: 'text', label: 'Accel Time', default: '10s', unit: 's' },
            decelTime: { type: 'text', label: 'Decel Time', default: '10s', unit: 's' },
            brakingType: { type: 'select', label: 'Braking', default: 'DC Injection', options: ['None', 'DC Injection', 'Dynamic Braking', 'Regenerative'] },
            protection: { type: 'select', label: 'Protection', default: 'Full', options: ['Basic', 'Full (OC,OV,UV,OH,OL,SC,GF)'] },
            communication: { type: 'select', label: 'Communication', default: 'Modbus RTU', options: ['None', 'Modbus RTU', 'Modbus TCP', 'Profibus', 'EtherCAT', 'PROFINET'] },
            ipRating: { type: 'select', label: 'IP Rating', default: 'IP20', options: ['IP00', 'IP20', 'IP21', 'IP54', 'IP65'] }
        },
        defaultValue: '2.2kW',
        description: 'Variable Frequency Drive'
    },

    // ==================== CONTROL DEVICES ====================
    CONTACTOR: {
        label: 'Contactor',
        category: 'Control Devices',
        w: 80,
        h: 120,
        terminals: [
            { x: 20, y: 0, type: 'A1' },
            { x: 60, y: 0, type: 'A2' },
            { x: 15, y: 120, type: '1-2' },
            { x: 40, y: 120, type: '3-4' },
            { x: 65, y: 120, type: '5-6' }
        ],
        properties: {
            rating: { type: 'select', label: 'Rated Current (AC-3)', default: '25A', options: ['9A', '12A', '18A', '25A', '32A', '38A', '40A', '50A', '65A', '80A', '95A', '115A', '150A', '185A', '225A', '265A', '330A', '400A', '630A', '800A'] },
            motorPower: { type: 'select', label: 'Motor Power @ 400V', default: '11kW', options: ['2.2kW', '4kW', '5.5kW', '7.5kW', '11kW', '15kW', '18.5kW', '22kW', '30kW', '37kW', '45kW', '55kW', '75kW', '90kW', '110kW', '132kW', '160kW', '200kW', '250kW'] },
            coilVoltage: { type: 'select', label: 'Coil Voltage', default: '230V AC', options: ['12V DC', '24V DC', '48V DC', '110V DC', '24V AC', '42V AC', '48V AC', '110V AC', '120V AC', '208V AC', '220V AC', '230V AC', '240V AC', '277V AC', '400V AC', '415V AC', '480V AC'] },
            coilPower: { type: 'text', label: 'Coil Power', default: '10VA', unit: 'VA' },
            operatingTemp: { type: 'text', label: 'Operating Temp', default: '-25~60°C', unit: '°C' },
            mechanicalLife: { type: 'select', label: 'Mechanical Life', default: '10M ops', options: ['1M ops', '5M ops', '10M ops', '20M ops', '30M ops'] },
            electricalLife: { type: 'select', label: 'Electrical Life @ AC-3', default: '2M ops', options: ['0.2M ops', '0.5M ops', '1M ops', '2M ops', '4M ops', '8M ops'] },
            contactMaterial: { type: 'select', label: 'Contact Material', default: 'AgCdO', options: ['AgNi', 'AgCdO', 'AgSnO2'] },
            poles: { type: 'select', label: 'Main Poles', default: '3P', options: ['3P', '4P'] },
            auxContacts: { type: 'select', label: 'Aux Contacts', default: '1NO', options: ['None', '1NO', '1NC', '1NO+1NC', '2NO+2NC'] },
            operatingTime: { type: 'text', label: 'Operating Time', default: '10-20ms', unit: 'ms' },
            category: { type: 'select', label: 'Utilization Category', default: 'AC-3', options: ['AC-1 (Resistive)', 'AC-3 (Motors)', 'AC-4 (Heavy Duty)'] },
            standard: { type: 'select', label: 'Standard', default: 'IEC 60947', options: ['IEC 60947', 'NEMA', 'UL 508'] }
        },
        defaultValue: '25A',
        description: 'Electromagnetic contactor'
    },

    RELAY_ELECTRICAL: {
        label: 'Relay',
        category: 'Control Devices',
        w: 80,
        h: 100,
        terminals: [
            { x: 20, y: 0, type: 'A1' },
            { x: 60, y: 0, type: 'A2' },
            { x: 20, y: 100, type: 'COM' },
            { x: 60, y: 100, type: 'NO' }
        ],
        properties: {
            coilVoltage: {
                type: 'select', label: 'Coil Voltage', default: '24V DC',
                options: ['5V DC', '12V DC', '24V DC', '48V DC', '110V AC', '120V AC', '230V AC'], unit: ''
            },
            coilResistance: {
                type: 'select', label: 'Coil Resistance', default: '400Ω',
                options: ['50Ω', '100Ω', '200Ω', '400Ω', '800Ω', '1.5kΩ', '3kΩ', '5kΩ'], unit: ''
            },
            coilPower: {
                type: 'select', label: 'Coil Power', default: '1W',
                options: ['0.2W', '0.5W', '1W', '2W', '3W', '5W'], unit: ''
            },
            contactArrangement: {
                type: 'select', label: 'Contact Arrangement', default: 'SPDT',
                options: ['SPST-NO', 'SPST-NC', 'SPDT', 'DPST-NO', 'DPDT', '3PDT', '4PDT'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['2A @ 30V DC', '5A @ 30V DC', '10A @ 30V DC', '5A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            switchingCapacity: {
                type: 'select', label: 'Switching Capacity', default: '2500VA',
                options: ['60VA', '125VA', '250VA', '500VA', '1250VA', '2500VA', '4000VA'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '10M ops',
                options: ['1M ops', '5M ops', '10M ops', '30M ops', '50M ops', '100M ops'], unit: ''
            },
            electricalLife: {
                type: 'select', label: 'Electrical Life', default: '100k ops',
                options: ['30k ops', '100k ops', '300k ops', '500k ops', '1M ops'], unit: ''
            },
            operateTime: {
                type: 'select', label: 'Operate Time', default: '10ms',
                options: ['3ms', '5ms', '10ms', '15ms', '20ms', '30ms'], unit: ''
            },
            releaseTime: {
                type: 'select', label: 'Release Time', default: '5ms',
                options: ['3ms', '5ms', '10ms', '15ms', '20ms'], unit: ''
            },
            contactMaterial: {
                type: 'select', label: 'Contact Material', default: 'AgNi',
                options: ['AgNi', 'AgCdO', 'AgSnO2', 'Gold Alloy', 'Silver'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting Type', default: 'PCB',
                options: ['PCB', 'Socket', 'DIN Rail', 'Panel Mount', 'Surface Mount'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61810',
                options: ['IEC 61810', 'UL 508', 'EN 61810', 'NEMA', 'JIS C 5442'], unit: ''
            }
        },
        defaultValue: '24V DC',
        description: 'Control relay'
    },

    TIMER: {
        label: 'Timer',
        category: 'Control Devices',
        w: 80,
        h: 100,
        terminals: [
            { x: 20, y: 0, type: 'A1' },
            { x: 60, y: 0, type: 'A2' },
            { x: 40, y: 100, type: 'OUT' }
        ],
        properties: {
            timerType: {
                type: 'select', label: 'Timer Type', default: 'On-Delay',
                options: ['On-Delay', 'Off-Delay', 'Star-Delta', 'Interval', 'Flasher', 'Multi-Function'], unit: ''
            },
            timeRange: {
                type: 'select', label: 'Time Range', default: '0.1-10s',
                options: ['0.05-1s', '0.1-10s', '0.1-30s', '1-60s', '1-600s', '1-3600s', '1-9999h'], unit: ''
            },
            adjustmentMethod: {
                type: 'select', label: 'Adjustment', default: 'Potentiometer',
                options: ['Fixed', 'Potentiometer', 'Thumbwheel', 'Digital Keypad', 'Software (Modbus)'], unit: ''
            },
            accuracy: {
                type: 'select', label: 'Timing Accuracy', default: '±5%',
                options: ['±1%', '±2%', '±5%', '±10%', '±0.1% (Crystal)'], unit: ''
            },
            contactConfiguration: {
                type: 'select', label: 'Contact Config', default: '1CO',
                options: ['1NO', '1NC', '1CO (SPDT)', '2CO (DPDT)', '3CO', '4CO'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '5A @ 250V AC',
                options: ['3A @ 250V AC', '5A @ 250V AC', '8A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage', default: '24V DC',
                options: ['12V DC', '24V DC', '48V DC', '110V AC/DC', '230V AC', 'Universal 12-240V AC/DC'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power Consumption', default: '2W',
                options: ['<1W', '2W', '3W', '5W', '8W'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'DIN Rail',
                options: ['Socket (8-pin)', 'Socket (11-pin)', 'DIN Rail', 'Panel Mount', 'PCB'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61812',
                options: ['IEC 61812', 'IEC 60255', 'EN 61812', 'UL 508', 'NEMA'], unit: ''
            }
        },
        defaultValue: 'ON Delay',
        description: 'Time delay relay'
    },

    PUSH_BUTTON_ELEC: {
        label: 'Push Button',
        category: 'Control Devices',
        w: 50,
        h: 70,
        terminals: [
            { x: 25, y: 70, type: 'NO' }
        ],
        properties: {
            buttonType: {
                type: 'select', label: 'Button Type', default: 'Momentary NO',
                options: ['Momentary NO', 'Momentary NC', 'Changeover (NO+NC)', 'Maintained (Latching)', 'Key Selector', 'Emergency Stop'], unit: ''
            },
            contactConfiguration: {
                type: 'select', label: 'Contact Config', default: '1NO',
                options: ['1NO', '1NC', '1NO+1NC', '2NO', '2NC', '2NO+2NC'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['3A @ 250V AC', '6A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            mechanicalDurability: {
                type: 'select', label: 'Mechanical Life', default: '1M ops',
                options: ['500k ops', '1M ops', '5M ops', '10M ops', '30M ops'], unit: ''
            },
            electricalLife: {
                type: 'select', label: 'Electrical Life', default: '300k ops',
                options: ['100k ops', '300k ops', '500k ops', '1M ops'], unit: ''
            },
            operatingForce: {
                type: 'select', label: 'Operating Force', default: '4.5N',
                options: ['2N', '4.5N', '6N', '10N', '15N (E-Stop)'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP65',
                options: ['IP40', 'IP54', 'IP65', 'IP66', 'IP67', 'IP69K'], unit: ''
            },
            mountingHole: {
                type: 'select', label: 'Mounting Hole', default: '22mm',
                options: ['16mm', '19mm', '22mm', '25mm', '30mm'], unit: ''
            },
            illumination: {
                type: 'select', label: 'Illumination', default: 'None',
                options: ['None', 'LED - Red', 'LED - Green', 'LED - Yellow', 'LED - Blue', 'LED - White', 'Incandescent'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60947-5-1',
                options: ['IEC 60947-5-1', 'EN 60947-5-1', 'UL 508', 'CSA C22.2', 'ISO 13850 (E-Stop)'], unit: ''
            }
        },
        defaultValue: 'NO',
        description: 'Push button'
    },

    // ==================== TRANSFORMERS ====================
    TRANSFORMER_1PHASE: {
        label: '1Φ Transformer',
        category: 'Transformers',
        w: 100,
        h: 100,
        terminals: [
            { x: 0, y: 35, type: 'P1' },
            { x: 0, y: 65, type: 'P2' },
            { x: 100, y: 35, type: 'S1' },
            { x: 100, y: 65, type: 'S2' }
        ],
        properties: {
            primary: { type: 'select', label: 'Primary Voltage', default: '230V', options: ['110V', '120V', '208V', '220V', '230V', '240V', '277V', '400V', '415V', '480V'], unit: 'V' },
            secondary: { type: 'select', label: 'Secondary Voltage', default: '24V', options: ['6V', '9V', '12V', '15V', '18V', '24V', '30V', '36V', '48V', '110V', '120V'], unit: 'V' },
            power: { type: 'select', label: 'Power Rating', default: '100VA', options: ['25VA', '50VA', '75VA', '100VA', '160VA', '250VA', '315VA', '500VA', '630VA', '800VA', '1kVA', '1.6kVA', '2kVA', '3kVA', '5kVA'] },
            frequency: { type: 'select', label: 'Frequency', default: '50/60Hz', options: ['50Hz', '60Hz', '50/60Hz', '400Hz'] },
            turnsRatio: { type: 'text', label: 'Turns Ratio', default: '1:0.104', unit: '' },
            efficiency: { type: 'text', label: 'Efficiency', default: '95%', unit: '%' },
            noLoadLoss: { type: 'text', label: 'No-Load Loss', default: '5W', unit: 'W' },
            copperLoss: { type: 'text', label: 'Copper Loss', default: '8W', unit: 'W' },
            regulation: { type: 'text', label: 'Voltage Regulation', default: '3%', unit: '%' },
            insulationClass: { type: 'select', label: 'Insulation', default: 'Class F', options: ['Class A (105°C)', 'Class B (130°C)', 'Class F (155°C)', 'Class H (180°C)'] },
            cooling: { type: 'select', label: 'Cooling', default: 'AN', options: ['AN (Air Natural)', 'AF (Air Forced)', 'ONAN (Oil Natural Air Natural)'] },
            construction: { type: 'select', label: 'Construction', default: 'Toroidal', options: ['EI Core', 'Toroidal', 'C-Core', 'R-Core'] },
            standard: { type: 'select', label: 'Standard', default: 'IEC 60076', options: ['IEC 60076', 'IEEE C57', 'BS 171'] }
        },
        defaultValue: '230V/24V',
        description: 'Single-phase transformer'
    },

    TRANSFORMER_3PHASE: {
        label: '3Φ Transformer',
        category: 'Transformers',
        w: 120,
        h: 140,
        terminals: [
            { x: 0, y: 30, type: 'R1' },
            { x: 0, y: 60, type: 'S1' },
            { x: 0, y: 90, type: 'T1' },
            { x: 120, y: 30, type: 'R2' },
            { x: 120, y: 60, type: 'S2' },
            { x: 120, y: 90, type: 'T2' }
        ],
        properties: {
            primaryVoltage: {
                type: 'select', label: 'Primary Voltage', default: '400V',
                options: ['208V', '220V', '380V', '400V', '415V', '440V', '480V', '600V', '690V', '3.3kV', '6.6kV', '11kV', '22kV', '33kV'], unit: ''
            },
            secondaryVoltage: {
                type: 'select', label: 'Secondary Voltage', default: '230V',
                options: ['110V', '120V', '208V', '220V', '230V', '380V', '400V', '415V', '440V', '480V'], unit: ''
            },
            powerRating: {
                type: 'select', label: 'Power Rating', default: '10kVA',
                options: ['5kVA', '10kVA', '15kVA', '25kVA', '50kVA', '75kVA', '100kVA', '160kVA', '250kVA', '315kVA', '500kVA', '630kVA', '800kVA', '1000kVA', '1.6MVA', '2.5MVA'], unit: ''
            },
            frequency: {
                type: 'select', label: 'Frequency', default: '50/60Hz',
                options: ['50Hz', '60Hz', '50/60Hz', '400Hz'], unit: ''
            },
            vectorGroup: {
                type: 'select', label: 'Vector Group', default: 'Dyn11',
                options: ['Dd0', 'Yy0', 'Dyn11', 'Dyn5', 'Yd11', 'Yz5', 'Yzn11', 'Dzn0'], unit: ''
            },
            connection: {
                type: 'select', label: 'Connection Type', default: 'Delta-Star',
                options: ['Star-Star (Yy)', 'Delta-Delta (Dd)', 'Delta-Star (Dyn)', 'Star-Delta (Yd)'], unit: ''
            },
            efficiency: {
                type: 'select', label: 'Efficiency', default: '97%',
                options: ['95%', '96%', '97%', '98%', '98.5%', '99%'], unit: ''
            },
            noLoadLoss: {
                type: 'select', label: 'No-Load Loss', default: '150W',
                options: ['50W', '100W', '150W', '200W', '300W', '500W', '800W', '1200W'], unit: ''
            },
            loadLoss: {
                type: 'select', label: 'Load Loss', default: '600W',
                options: ['200W', '400W', '600W', '1000W', '1500W', '2500W', '4000W'], unit: ''
            },
            impedanceVoltage: {
                type: 'select', label: 'Impedance Voltage', default: '4%',
                options: ['3%', '4%', '5%', '6%', '7%', '8%'], unit: ''
            },
            insulationClass: {
                type: 'select', label: 'Insulation Class', default: 'F',
                options: ['B (130°C)', 'F (155°C)', 'H (180°C)'], unit: ''
            },
            cooling: {
                type: 'select', label: 'Cooling Type', default: 'ONAN',
                options: ['AN (Dry Air Natural)', 'AF (Dry Air Forced)', 'ONAN (Oil Natural Air Natural)', 'ONAF (Oil Natural Air Forced)', 'OFAF (Oil Forced Air Forced)', 'OFWF (Oil Forced Water Forced)'], unit: ''
            },
            tapChanger: {
                type: 'select', label: 'Tap Changer', default: 'Off-Load ±5%',
                options: ['None', 'Off-Load ±2.5%', 'Off-Load ±5%', 'On-Load ±10%', 'On-Load ±15%'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Distribution',
                options: ['Distribution', 'Power', 'Isolation', 'Auto-Transformer'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60076',
                options: ['IEC 60076', 'IEEE C57.12', 'BS 171', 'EN 50588'], unit: ''
            }
        },
        defaultValue: '400V/230V',
        description: 'Three-phase transformer'
    },

    CT: {
        label: 'Current Transformer',
        category: 'Transformers',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'P1' },
            { x: 80, y: 40, type: 'P2' },
            { x: 40, y: 0, type: 'S1' },
            { x: 40, y: 80, type: 'S2' }
        ],
        properties: {
            ratio: { type: 'select', label: 'Current Ratio', default: '100/5A', options: ['5/5A', '10/5A', '15/5A', '20/5A', '25/5A', '30/5A', '40/5A', '50/5A', '60/5A', '75/5A', '100/5A', '150/5A', '200/5A', '250/5A', '300/5A', '400/5A', '500/5A', '600/5A', '800/5A', '1000/5A', '1500/5A', '2000/5A'] },
            accuracyClass: { type: 'select', label: 'Accuracy Class', default: '1', options: ['0.1', '0.2', '0.5', '1', '3', '5'] },
            burden: { type: 'select', label: 'Burden', default: '5VA', options: ['2.5VA', '5VA', '10VA', '15VA', '30VA'] },
            alf: { type: 'select', label: 'Accuracy Limit Factor', default: '10', options: ['5', '10', '15', '20', '30'] },
            insulationLevel: { type: 'text', label: 'Insulation Level', default: '0.72kV', unit: 'kV' },
            coreType: { type: 'select', label: 'Core Type', default: 'Ring', options: ['Ring', 'Split Core', 'Bar Type', 'Wound Primary'] },
            standard: { type: 'select', label: 'Standard', default: 'IEC 61869', options: ['IEC 61869', 'IEEE C57.13', 'BS 3938'] },
            application: { type: 'select', label: 'Application', default: 'Metering', options: ['Metering', 'Protection', 'Metering+Protection'] }
        },
        defaultValue: '100/5A',
        description: 'Current transformer'
    },

    // ==================== ELECTRICAL MEASUREMENT ====================
    VOLTMETER: {
        label: 'Voltmeter',
        category: 'Measurement - Power',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'V+' },
            { x: 80, y: 40, type: 'V-' }
        ],
        properties: {
            range: { type: 'select', label: 'Measurement Range', default: '0-500V', options: ['0-10V', '0-50V', '0-100V', '0-250V', '0-500V', '0-600V', '0-750V', '0-1000V', 'Auto-Range'] },
            type: { type: 'select', label: 'Type', default: 'AC/DC', options: ['DC', 'AC (RMS)', 'AC (True RMS)', 'AC/DC'] },
            accuracy: { type: 'select', label: 'Accuracy', default: '±1%', options: ['±0.1%', '±0.5%', '±1%', '±2%', '±5%'] },
            resolution: { type: 'select', label: 'Resolution', default: '0.1V', options: ['1mV', '10mV', '0.1V', '1V'] },
            inputImpedance: { type: 'select', label: 'Input Impedance', default: '10MΩ', options: ['1MΩ', '10MΩ', '100MΩ', '>1GΩ'] },
            display: { type: 'select', label: 'Display', default: 'Digital', options: ['Analog', 'Digital (3.5 digit)', 'Digital (4.5 digit)', 'Digital (6.5 digit)'] },
            bandwidth: { type: 'select', label: 'Bandwidth', default: '50Hz-1kHz', options: ['DC only', '50Hz-500Hz', '50Hz-1kHz', '40Hz-5kHz', 'DC-10MHz'] },
            category: { type: 'select', label: 'Safety Category', default: 'CAT III 600V', options: ['CAT II 300V', 'CAT II 600V', 'CAT III 600V', 'CAT III 1000V', 'CAT IV 600V'] }
        },
        defaultValue: '0-500V',
        description: 'Voltmeter'
    },

    AMMETER: {
        label: 'Ammeter',
        category: 'Measurement - Power',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'A_in' },
            { x: 80, y: 40, type: 'A_out' }
        ],
        properties: {
            range: { type: 'select', label: 'Measurement Range', default: '0-10A', options: ['0-100mA', '0-1A', '0-5A', '0-10A', '0-20A', '0-50A', '0-100A', '0-200A', '0-500A', '0-1000A', 'Auto-Range'] },
            type: { type: 'select', label: 'Type', default: 'AC/DC', options: ['DC', 'AC (RMS)', 'AC (True RMS)', 'AC/DC'] },
            accuracy: { type: 'select', label: 'Accuracy', default: '±1%', options: ['±0.1%', '±0.5%', '±1%', '±2%', '±5%'] },
            resolution: { type: 'select', label: 'Resolution', default: '0.01A', options: ['1mA', '10mA', '0.01A', '0.1A', '1A'] },
            burdenVoltage: { type: 'text', label: 'Burden Voltage', default: '100mV', unit: 'V' },
            shuntType: { type: 'select', label: 'Shunt Type', default: 'Internal', options: ['Internal', 'External', 'CT (Current Transformer)', 'Hall Effect', 'Rogowski Coil'] },
            display: { type: 'select', label: 'Display', default: 'Digital', options: ['Analog', 'Digital (3.5 digit)', 'Digital (4.5 digit)', 'Digital (6.5 digit)'] },
            overloadProtection: { type: 'select', label: 'Overload Protection', default: 'Yes', options: ['Yes', 'No'] },
            category: { type: 'select', label: 'Safety Category', default: 'CAT III 600V', options: ['CAT II 300V', 'CAT II 600V', 'CAT III 600V', 'CAT III 1000V', 'CAT IV 600V'] }
        },
        defaultValue: '0-10A',
        description: 'Ammeter'
    },

    POWER_METER: {
        label: 'Power Meter',
        category: 'Measurement - Power',
        w: 100,
        h: 100,
        terminals: [
            { x: 0, y: 35, type: 'V+' },
            { x: 0, y: 65, type: 'V-' },
            { x: 100, y: 50, type: 'I' }
        ],
        properties: {
            type: { type: 'select', label: 'Type', default: '1-Phase', options: ['1-Phase', '3-Phase'] }
        },
        defaultValue: '1-Phase',
        description: 'Power meter (W, kW)'
    },

    ENERGY_METER: {
        label: 'Energy Meter',
        category: 'Measurement - Power',
        w: 100,
        h: 100,
        terminals: [
            { x: 0, y: 35, type: 'L_in' },
            { x: 0, y: 65, type: 'N_in' },
            { x: 100, y: 35, type: 'L_out' },
            { x: 100, y: 65, type: 'N_out' }
        ],
        properties: {
            systemType: {
                type: 'select', label: 'System Type', default: '1-Phase 2-Wire',
                options: ['1-Phase 2-Wire', '1-Phase 3-Wire', '3-Phase 3-Wire', '3-Phase 4-Wire'], unit: ''
            },
            accuracyClass: {
                type: 'select', label: 'Accuracy Class', default: 'Class 1',
                options: ['Class 0.2S', 'Class 0.5S', 'Class 1', 'Class 2'], unit: ''
            },
            voltageRange: {
                type: 'select', label: 'Voltage Range', default: '230V',
                options: ['110V', '120V', '230V', '240V', '400V', '480V'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '5(60)A',
                options: ['5(30)A', '5(60)A', '10(40)A', '10(60)A', '10(100)A', '20(100)A'], unit: ''
            },
            frequency: {
                type: 'select', label: 'Frequency', default: '50Hz',
                options: ['50Hz', '60Hz', '50/60Hz'], unit: ''
            },
            displayType: {
                type: 'select', label: 'Display', default: 'LCD 7-digit',
                options: ['Mechanical', 'LED 6-digit', 'LCD 7-digit', 'LCD 8-digit', 'LCD Backlit'], unit: ''
            },
            measuredParameters: {
                type: 'select', label: 'Measured Parameters', default: 'Active Energy (kWh)',
                options: ['Active Energy (kWh)', 'Active+Reactive (kWh+kVArh)', 'All (kWh+kVArh+kVAh)', 'Bi-directional'], unit: ''
            },
            pulseOutput: {
                type: 'select', label: 'Pulse Output', default: '1000 imp/kWh',
                options: ['None', '800 imp/kWh', '1000 imp/kWh', '1600 imp/kWh', '3200 imp/kWh'], unit: ''
            },
            communicationProtocol: {
                type: 'select', label: 'Communication', default: 'None',
                options: ['None', 'RS485 Modbus', 'M-Bus', 'DLMS/COSEM', 'LoRaWAN', 'NB-IoT'], unit: ''
            },
            tariffSupport: {
                type: 'select', label: 'Tariff Support', default: 'Single Tariff',
                options: ['Single Tariff', '2 Tariff (TOU)', '4 Tariff (TOU)', '8 Tariff (TOU)'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'DIN Rail',
                options: ['DIN Rail', 'Panel Mount', 'Socket Type'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 62053-21',
                options: ['IEC 62053-21', 'IEC 62053-22', 'EN 50470', 'ANSI C12.20', 'IS 13779'], unit: ''
            }
        },
        defaultValue: 'kWh',
        description: 'Energy meter (kWh)'
    },

    // ==================== ELECTRONICS BASIC COMPONENTS ====================
    RESISTOR: {
        label: 'Resistor',
        category: 'Basic Components',
        w: 80,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'in' },
            { x: 80, y: 20, type: 'out' }
        ],
        properties: {
            // Identification
            componentName: { type: 'text', label: 'Component Name', default: 'R1', unit: '' },
            designator: { type: 'text', label: 'Reference Designator', default: 'R1', unit: '' },
            description: { type: 'text', label: 'Description', default: 'Resistor 1kΩ ±5% 0.25W', unit: '' },

            // Electrical Properties
            value: { type: 'text', label: 'Resistance', default: '1kΩ', unit: 'Ω' },
            tolerance: { type: 'select', label: 'Tolerance', default: '±5%', options: ['±0.05%', '±0.1%', '±0.25%', '±0.5%', '±1%', '±2%', '±5%', '±10%', '±20%'] },
            power: { type: 'select', label: 'Power Rating', default: '0.25W', options: ['0.031W (1/32W)', '0.063W (1/16W)', '0.125W (1/8W)', '0.25W (1/4W)', '0.5W (1/2W)', '1W', '2W', '3W', '5W', '7W', '10W', '15W', '25W', '50W', '100W', '250W'] },
            maxVoltage: { type: 'select', label: 'Max Working Voltage', default: '250V', options: ['25V', '50V', '75V', '100V', '150V', '200V', '250V', '350V', '500V', '750V', '1000V', '2000V'] },
            maxCurrent: { type: 'text', label: 'Max Continuous Current', default: '15.8mA', unit: 'A' },

            // Temperature Characteristics
            tempCoeff: { type: 'select', label: 'Temperature Coefficient', default: '±100ppm/°C', options: ['±5ppm/°C', '±10ppm/°C', '±15ppm/°C', '±25ppm/°C', '±50ppm/°C', '±100ppm/°C', '±200ppm/°C', '±250ppm/°C', '±500ppm/°C'] },
            tempRange: { type: 'select', label: 'Operating Temperature', default: '-55~+155°C', options: ['-25~+70°C', '-40~+85°C', '-40~+125°C', '-55~+125°C', '-55~+155°C', '-55~+175°C', '-65~+275°C'] },
            maxOperatingTemp: { type: 'select', label: 'Max Operating Temp', default: '155°C', options: ['70°C', '85°C', '105°C', '125°C', '155°C', '175°C', '275°C'] },
            thermalResistance: { type: 'text', label: 'Thermal Resistance θJA', default: '150°C/W', unit: '°C/W' },
            derating: { type: 'text', label: 'Derating Factor', default: '2.5mW/°C', unit: 'mW/°C' },

            // Physical & Construction
            type: { type: 'select', label: 'Resistor Type', default: 'Metal Film', options: ['Carbon Composition', 'Carbon Film', 'Metal Film', 'Metal Oxide', 'Wire Wound', 'Thick Film (SMD)', 'Thin Film Precision', 'Metal Foil', 'Cermet', 'Fusible'] },
            package: { type: 'select', label: 'Package/Size', default: '0805 (2012 Metric)', options: ['01005', '0201', '0402', '0603', '0805 (2012 Metric)', '1206 (3216)', '1210 (3225)', '1812 (4532)', '2010 (5025)', '2512 (6432)', 'Axial 0.4W', 'Axial 1W', 'TO-220', 'TO-247'] },
            dimensions: { type: 'text', label: 'Body Size (L×W×H)', default: '2.0×1.2×0.55mm', unit: 'mm' },
            leadDiameter: { type: 'select', label: 'Lead Diameter', default: 'N/A (SMD)', options: ['0.45mm', '0.55mm', '0.6mm', '0.8mm', '1.0mm', 'N/A (SMD)'] },
            mountingType: { type: 'select', label: 'Mounting Type', default: 'SMD', options: ['SMD (Surface Mount)', 'Through-Hole Axial', 'Through-Hole Radial', 'Chassis/Heatsink Mount', 'Panel Mount'] },

            // Color Coding & Display
            bodyColor: { type: 'select', label: 'Body Color', default: 'Tan/Beige', options: ['Tan/Beige', 'Blue', 'Green', 'Black', 'White', 'Brown', 'Red', 'Custom'] },
            colorBands: { type: 'text', label: 'Color Band Code', default: 'Brown-Black-Red-Gold', unit: '' },
            displayColor: { type: 'color', label: 'Display Color', default: '#D2B48C', unit: '' },
            displayThickness: { type: 'select', label: 'Line Thickness', default: '2px', options: ['1px', '2px', '3px', '4px', '5px', '6px'] },
            showValue: { type: 'select', label: 'Show Value on Symbol', default: 'Yes', options: ['Yes', 'No'] },
            showDesignator: { type: 'select', label: 'Show Designator', default: 'Yes', options: ['Yes', 'No'] },

            // Performance & Specifications
            noiseVoltage: { type: 'text', label: 'Voltage Noise Index', default: '0.1µV/V', unit: 'µV/V' },
            voltageCoeff: { type: 'text', label: 'Voltage Coefficient', default: '0ppm/V', unit: 'ppm/V' },
            loadLifeStability: { type: 'select', label: 'Load Life Stability', default: '±1% (2000h)', options: ['±0.1%', '±0.25%', '±0.5%', '±1% (2000h)', '±2%', '±5%'] },
            pulseHandling: { type: 'text', label: 'Pulse Overload', default: '5× rated power', unit: '' },

            // Standards & Quality
            standard: { type: 'select', label: 'Standard Compliance', default: 'IEC 60115', options: ['IEC 60115', 'MIL-PRF-55342', 'MIL-PRF-39007', 'MIL-R-39017', 'EIA-96', 'AEC-Q200', 'RoHS 2 Compliant', 'REACH Compliant'] },
            failureRate: { type: 'text', label: 'Failure Rate (FIT)', default: '1% per 1000h', unit: '' },
            reliabilityLevel: { type: 'select', label: 'Reliability Level', default: 'Commercial', options: ['Commercial', 'Industrial', 'Automotive', 'Military', 'Space Grade'] }
        },
        defaultValue: '1kΩ',
        description: 'Resistor'
    },

    CAPACITOR: {
        label: 'Capacitor',
        category: 'Basic Components',
        w: 80,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: 'T' },
            { x: 80, y: 30, type: 'T' }
        ],
        properties: {
            // Identification
            componentName: { type: 'text', label: 'Component Name', default: 'C1', unit: '' },
            designator: { type: 'text', label: 'Reference Designator', default: 'C1', unit: '' },
            description: { type: 'text', label: 'Description', default: 'Capacitor 100µF 25V Electrolytic', unit: '' },

            // Electrical Properties
            value: { type: 'text', label: 'Capacitance', default: '100μF', unit: 'F' },
            tolerance: { type: 'select', label: 'Tolerance', default: '±20%', options: ['±0.25pF', '±0.5pF', '±1%', '±2%', '±5%', '±10%', '±20%', '+80%/-20%', '-20%/+80%'] },
            voltage: { type: 'select', label: 'Rated Voltage (VDC)', default: '25V', options: ['2.5V', '4V', '6.3V', '10V', '16V', '25V', '35V', '50V', '63V', '100V', '160V', '250V', '400V', '450V', '630V', '1000V', '2000V'] },
            surgeVoltage: { type: 'text', label: 'Surge Voltage', default: '32V', unit: 'V' },
            maxCurrent: { type: 'text', label: 'Max Ripple Current (Arms)', default: '1.0A', unit: 'A' },
            rippleVoltage: { type: 'text', label: 'Max Ripple Voltage', default: '10% of rated', unit: 'V' },

            // AC & Frequency Characteristics
            esr: { type: 'text', label: 'ESR (Equivalent Series R)', default: '0.10Ω', unit: 'Ω' },
            esrFreq: { type: 'select', label: 'ESR Measured @ Frequency', default: '100kHz', options: ['50Hz', '100Hz', '120Hz', '1kHz', '10kHz', '100kHz', '1MHz'] },
            impedance: { type: 'text', label: 'Impedance @ 100kHz', default: '0.15Ω', unit: 'Ω' },
            dissipationFactor: { type: 'text', label: 'Dissipation Factor (tan δ)', default: '0.10', unit: '' },
            qualityFactor: { type: 'text', label: 'Quality Factor (Q)', default: '10', unit: '' },

            // Frequency Response
            selfResonantFreq: { type: 'text', label: 'Self Resonant Frequency', default: '1MHz', unit: 'Hz' },
            maxFrequency: { type: 'select', label: 'Max Operating Frequency', default: '500kHz', options: ['50Hz', '100Hz', '1kHz', '10kHz', '100kHz', '500kHz', '1MHz', '10MHz', '100MHz', '1GHz'] },

            // Temperature Characteristics
            tempCoeff: { type: 'select', label: 'Temperature Coefficient', default: 'X7R (±15%)', options: ['C0G/NP0 (±30ppm/°C)', 'X7R (±15%)', 'X5R (±15%)', 'Y5V (+22%/-82%)', 'Z5U (+22%/-56%)', '±5%', '±10%', '±20%'] },
            tempRange: { type: 'select', label: 'Operating Temperature', default: '-55~+105°C', options: ['-25~+85°C', '-40~+85°C', '-40~+105°C', '-55~+85°C', '-55~+105°C', '-55~+125°C', '-55~+150°C'] },
            maxOperatingTemp: { type: 'select', label: 'Max Operating Temp', default: '105°C', options: ['70°C', '85°C', '105°C', '125°C', '150°C', '200°C'] },
            tempRiseRipple: { type: 'text', label: 'Temp Rise by Ripple', default: '5°C max', unit: '°C' },

            // Physical & Construction
            type: { type: 'select', label: 'Capacitor Type', default: 'Aluminum Electrolytic', options: ['Ceramic (MLCC)', 'Aluminum Electrolytic', 'Tantalum', 'Tantalum Polymer', 'Film - Polyester (PET)', 'Film - Polypropylene (PP)', 'Film - Polycarbonate (PC)', 'Mica', 'Supercapacitor/EDLC', 'Polymer Aluminum', 'Variable/Trimmer'] },
            dielectric: { type: 'select', label: 'Dielectric Material', default: 'Aluminum Oxide', options: ['C0G/NP0 Ceramic', 'X7R Ceramic', 'X5R Ceramic', 'Y5V Ceramic', 'Z5U Ceramic', 'Aluminum Oxide', 'Tantalum', 'Polyester (PET)', 'Polypropylene (PP)', 'Polycarbonate (PC)', 'Paper'] },
            polarized: { type: 'select', label: 'Polarity', default: 'Polarized', options: ['Non-Polarized', 'Polarized (+/-)', 'Bipolar'] },
            package: { type: 'select', label: 'Package/Case Size', default: '6.3×7.7mm Radial', options: ['0201', '0402', '0603', '0805', '1206', '1210', '1812', '2220', '4×5.8mm', '5×11mm', '6.3×7.7mm Radial', '8×10mm', '10×12.5mm', '12.5×20mm', '16×25mm', '18×35mm', 'Axial', 'Snap-In'] },
            leadSpacing: { type: 'select', label: 'Lead Spacing (Pitch)', default: '2.5mm', options: ['1.0mm', '2.0mm', '2.5mm', '5.0mm', '7.5mm', '10mm', 'N/A (SMD)'] },
            mountingType: { type: 'select', label: 'Mounting Type', default: 'Radial Through-Hole', options: ['SMD', 'Radial Through-Hole', 'Axial Through-Hole', 'Snap-In', 'Screw Terminal', 'Chassis Mount'] },
            dimensions: { type: 'text', label: 'Body Dimensions', default: '6.3×7.7mm', unit: 'mm' },

            // Color Coding & Display
            bodyColor: { type: 'select', label: 'Body Color', default: 'Black', options: ['Black', 'Blue', 'Gray', 'Brown', 'Yellow', 'Green', 'Red', 'White', 'Silver'] },
            sleeveColor: { type: 'select', label: 'Sleeve Color', default: 'Blue', options: ['Blue', 'Black', 'Brown', 'Green', 'Yellow', 'None'] },
            displayColor: { type: 'color', label: 'Symbol Display Color', default: '#4A4A4A', unit: '' },
            displayThickness: { type: 'select', label: 'Line Thickness', default: '2px', options: ['1px', '2px', '3px', '4px', '5px', '6px'] },
            showValue: { type: 'select', label: 'Show Value on Symbol', default: 'Yes', options: ['Yes', 'No'] },
            showDesignator: { type: 'select', label: 'Show Designator', default: 'Yes', options: ['Yes', 'No'] },
            showPolarity: { type: 'select', label: 'Show Polarity Mark', default: 'Yes', options: ['Yes', 'No'] },

            // Lifetime & Reliability
            lifeTime: { type: 'select', label: 'Rated Life @ Max Temp', default: '2000h @ 105°C', options: ['1000h', '2000h', '3000h', '5000h', '10000h', '20000h'] },
            loadLife: { type: 'text', label: 'Load Life Test', default: '2000h @ 105°C', unit: '' },
            enduranceSpec: { type: 'text', label: 'Endurance Spec', default: 'ΔC/C ≤±20%', unit: '' },
            leakageCurrent: { type: 'text', label: 'Max Leakage Current', default: '3µA or 0.01CV', unit: 'A' },

            // Safety & Standards
            standard: { type: 'select', label: 'Standard Compliance', default: 'IEC 60384', options: ['IEC 60384', 'JIS C 5101', 'MIL-PRF-39006', 'MIL-C-39003', 'EIA-198', 'AEC-Q200', 'UL 810', 'UL 1414', 'RoHS 2', 'REACH'] },
            safetyRating: { type: 'select', label: 'Safety Rating (X/Y)', default: 'None', options: ['None', 'Class X1 (≤4kV)', 'Class X2 (≤2.5kV)', 'Class X3 (≤1.2kV)', 'Class Y1 (≤8kV)', 'Class Y2 (≤5kV)', 'Class Y3', 'Class Y4'] },
            flamRetardant: { type: 'select', label: 'Flame Retardant', default: 'UL94 V-0', options: ['None', 'UL94 V-0', 'UL94 V-1', 'UL94 V-2', 'UL94 HB'] }
        },
        defaultValue: '100μF',
        description: 'Capacitor'
    },

    INDUCTOR: {
        label: 'Inductor',
        category: 'Basic Components',
        w: 80,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: 'T' },
            { x: 80, y: 30, type: 'T' }
        ],
        properties: {
            // Identification
            componentName: { type: 'text', label: 'Component Name', default: 'L1', unit: '' },
            designator: { type: 'text', label: 'Reference Designator', default: 'L1', unit: '' },
            description: { type: 'text', label: 'Description', default: 'Inductor 100mH 1.5A', unit: '' },

            // Electrical Properties
            value: { type: 'text', label: 'Inductance', default: '100mH', unit: 'H' },
            tolerance: { type: 'select', label: 'Tolerance', default: '±10%', options: ['±1%', '±2%', '±5%', '±10%', '±20%', '±30%', '-20%/+50%'] },
            dcr: { type: 'text', label: 'DC Resistance (DCR)', default: '0.5Ω', unit: 'Ω' },
            ratedCurrent: { type: 'select', label: 'Rated Current (Idc)', default: '1.5A', options: ['0.1A', '0.2A', '0.5A', '1A', '1.5A', '2A', '3A', '5A', '10A', '20A', '50A'] },
            satCurrent: { type: 'select', label: 'Saturation Current (Isat)', default: '2A', options: ['0.15A', '0.3A', '0.75A', '1.5A', '2A', '3A', '4A', '6A', '12A', '25A', '60A'] },
            maxVoltage: { type: 'text', label: 'Max Voltage', default: '100V', unit: 'V' },

            // Frequency Response
            qFactor: { type: 'text', label: 'Quality Factor (Q)', default: '40', unit: '' },
            qFrequency: { type: 'select', label: 'Q @ Frequency', default: '100kHz', options: ['1kHz', '10kHz', '100kHz', '1MHz', '10MHz'] },
            srf: { type: 'text', label: 'Self Resonant Freq (SRF)', default: '10MHz', unit: 'Hz' },
            maxFrequency: { type: 'select', label: 'Max Operating Freq', default: '1MHz', options: ['50Hz', '1kHz', '10kHz', '100kHz', '500kHz', '1MHz', '10MHz', '100MHz'] },

            // Magnetic Properties
            coreMaterial: { type: 'select', label: 'Core Material', default: 'Ferrite (NiZn)', options: ['Air Core', 'Iron Powder', 'Ferrite (NiZn)', 'Ferrite (MnZn)', 'Iron Core (Laminated)', 'Amorphous', 'Nanocrystalline', 'MPP (Molypermalloy)', 'Sendust', 'High Flux'] },
            permeability: { type: 'text', label: 'Core Permeability (μr)', default: '125', unit: '' },
            alValue: { type: 'text', label: 'AL Value', default: '250nH/N²', unit: 'nH/N²' },
            shielded: { type: 'select', label: 'Magnetic Shielding', default: 'Semi-Shielded', options: ['Unshielded', 'Semi-Shielded', 'Fully Shielded'] },

            // Temperature Characteristics
            tempCoeff: { type: 'text', label: 'Temp. Coefficient', default: '+150ppm/°C', unit: 'ppm/°C' },
            curieTemp: { type: 'text', label: 'Curie Temperature', default: '240°C', unit: '°C' },
            tempRange: { type: 'select', label: 'Operating Temp', default: '-40~+125°C', options: ['-25~+85°C', '-40~+85°C', '-40~+105°C', '-40~+125°C', '-40~+155°C', '-55~+155°C'] },
            maxOperatingTemp: { type: 'select', label: 'Max Temp', default: '125°C', options: ['85°C', '105°C', '125°C', '155°C', '200°C'] },
            thermalResistance: { type: 'text', label: 'Thermal Resistance', default: '25°C/W', unit: '°C/W' },

            // Physical & Construction
            package: { type: 'select', label: 'Package/Form Factor', default: 'Radial Leaded', options: ['0402', '0603', '0805', '1008', '1206', '1210', '1812', 'Radial Leaded', 'Axial Leaded', 'Toroid', 'Drum Core', 'E-Core', 'Bobbin', 'SMD Molded', 'Power Inductor'] },
            dimensions: { type: 'text', label: 'Dimensions', default: '8×8×6mm', unit: 'mm' },
            mountingType: { type: 'select', label: 'Mounting Type', default: 'Through-Hole', options: ['SMD', 'Through-Hole Radial', 'Through-Hole Axial', 'Chassis Mount'] },

            // Color Coding & Display
            bodyColor: { type: 'select', label: 'Body Color', default: 'Black', options: ['Black', 'Gray', 'Blue', 'Green', 'Brown', 'Beige'] },
            displayColor: { type: 'color', label: 'Display Color', default: '#2F4F4F', unit: '' },
            displayThickness: { type: 'select', label: 'Symbol Thickness', default: '3px', options: ['1px', '2px', '3px', '4px', '5px'] },
            showValue: { type: 'select', label: 'Show Value', default: 'Yes', options: ['Yes', 'No'] },
            showDesignator: { type: 'select', label: 'Show Designator', default: 'Yes', options: ['Yes', 'No'] },

            // Performance
            inductanceDrop: { type: 'text', label: 'Inductance Drop @ Isat', default: '30%', unit: '%' },

            // Standards
            standard: { type: 'select', label: 'Standard', default: 'IEC 60938', options: ['IEC 60938', 'MIL-PRF-15305', 'AEC-Q200', 'RoHS Compliant'] }
        },
        defaultValue: '100mH',
        description: 'Inductor'
    },

    POTENTIOMETER: {
        label: 'Potentiometer',
        category: 'Basic Components',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'T1' },
            { x: 80, y: 40, type: 'T2' },
            { x: 40, y: 80, type: 'Wiper' }
        ],
        properties: {
            value: { type: 'text', label: 'Resistance', default: '10kΩ', unit: 'Ω' },
            taper: { type: 'select', label: 'Taper', default: 'Linear', options: ['Linear (B)', 'Logarithmic (A)', 'Reverse Log (C)', 'Anti-Log'] },
            tolerance: { type: 'select', label: 'Tolerance', default: '20%', options: ['10%', '20%', '30%'] },
            power: { type: 'select', label: 'Power Rating', default: '0.5W', options: ['0.1W', '0.25W', '0.5W', '1W', '2W'] },
            rotations: { type: 'select', label: 'Rotations', default: 'Single Turn', options: ['Single Turn', 'Multi-Turn (10T)', 'Multi-Turn (25T)'] },
            linearity: { type: 'text', label: 'Linearity', default: '5%', unit: '%' },
            shaft: { type: 'select', label: 'Shaft Type', default: 'Knurled', options: ['Knurled', 'Slotted', 'Round'] },
            mounting: { type: 'select', label: 'Mounting', default: 'Panel', options: ['Panel', 'PCB', 'Trimmer'] }
        },
        defaultValue: '10kΩ',
        description: 'Variable resistor'
    },

    THERMISTOR: {
        label: 'Thermistor',
        category: 'Basic Components',
        w: 80,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'T1' },
            { x: 80, y: 20, type: 'T2' }
        ],
        properties: {
            resistance: { type: 'text', label: 'R @ 25°C', default: '10kΩ', unit: 'Ω' },
            type: { type: 'select', label: 'Type', default: 'NTC', options: ['NTC', 'PTC'] },
            beta: { type: 'text', label: 'Beta Value', default: '3950', unit: 'K' },
            tolerance: { type: 'select', label: 'Tolerance', default: '5%', options: ['1%', '2%', '5%', '10%'] },
            betaTolerance: { type: 'select', label: 'Beta Tolerance', default: '1%', options: ['0.5%', '1%', '2%'] },
            dissipation: { type: 'text', label: 'Dissipation Const', default: '2mW/°C', unit: 'mW/°C' },
            thermalTime: { type: 'text', label: 'Thermal Time Const', default: '10s', unit: 's' },
            maxPower: { type: 'text', label: 'Max Power', default: '100mW', unit: 'mW' },
            tempRange: { type: 'text', label: 'Temp. Range', default: '-55~125°C', unit: '°C' },
            package: { type: 'select', label: 'Package', default: '0805', options: ['0603', '0805', '1206', 'DO-35', 'Radial', 'Bead'] }
        },
        defaultValue: '10kΩ NTC',
        description: 'Temperature-sensitive resistor'
    },

    CAPACITOR_POLARIZED: {
        label: 'Polarized Capacitor',
        category: 'Basic Components',
        w: 60,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: '+' },
            { x: 60, y: 20, type: '-' }
        ],
        properties: {
            capacitance: { type: 'text', label: 'Capacitance', default: '100µF', unit: 'F' },
            tolerance: { type: 'select', label: 'Tolerance', default: '20%', options: ['10%', '20%', '-20/+80%'] },
            voltage: { type: 'select', label: 'Voltage Rating', default: '25V', options: ['6.3V', '10V', '16V', '25V', '35V', '50V', '63V', '100V', '250V', '400V', '450V'] },
            type: { type: 'select', label: 'Type', default: 'Aluminum', options: ['Aluminum', 'Tantalum', 'Polymer', 'Hybrid'] },
            esr: { type: 'text', label: 'ESR @ 100kHz', default: '50mΩ', unit: 'Ω' },
            rippleCurrent: { type: 'text', label: 'Ripple Current', default: '1.2A', unit: 'A' },
            lifetime: { type: 'text', label: 'Lifetime @ 105°C', default: '2000h', unit: 'hrs' },
            leakage: { type: 'text', label: 'Leakage Current', default: '3µA', unit: 'A' },
            tempRange: { type: 'text', label: 'Temp. Range', default: '-40~105°C', unit: '°C' },
            package: { type: 'select', label: 'Package', default: 'Radial', options: ['Radial', 'Axial', 'SMD'] }
        },
        defaultValue: '100µF/25V',
        description: 'Electrolytic capacitor'
    },

    VARIABLE_INDUCTOR: {
        label: 'Variable Inductor',
        category: 'Basic Components',
        w: 100,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'T1' },
            { x: 100, y: 20, type: 'T2' }
        ],
        properties: {
            inductanceRange: {
                type: 'select', label: 'Inductance Range', default: '10-100µH',
                options: ['1-10µH', '10-100µH', '100-1000µH', '1-10mH', '10-100mH'], unit: ''
            },
            adjustmentType: {
                type: 'select', label: 'Adjustment Type', default: 'Ferrite Core',
                options: ['Ferrite Core', 'Powdered Iron', 'Air Core Variable', 'Roller Inductor'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '1A',
                options: ['100mA', '500mA', '1A', '2A', '5A', '10A'], unit: ''
            },
            qualityFactor: {
                type: 'select', label: 'Quality Factor (Q)', default: '50',
                options: ['20', '50', '100', '200', '500'], unit: ''
            },
            tolerance: {
                type: 'select', label: 'Tolerance', default: '±10%',
                options: ['±5%', '±10%', '±20%'], unit: ''
            },
            temperatureCoefficient: {
                type: 'select', label: 'Temp Coefficient', default: '100 ppm/°C',
                options: ['50 ppm/°C', '100 ppm/°C', '200 ppm/°C'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'RF Tuning',
                options: ['RF Tuning', 'Filter Adjustment', 'Impedance Matching', 'Oscillator'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'PCB',
                options: ['PCB', 'Chassis Mount', 'Through-Hole'], unit: ''
            }
        },
        defaultValue: '10-100µH',
        description: 'Adjustable inductor'
    },

    // ==================== SEMICONDUCTORS ====================
    DIODE: {
        label: 'Diode',
        category: 'Semiconductors',
        w: 60,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'A' },
            { x: 60, y: 20, type: 'K' }
        ],
        properties: {
            // Identification
            componentName: { type: 'text', label: 'Component Name', default: 'D1', unit: '' },
            designator: { type: 'text', label: 'Reference Designator', default: 'D1', unit: '' },
            model: { type: 'text', label: 'Part Number/Model', default: '1N4148', unit: '' },
            manufacturer: { type: 'text', label: 'Manufacturer', default: 'Generic', unit: '' },
            description: { type: 'text', label: 'Description', default: 'Signal Diode 1N4148 100V 200mA', unit: '' },

            // Diode Type
            type: { type: 'select', label: 'Diode Type', default: 'Signal/Small Signal', options: ['Signal/Small Signal', 'Rectifier', 'Schottky', 'Fast Recovery', 'Ultra-Fast', 'Zener', 'TVS', 'Switching'] },

            // Forward Characteristics
            vf: { type: 'text', label: 'Forward Voltage @ If', default: '0.7V @ 10mA', unit: 'V' },
            vfMax: { type: 'text', label: 'Max Forward Voltage', default: '1.0V', unit: 'V' },
            if: { type: 'text', label: 'Forward Current (Continuous)', default: '200mA', unit: 'A' },
            ifMax: { type: 'text', label: 'Max Forward Current (Avg)', default: '300mA', unit: 'A' },
            ifsm: { type: 'text', label: 'Surge Current (Non-Rep)', default: '2A', unit: 'A' },

            // Reverse Characteristics
            vrrm: { type: 'select', label: 'Peak Reverse Voltage', default: '100V', options: ['30V', '50V', '75V', '100V', '200V', '400V', '600V', '800V', '1000V'] },
            vr: { type: 'text', label: 'Working Reverse Voltage', default: '75V', unit: 'V' },
            ir: { type: 'text', label: 'Reverse Leakage Current', default: '25nA @ 75V', unit: 'A' },

            // Switching Characteristics
            trr: { type: 'text', label: 'Reverse Recovery Time', default: '4ns', unit: 's' },
            cd: { type: 'text', label: 'Junction Capacitance', default: '4pF @ 0V', unit: 'F' },

            // Power & Thermal
            powerMax: { type: 'select', label: 'Max Power Dissipation', default: '500mW', options: ['150mW', '250mW', '500mW', '1W', '1.5W', '3W', '5W', '10W'] },
            tj: { type: 'text', label: 'Junction Temperature', default: '175°C', unit: '°C' },
            tempRange: { type: 'select', label: 'Operating Temp Range', default: '-65~+175°C', options: ['-40~+85°C', '-55~+125°C', '-55~+150°C', '-65~+175°C', '-65~+200°C'] },
            rthJA: { type: 'text', label: 'Thermal Resistance θJA', default: '300°C/W', unit: '°C/W' },
            rthJL: { type: 'text', label: 'Thermal Resistance θJL', default: '50°C/W', unit: '°C/W' },

            // Physical & Package
            package: { type: 'select', label: 'Package Type', default: 'DO-35 (Axial)', options: ['DO-15', 'DO-35 (Axial)', 'DO-41 (Axial)', 'DO-201AD', 'SOD-123', 'SOD-323', 'SOT-23', 'SOT-323', 'SMB/DO-214AA', 'SMC/DO-214AB', 'SMA/DO-214AC'] },
            mountingType: { type: 'select', label: 'Mounting', default: 'Through-Hole', options: ['SMD', 'Through-Hole Axial'] },
            dimensions: { type: 'text', label: 'Body Dimensions', default: '2.0×1.3mm', unit: 'mm' },

            // Display Properties
            bodyColor: { type: 'select', label: 'Body Color', default: 'Black', options: ['Black', 'Glass/Clear', 'Red Band', 'Blue', 'Green'] },
            cathodeMarking: { type: 'select', label: 'Cathode Marking', default: 'Band', options: ['Band', 'Dot', 'Chamfer', 'No Mark'] },
            displayColor: { type: 'color', label: 'Symbol Display Color', default: '#333333', unit: '' },
            displayThickness: { type: 'select', label: 'Line Thickness', default: '2px', options: ['1px', '2px', '3px', '4px', '5px'] },
            showValue: { type: 'select', label: 'Show Part Number', default: 'Yes', options: ['Yes', 'No'] },
            showDesignator: { type: 'select', label: 'Show Designator', default: 'Yes', options: ['Yes', 'No'] },
            showPolarity: { type: 'select', label: 'Show Polarity Mark', default: 'Yes', options: ['Yes', 'No'] },

            // Standards & Quality
            standard: { type: 'select', label: 'Standard', default: 'JEDEC', options: ['JEDEC', 'IEC 60747', 'MIL-PRF-19500', 'AEC-Q101', 'RoHS'] }
        },
        defaultValue: '1N4148',
        description: 'Diode'
    },

    LED: {
        label: 'LED',
        category: 'Semiconductors',
        w: 60,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'A' },
            { x: 60, y: 20, type: 'K' }
        ],
        properties: {
            // Identification
            componentName: { type: 'text', label: 'Component Name', default: 'LED1', unit: '' },
            designator: { type: 'text', label: 'Reference Designator', default: 'LED1', unit: '' },
            model: { type: 'text', label: 'Part Number/Model', default: 'Generic Red LED', unit: '' },
            description: { type: 'text', label: 'Description', default: 'LED Red 5mm 20mA 625nm', unit: '' },

            // Optical Characteristics
            color: { type: 'select', label: 'LED Color', default: 'Red', options: ['Red', 'Green', 'Blue', 'Yellow', 'Amber', 'Orange', 'White (Warm)', 'White (Cool)', 'White (Natural)', 'UV', 'Infrared', 'RGB (Multi-Color)', 'Bi-Color'] },
            wavelength: { type: 'text', label: 'Peak Wavelength λp', default: '625nm (Red)', unit: 'nm' },
            wavelengthDominant: { type: 'text', label: 'Dominant Wavelength λd', default: '620nm', unit: 'nm' },
            luminousIntensity: { type: 'text', label: 'Luminous Intensity Iv', default: '20mcd @ 20mA', unit: 'mcd' },
            luminousFlux: { type: 'text', label: 'Luminous Flux', default: '0.5lm', unit: 'lm' },
            viewingAngle: { type: 'select', label: 'Viewing Angle (2θ½)', default: '120°', options: ['15°', '30°', '60°', '90°', '120°', '140°', '160°'] },

            // Electrical Forward Characteristics
            vf: { type: 'text', label: 'Forward Voltage Vf', default: '2.0V @ 20mA', unit: 'V' },
            vfTypical: { type: 'select', label: 'Typical Vf Range', default: '1.8-2.2V (Red)', options: ['1.8-2.2V (Red)', '2.0-2.5V (Yellow)', '2.8-3.6V (Green)', '2.8-3.8V (Blue)', '2.8-3.8V (White)', '1.2-1.6V (IR)'] },
            ifNominal: { type: 'select', label: 'Nominal Forward Current If', default: '20mA', options: ['2mA', '5mA', '10mA', '20mA', '30mA', '50mA', '100mA', '150mA', '350mA', '700mA', '1A', '3A'] },
            ifMax: { type: 'text', label: 'Max Continuous Current', default: '30mA', unit: 'A' },
            ifPeak: { type: 'text', label: 'Peak Forward Current', default: '100mA', unit: 'A' },

            // Reverse Characteristics
            vr: { type: 'text', label: 'Max Reverse Voltage Vr', default: '5V', unit: 'V' },

            // Power & Thermal
            powerMax: { type: 'select', label: 'Max Power Dissipation', default: '100mW', options: ['60mW', '75mW', '100mW', '120mW', '150mW', '500mW', '1W', '3W', '5W', '10W'] },
            tj: { type: 'text', label: 'Max Junction Temp', default: '110°C', unit: '°C' },
            tempRange: { type: 'select', label: 'Operating Temperature', default: '-40~+85°C', options: ['-20~+70°C', '-40~+85°C', '-40~+100°C', '-55~+100°C'] },
            rthJL: { type: 'text', label: 'Thermal Resistance θJL', default: '300°C/W', unit: '°C/W' },

            // Response Time
            responseTime: { type: 'text', label: 'Response Time (Rise/Fall)', default: '100ns', unit: 's' },

            // Physical & Package
            package: { type: 'select', label: 'Package Type', default: '5mm Through-Hole', options: ['2mm Round', '3mm Round', '5mm Round', '8mm Round', '10mm Round', '0603 (1608)', '0805 (2012)', '1206 (3216)', 'PLCC-2', 'PLCC-4', 'SMD 3528', 'SMD 5050', 'High Power', 'COB'] },
            lensType: { type: 'select', label: 'Lens Type', default: 'Diffused', options: ['Clear', 'Diffused', 'Water Clear', 'Frosted', 'Colored'] },
            lensColor: { type: 'select', label: 'Lens Color', default: 'Red', options: ['Clear', 'Red', 'Green', 'Blue', 'Yellow', 'Amber', 'White'] },
            mountingType: { type: 'select', label: 'Mounting', default: 'Through-Hole', options: ['SMD', 'Through-Hole', 'Panel Mount'] },
            dimensions: { type: 'text', label: 'Body Dimensions', default: '5mm dia × 8.6mm height', unit: 'mm' },
            leadLength: { type: 'text', label: 'Lead Length', default: '25mm', unit: 'mm' },

            // Display Properties
            bodyColor: { type: 'select', label: 'Body/Epoxy Color', default: 'Red Tinted', options: ['Clear', 'Red Tinted', 'Green Tinted', 'Blue Tinted', 'Yellow Tinted', 'White Diffused', 'Black'] },
            displayColor: { type: 'color', label: 'Symbol Display Color', default: '#FF0000', unit: '' },
            displayThickness: { type: 'select', label: 'Line Thickness', default: '2px', options: ['1px', '2px', '3px', '4px', '5px'] },
            emitLight: { type: 'select', label: 'Show Light Emission', default: 'Yes', options: ['Yes', 'No'] },
            showValue: { type: 'select', label: 'Show Color/Model', default: 'Yes', options: ['Yes', 'No'] },
            showDesignator: { type: 'select', label: 'Show Designator', default: 'Yes', options: ['Yes', 'No'] },
            showPolarity: { type: 'select', label: 'Show Polarity Mark', default: 'Yes', options: ['Yes', 'No'] },

            // Standards
            standard: { type: 'select', label: 'Standard', default: 'IEC 60747-5', options: ['IEC 60747-5', 'ANSI C78.377', 'RoHS', 'Energy Star'] }
        },
        defaultValue: 'Red',
        description: 'LED'
    },

    ZENER: {
        label: 'Zener Diode',
        category: 'Semiconductors',
        w: 60,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'A' },
            { x: 60, y: 20, type: 'K' }
        ],
        properties: {
            voltage: { type: 'select', label: 'Zener Voltage', default: '5.1V', options: ['2.4V', '3.3V', '3.9V', '4.7V', '5.1V', '5.6V', '6.2V', '6.8V', '7.5V', '9.1V', '10V', '12V', '15V', '18V', '24V'] },
            tolerance: { type: 'select', label: 'Tolerance', default: '5%', options: ['2%', '5%', '10%'] },
            power: { type: 'select', label: 'Power Rating', default: '500mW', options: ['250mW', '500mW', '1W', '1.3W', '5W'] },
            impedance: { type: 'text', label: 'Impedance @ Iz', default: '10Ω', unit: 'Ω' },
            izTest: { type: 'text', label: 'Test Current', default: '5mA', unit: 'A' },
            tempCoeff: { type: 'text', label: 'Temp Coeff', default: '2mV/°C', unit: 'mV/°C' },
            package: { type: 'select', label: 'Package', default: 'DO-35', options: ['DO-35', 'DO-41', 'SOD-123', 'SOT-23', 'SMB'] }
        },
        defaultValue: '5.1V',
        description: 'Zener diode'
    },

    TRANSISTOR_NPN: {
        label: 'NPN Transistor',
        category: 'Semiconductors',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'B' },
            { x: 80, y: 20, type: 'C' },
            { x: 80, y: 60, type: 'E' }
        ],
        properties: {
            model: { type: 'text', label: 'Model', default: '2N2222' },
            vceo: { type: 'text', label: 'VCEO Max', default: '40V', unit: 'V' },
            vcbo: { type: 'text', label: 'VCBO Max', default: '75V', unit: 'V' },
            icMax: { type: 'text', label: 'Collector Current', default: '800mA', unit: 'A' },
            hfe: { type: 'text', label: 'hFE (Gain)', default: '100-300', unit: '' },
            ftTransition: { type: 'text', label: 'Transition Freq', default: '300MHz', unit: 'Hz' },
            powerMax: { type: 'text', label: 'Max Power', default: '500mW', unit: 'W' },
            vbeOn: { type: 'text', label: 'VBE(on)', default: '0.7V', unit: 'V' },
            vceSat: { type: 'text', label: 'VCE(sat)', default: '0.3V', unit: 'V' },
            rthJC: { type: 'text', label: 'Thermal R (J-C)', default: '83°C/W', unit: '°C/W' },
            package: { type: 'select', label: 'Package', default: 'TO-92', options: ['TO-92', 'TO-18', 'TO-220', 'TO-39', 'SOT-23', 'SOT-89'] }
        },
        defaultValue: '2N2222',
        description: 'NPN transistor'
    },

    TRANSISTOR_PNP: {
        label: 'PNP Transistor',
        category: 'Semiconductors',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'B' },
            { x: 80, y: 20, type: 'E' },
            { x: 80, y: 60, type: 'C' }
        ],
        properties: {
            model: { type: 'text', label: 'Model', default: '2N2907' },
            vceo: { type: 'text', label: 'VCEO Max', default: '-40V', unit: 'V' },
            vcbo: { type: 'text', label: 'VCBO Max', default: '-60V', unit: 'V' },
            icMax: { type: 'text', label: 'Collector Current', default: '-600mA', unit: 'A' },
            hfe: { type: 'text', label: 'hFE (Gain)', default: '100-300', unit: '' },
            ftTransition: { type: 'text', label: 'Transition Freq', default: '200MHz', unit: 'Hz' },
            powerMax: { type: 'text', label: 'Max Power', default: '400mW', unit: 'W' },
            vbeOn: { type: 'text', label: 'VEB(on)', default: '-0.7V', unit: 'V' },
            vceSat: { type: 'text', label: 'VEC(sat)', default: '-0.3V', unit: 'V' },
            rthJC: { type: 'text', label: 'Thermal R (J-C)', default: '150°C/W', unit: '°C/W' },
            package: { type: 'select', label: 'Package', default: 'TO-92', options: ['TO-92', 'TO-18', 'TO-220', 'TO-39', 'SOT-23', 'SOT-89'] }
        },
        defaultValue: '2N2907',
        description: 'PNP transistor'
    },

    MOSFET_N: {
        label: 'N-MOSFET',
        category: 'Semiconductors',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'G' },
            { x: 80, y: 20, type: 'D' },
            { x: 80, y: 60, type: 'S' }
        ],
        properties: {
            model: { type: 'text', label: 'Model', default: 'IRF540' },
            vdss: { type: 'text', label: 'VDS Max', default: '100V', unit: 'V' },
            idMax: { type: 'text', label: 'Drain Current', default: '28A', unit: 'A' },
            idPulsed: { type: 'text', label: 'ID Pulsed', default: '110A', unit: 'A' },
            rdsOn: { type: 'text', label: 'RDS(on)', default: '77mΩ', unit: 'Ω' },
            vgsth: { type: 'text', label: 'VGS(th)', default: '2-4V', unit: 'V' },
            vgsMax: { type: 'text', label: 'VGS Max', default: '±20V', unit: 'V' },
            qg: { type: 'text', label: 'Gate Charge', default: '71nC', unit: 'C' },
            tdOn: { type: 'text', label: 'Turn-on Delay', default: '12ns', unit: 's' },
            tdOff: { type: 'text', label: 'Turn-off Delay', default: '50ns', unit: 's' },
            ciss: { type: 'text', label: 'Input Capacitance', default: '1700pF', unit: 'F' },
            powerMax: { type: 'text', label: 'Max Power', default: '125W', unit: 'W' },
            rthJC: { type: 'text', label: 'Thermal R (J-C)', default: '1.0°C/W', unit: '°C/W' },
            package: { type: 'select', label: 'Package', default: 'TO-220', options: ['TO-220', 'TO-247', 'TO-252', 'D2PAK', 'SOT-23', 'SO-8'] }
        },
        defaultValue: 'IRF540',
        description: 'N-Channel MOSFET'
    },

    MOSFET_P: {
        label: 'P-MOSFET',
        category: 'Semiconductors',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'G' },
            { x: 80, y: 20, type: 'S' },
            { x: 80, y: 60, type: 'D' }
        ],
        properties: {
            model: { type: 'text', label: 'Model', default: 'IRF9540' },
            vdss: { type: 'text', label: 'VDS Max', default: '-100V', unit: 'V' },
            idMax: { type: 'text', label: 'Drain Current', default: '-23A', unit: 'A' },
            idPulsed: { type: 'text', label: 'ID Pulsed', default: '-92A', unit: 'A' },
            rdsOn: { type: 'text', label: 'RDS(on)', default: '117mΩ', unit: 'Ω' },
            vgsth: { type: 'text', label: 'VGS(th)', default: '-2~-4V', unit: 'V' },
            vgsMax: { type: 'text', label: 'VGS Max', default: '±20V', unit: 'V' },
            qg: { type: 'text', label: 'Gate Charge', default: '86nC', unit: 'C' },
            tdOn: { type: 'text', label: 'Turn-on Delay', default: '15ns', unit: 's' },
            tdOff: { type: 'text', label: 'Turn-off Delay', default: '60ns', unit: 's' },
            ciss: { type: 'text', label: 'Input Capacitance', default: '2100pF', unit: 'F' },
            powerMax: { type: 'text', label: 'Max Power', default: '140W', unit: 'W' },
            rthJC: { type: 'text', label: 'Thermal R (J-C)', default: '0.89°C/W', unit: '°C/W' },
            package: { type: 'select', label: 'Package', default: 'TO-220', options: ['TO-220', 'TO-247', 'TO-252', 'D2PAK', 'SOT-23', 'SO-8'] }
        },
        defaultValue: 'IRF9540',
        description: 'P-Channel MOSFET'
    },

    // ==================== ICs & ACTIVE ====================
    OPAMP: {
        label: 'Op-Amp',
        category: 'ICs & Active',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 25, type: '+' },
            { x: 0, y: 55, type: '-' },
            { x: 80, y: 40, type: 'OUT' }
        ],
        properties: {
            model: { type: 'text', label: 'Model', default: 'LM358' },
            type: { type: 'select', label: 'Type', default: 'General Purpose', options: ['General Purpose', 'Low Noise', 'High Speed', 'Precision', 'Power', 'Instrumentation'] },
            supplyVoltage: { type: 'text', label: 'Supply Voltage', default: '±15V', unit: 'V' },
            gbw: { type: 'text', label: 'Gain-Bandwidth', default: '1MHz', unit: 'Hz' },
            slewRate: { type: 'text', label: 'Slew Rate', default: '0.5V/µs', unit: 'V/µs' },
            inputOffset: { type: 'text', label: 'Input Offset Voltage', default: '3mV', unit: 'V' },
            inputBias: { type: 'text', label: 'Input Bias Current', default: '45nA', unit: 'A' },
            inputImpedance: { type: 'text', label: 'Input Impedance', default: '10MΩ', unit: 'Ω' },
            cmrr: { type: 'text', label: 'CMRR', default: '80dB', unit: 'dB' },
            psrr: { type: 'text', label: 'PSRR', default: '100dB', unit: 'dB' },
            outputCurrent: { type: 'text', label: 'Output Current', default: '40mA', unit: 'A' },
            noiseVoltage: { type: 'text', label: 'Input Noise', default: '40nV/√Hz', unit: 'V/√Hz' },
            package: { type: 'select', label: 'Package', default: 'DIP-8', options: ['DIP-8', 'SOIC-8', 'SOT-23-5', 'MSOP-8', 'TSSOP-8'] }
        },
        defaultValue: 'LM358',
        description: 'Operational amplifier'
    },

    '555_TIMER': {
        label: '555 Timer',
        category: 'ICs & Active',
        w: 100,
        h: 100,
        terminals: [
            { x: 0, y: 25, type: 'TRIG' },
            { x: 0, y: 50, type: 'THR' },
            { x: 0, y: 75, type: 'CV' },
            { x: 100, y: 50, type: 'OUT' }
        ],
        properties: {
            mode: { type: 'select', label: 'Mode', default: 'Astable', options: ['Astable', 'Monostable'] }
        },
        defaultValue: 'Astable',
        description: '555 timer IC'
    },

    VOLTAGE_REGULATOR: {
        label: 'Voltage Regulator',
        category: 'ICs & Active',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'IN' },
            { x: 40, y: 80, type: 'GND' },
            { x: 80, y: 40, type: 'OUT' }
        ],
        properties: {
            outputVoltage: {
                type: 'select', label: 'Output Voltage', default: '5V',
                options: ['1.2V', '1.5V', '1.8V', '2.5V', '3.3V', '5V', '6V', '9V', '12V', '15V', '18V', '24V', 'Adjustable'], unit: ''
            },
            regulatorType: {
                type: 'select', label: 'Regulator Type', default: 'Linear (LDO)',
                options: ['Linear (Standard)', 'Linear (LDO)', 'Switching (Buck)', 'Switching (Boost)', 'Switching (Buck-Boost)'], unit: ''
            },
            maxOutputCurrent: {
                type: 'select', label: 'Max Output Current', default: '1A',
                options: ['100mA', '500mA', '1A', '1.5A', '2A', '3A', '5A'], unit: ''
            },
            inputVoltageRange: {
                type: 'select', label: 'Input Voltage Range', default: '7-35V',
                options: ['2.5-6V', '4.5-28V', '7-35V', '8-40V', '4.5-65V'], unit: ''
            },
            dropoutVoltage: {
                type: 'select', label: 'Dropout Voltage', default: '2V',
                options: ['0.1V (LDO)', '0.3V (LDO)', '0.5V (LDO)', '2V (Standard)', '3V (Standard)'], unit: ''
            },
            lineRegulation: {
                type: 'select', label: 'Line Regulation', default: '0.01%/V',
                options: ['0.005%/V', '0.01%/V', '0.1%/V', '1%/V'], unit: ''
            },
            loadRegulation: {
                type: 'select', label: 'Load Regulation', default: '0.5%',
                options: ['0.1%', '0.5%', '1%', '2%'], unit: ''
            },
            efficiency: {
                type: 'select', label: 'Efficiency', default: '60%',
                options: ['50-60% (Linear)', '70-80% (Linear LDO)', '85-95% (Switching)'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'TO-220',
                options: ['TO-92', 'TO-220', 'TO-263', 'SOT-23', 'SOIC-8', 'DIP-8'], unit: ''
            },
            protection: {
                type: 'select', label: 'Protection Features', default: 'Thermal + Overcurrent',
                options: ['None', 'Thermal Only', 'Overcurrent Only', 'Thermal + Overcurrent', 'Full (Thermal/OC/Reverse)'], unit: ''
            }
        },
        defaultValue: '7805',
        description: 'Voltage regulator'
    },

    LOGIC_GATE_AND: {
        label: 'AND Gate',
        category: 'ICs & Active',
        w: 80,
        h: 60,
        terminals: [
            { x: 0, y: 20, type: 'A' },
            { x: 0, y: 40, type: 'B' },
            { x: 80, y: 30, type: 'Y' }
        ],
        properties: {
            gateType: {
                type: 'select', label: 'Gate Type', default: 'AND',
                options: ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74LS (TTL)', '74HC (CMOS)', '74HCT (CMOS TTL)', '74AHC', '74LVC (Low Voltage)', '4000B (CMOS)'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (VCC)', default: '5V',
                options: ['3.3V', '5V', '12V', '15V'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4', '8'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '10ns',
                options: ['5ns', '10ns', '15ns', '25ns', '50ns'], unit: ''
            },
            outputCurrent: {
                type: 'select', label: 'Output Current', default: '4mA',
                options: ['0.4mA', '4mA', '8mA', '24mA'], unit: ''
            },
            fanOut: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'DIP-14',
                options: ['DIP-14', 'SOIC-14', 'TSSOP-14'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEEE 91',
                options: ['IEEE 91', 'IEC 60617', 'ANSI Y32.14'], unit: ''
            }
        },
        defaultValue: 'AND',
        description: 'AND logic gate'
    },

    // ==================== SENSORS ====================
    TEMPERATURE_SENSOR: {
        label: 'Temperature Sensor',
        category: 'Sensors',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 25, type: 'VCC' },
            { x: 0, y: 55, type: 'GND' },
            { x: 80, y: 40, type: 'OUT' }
        ],
        properties: {
            sensorType: {
                type: 'select', label: 'Sensor Type', default: 'LM35 (Analog)',
                options: ['LM35 (Analog)', 'LM75 (I2C)', 'DS18B20 (1-Wire)', 'DHT11 (Digital)', 'DHT22 (Digital)', 'BME280 (I2C/SPI)', 'TMP36 (Analog)', 'Thermocouple (K-type)', 'PT100 (RTD)'], unit: ''
            },
            temperatureRange: {
                type: 'select', label: 'Temperature Range', default: '-55 to +150°C',
                options: ['-40 to +125°C', '-55 to +150°C', '0 to +100°C', '-200 to +850°C (Thermocouple)'], unit: ''
            },
            accuracy: {
                type: 'select', label: 'Accuracy', default: '±0.5°C',
                options: ['±0.1°C', '±0.25°C', '±0.5°C', '±1°C', '±2°C'], unit: ''
            },
            resolution: {
                type: 'select', label: 'Resolution', default: '0.1°C',
                options: ['0.0625°C (12-bit)', '0.1°C', '0.5°C', '1°C'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Analog (10mV/°C)',
                options: ['Analog (10mV/°C)', 'Analog (20mV/°C)', 'Digital (I2C)', 'Digital (SPI)', 'Digital (1-Wire)', 'Digital (PWM)', '4-20mA'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage', default: '5V',
                options: ['3.3V', '5V', '12V', '24V', '3-5.5V', '2.7-5.5V'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Response Time', default: '1s',
                options: ['0.1s', '0.5s', '1s', '2s', '5s'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'TO-92',
                options: ['TO-92', 'TO-220', 'SOIC-8', 'DIP-8', 'Probe', 'Surface Mount'], unit: ''
            },
            interface: {
                type: 'select', label: 'Interface', default: 'Analog',
                options: ['Analog', 'I2C', 'SPI', '1-Wire', 'UART', 'Modbus'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'General Purpose',
                options: ['General Purpose', 'HVAC', 'Industrial', 'Medical', 'Automotive'], unit: ''
            }
        },
        defaultValue: 'LM35',
        description: 'Temperature sensor'
    },

    CURRENT_SENSOR: {
        label: 'Current Sensor',
        category: 'Sensors',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'I+' },
            { x: 80, y: 40, type: 'I-' },
            { x: 40, y: 80, type: 'OUT' }
        ],
        properties: {
            sensorType: {
                type: 'select', label: 'Sensor Type', default: 'Hall Effect',
                options: ['Hall Effect', 'Shunt Resistor', 'Current Transformer (CT)', 'Rogowski Coil', 'Fluxgate'], unit: ''
            },
            currentRange: {
                type: 'select', label: 'Current Range', default: '±5A',
                options: ['±1A', '±5A', '±10A', '±20A', '±30A', '±50A', '±100A', '±200A'], unit: ''
            },
            accuracy: {
                type: 'select', label: 'Accuracy', default: '±1.5%',
                options: ['±0.5%', '±1%', '±1.5%', '±2%', '±3%'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Analog Voltage',
                options: ['Analog Voltage', 'Analog Current (4-20mA)', 'Digital (I2C)', 'Digital (SPI)', 'Digital (Modbus)'], unit: ''
            },
            outputVoltage: {
                type: 'select', label: 'Output Voltage', default: '0-5V',
                options: ['0-3.3V', '0-5V', '0-10V', '±2.5V', '±5V'], unit: ''
            },
            bandwidth: {
                type: 'select', label: 'Bandwidth', default: '80kHz',
                options: ['10kHz', '80kHz', '120kHz', '200kHz', '1MHz'], unit: ''
            },
            isolation: {
                type: 'select', label: 'Isolation', default: '2.1kV RMS',
                options: ['Non-Isolated', '2.1kV RMS', '3kV RMS', '5kV RMS'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage', default: '5V',
                options: ['3.3V', '5V', '12V', '15V', '24V'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Response Time', default: '5µs',
                options: ['1µs', '5µs', '50µs', '100µs', '1ms'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'AC/DC Measurement',
                options: ['DC Only', 'AC/DC Measurement', 'Motor Control', 'Power Monitoring', 'Battery Management'], unit: ''
            }
        },
        defaultValue: 'ACS712',
        description: 'Hall effect current sensor'
    },

    LIGHT_SENSOR: {
        label: 'Light Sensor',
        category: 'Sensors',
        w: 60,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: 'T1' },
            { x: 60, y: 30, type: 'T2' }
        ],
        properties: {
            sensorType: {
                type: 'select', label: 'Sensor Type', default: 'LDR (CdS)',
                options: ['LDR (CdS)', 'Photodiode (Si)', 'Phototransistor', 'Photoresistor', 'TSL2561 (I2C)', 'BH1750 (I2C)'], unit: ''
            },
            spectralResponse: {
                type: 'select', label: 'Spectral Response', default: 'Visible (400-700nm)',
                options: ['Visible (400-700nm)', 'Near-IR (700-1100nm)', 'Full Spectrum (300-1100nm)', 'UV (200-400nm)'], unit: ''
            },
            darkResistance: {
                type: 'select', label: 'Dark Resistance', default: '1MΩ',
                options: ['100kΩ', '1MΩ', '10MΩ'], unit: ''
            },
            lightResistance: {
                type: 'select', label: 'Light Resistance (10 lux)', default: '10kΩ',
                options: ['1kΩ', '5kΩ', '10kΩ', '20kΩ'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Response Time', default: '20ms',
                options: ['5ms', '20ms', '50ms', '100ms'], unit: ''
            },
            lightRange: {
                type: 'select', label: 'Light Range', default: '1-10000 lux',
                options: ['1-100 lux', '1-10000 lux', '0.1-100000 lux'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Resistance',
                options: ['Resistance', 'Voltage (Photodiode)', 'Current (Photodiode)', 'Digital (I2C)'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'Through-Hole',
                options: ['Through-Hole', 'SMD', 'TO-18', 'TO-92'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Light Detection',
                options: ['Light Detection', 'Ambient Light Sensing', 'Street Lighting Control', 'Solar Tracker', 'Camera Exposure'], unit: ''
            }
        },
        defaultValue: 'LDR',
        description: 'Light dependent resistor'
    },

    // ==================== DISPLAYS ====================
    LED_INDICATOR: {
        label: 'LED Indicator',
        category: 'Displays',
        w: 40,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: '+' },
            { x: 40, y: 20, type: '-' }
        ],
        properties: {
            color: { type: 'select', label: 'Color', default: 'Red', options: ['Red', 'Green', 'Yellow'] }
        },
        defaultValue: 'Red',
        description: 'LED indicator'
    },

    LAMP: {
        label: 'Lamp',
        category: 'Displays',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: 'T1' },
            { x: 80, y: 40, type: 'T2' }
        ],
        properties: {
            lampType: {
                type: 'select', label: 'Lamp Type', default: 'Incandescent',
                options: ['Incandescent', 'Halogen', 'CFL (Compact Fluorescent)', 'LED', 'Neon', 'Sodium Vapor', 'Metal Halide'], unit: ''
            },
            powerRating: {
                type: 'select', label: 'Power Rating', default: '60W',
                options: ['5W', '10W', '15W', '25W', '40W', '60W', '75W', '100W', '150W', '200W', '250W', '400W', '1000W'], unit: ''
            },
            voltage: {
                type: 'select', label: 'Voltage', default: '230V AC',
                options: ['12V DC', '24V DC', '110V AC', '120V AC', '220V AC', '230V AC', '240V AC'], unit: ''
            },
            luminousFlux: {
                type: 'select', label: 'Luminous Flux', default: '800 lm',
                options: ['400 lm', '600 lm', '800 lm', '1100 lm', '1600 lm', '2600 lm', '10000 lm'], unit: ''
            },
            colorTemperature: {
                type: 'select', label: 'Color Temperature', default: '2700K (Warm White)',
                options: ['2700K (Warm White)', '3000K (Soft White)', '4000K (Cool White)', '5000K (Daylight)', '6500K (Daylight)'], unit: ''
            },
            lifespan: {
                type: 'select', label: 'Lifespan', default: '1000 hrs',
                options: ['750 hrs', '1000 hrs (Incandescent)', '2000 hrs (Halogen)', '8000 hrs (CFL)', '15000 hrs (LED)', '25000 hrs (LED)', '50000 hrs (LED)'], unit: ''
            },
            efficiency: {
                type: 'select', label: 'Efficacy', default: '15 lm/W',
                options: ['10 lm/W (Incandescent)', '15 lm/W (Incandescent)', '20 lm/W (Halogen)', '60 lm/W (CFL)', '100 lm/W (LED)', '150 lm/W (LED)'], unit: ''
            },
            baseType: {
                type: 'select', label: 'Base Type', default: 'E27 (Edison)',
                options: ['E14 (Small Edison)', 'E27 (Edison)', 'E40 (Mogul)', 'GU10', 'MR16', 'G4', 'Bayonet B22'], unit: ''
            },
            dimmable: {
                type: 'select', label: 'Dimmable', default: 'Yes',
                options: ['Yes', 'No'], unit: ''
            }
        },
        defaultValue: '5W',
        description: 'Incandescent lamp'
    },

    BUZZER: {
        label: 'Buzzer',
        category: 'Displays',
        w: 60,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: '+' },
            { x: 60, y: 30, type: '-' }
        ],
        properties: {
            type: { type: 'select', label: 'Type', default: 'Active', options: ['Active', 'Passive'] }
        },
        defaultValue: 'Active',
        description: 'Electronic buzzer'
    },

    // ==================== SWITCHES ====================
    SWITCH: {
        label: 'Switch',
        category: 'Switches',
        w: 80,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'T1' },
            { x: 80, y: 20, type: 'T2' }
        ],
        properties: {
            switchType: {
                type: 'select', label: 'Switch Type', default: 'Toggle',
                options: ['Toggle', 'Rocker', 'Pushbutton', 'Slide', 'Rotary', 'Limit', 'Micro'], unit: ''
            },
            poleConfiguration: {
                type: 'select', label: 'Configuration', default: 'SPST',
                options: ['SPST', 'SPDT', 'DPST', 'DPDT'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '10A @ 250V AC',
                options: ['3A @ 125V AC', '6A @ 250V AC', '10A @ 250V AC', '15A @ 250V AC'], unit: ''
            },
            actuationType: {
                type: 'select', label: 'Actuation', default: 'Maintained',
                options: ['Maintained', 'Momentary (NO)', 'Momentary (NC)'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '50k ops',
                options: ['10k ops', '50k ops', '100k ops', '500k ops'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Panel Mount',
                options: ['Panel Mount', 'PCB', 'Chassis Mount'], unit: ''
            },
            terminalType: {
                type: 'select', label: 'Terminal Type', default: 'Solder',
                options: ['Solder', 'Quick Connect', 'Screw'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'UL 1054',
                options: ['UL 1054', 'IEC 61058'], unit: ''
            }
        },
        defaultValue: 'SPST',
        description: 'Toggle switch'
    },

    SPST_SWITCH: {
        label: 'SPST Switch',
        category: 'Switches',
        w: 80,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'T1' },
            { x: 80, y: 20, type: 'T2' }
        ],
        properties: {
            currentRating: {
                type: 'select', label: 'Current Rating', default: '10A @ 250V AC',
                options: ['1A @ 125V AC', '3A @ 125V AC', '6A @ 250V AC', '10A @ 250V AC', '15A @ 250V AC', '20A @ 250V AC'], unit: ''
            },
            actuationType: {
                type: 'select', label: 'Actuation Type', default: 'Toggle',
                options: ['Toggle', 'Rocker', 'Pushbutton', 'Slide'], unit: ''
            },
            contactType: {
                type: 'select', label: 'Contact Type', default: 'Silver Alloy',
                options: ['Silver', 'Silver Alloy', 'Gold Plated'], unit: ''
            },
            terminalType: {
                type: 'select', label: 'Terminal Type', default: 'Solder Lug',
                options: ['Solder Lug', 'Quick Connect', 'PCB Mount', 'Screw'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '50k ops',
                options: ['10k ops', '25k ops', '50k ops', '100k ops'], unit: ''
            },
            electricalLife: {
                type: 'select', label: 'Electrical Life', default: '20k ops',
                options: ['10k ops', '20k ops', '50k ops'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Panel Mount',
                options: ['Panel Mount', 'PCB Through-Hole', 'Chassis'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP40',
                options: ['IP00', 'IP40', 'IP54', 'IP67'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'UL 1054',
                options: ['UL 1054', 'IEC 61058'], unit: ''
            }
        },
        defaultValue: '10A/250V',
        description: 'Single Pole Single Throw switch'
    },

    RELAY_SWITCH: {
        label: 'Relay',
        category: 'Switches',
        w: 100,
        h: 80,
        terminals: [
            { x: 0, y: 20, type: 'Coil+' },
            { x: 0, y: 60, type: 'Coil-' },
            { x: 100, y: 20, type: 'NO' },
            { x: 100, y: 40, type: 'COM' },
            { x: 100, y: 60, type: 'NC' }
        ],
        properties: {
            coilVoltage: {
                type: 'select', label: 'Coil Voltage', default: '12V DC',
                options: ['5V DC', '6V DC', '9V DC', '12V DC', '24V DC', '48V DC', '110V AC', '230V AC'], unit: ''
            },
            coilPower: {
                type: 'select', label: 'Coil Power', default: '500mW',
                options: ['200mW', '360mW', '500mW', '1W', '2W'], unit: ''
            },
            coilResistance: {
                type: 'select', label: 'Coil Resistance', default: '288Ω',
                options: ['50Ω', '100Ω', '200Ω', '288Ω', '500Ω', '1kΩ', '5kΩ'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['2A @ 30V DC', '5A @ 125V AC', '7A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            contactArrangement: {
                type: 'select', label: 'Contact Arrangement', default: 'SPDT (1 Form C)',
                options: ['SPST-NO (1 Form A)', 'SPST-NC (1 Form B)', 'SPDT (1 Form C)', 'DPDT (2 Form C)', '3PDT', '4PDT'], unit: ''
            },
            contactMaterial: {
                type: 'select', label: 'Contact Material', default: 'AgNi',
                options: ['Silver (Ag)', 'Silver Nickel (AgNi)', 'Silver Cadmium Oxide (AgCdO)', 'Gold Plated'], unit: ''
            },
            operateTime: {
                type: 'select', label: 'Operate Time', default: '10ms',
                options: ['5ms', '10ms', '15ms', '20ms'], unit: ''
            },
            releaseTime: {
                type: 'select', label: 'Release Time', default: '5ms',
                options: ['3ms', '5ms', '10ms'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '10M ops',
                options: ['1M ops', '5M ops', '10M ops', '20M ops', '100M ops'], unit: ''
            },
            electricalLife: {
                type: 'select', label: 'Electrical Life', default: '100k ops',
                options: ['50k ops', '100k ops', '200k ops', '500k ops'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61810',
                options: ['IEC 61810', 'UL 508', 'EN 60255'], unit: ''
            }
        },
        defaultValue: '12V Coil',
        description: 'Electromagnetic relay'
    },

    CRYSTAL: {
        label: 'Crystal',
        category: 'Other',
        w: 80,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'T1' },
            { x: 80, y: 20, type: 'T2' }
        ],
        properties: {
            frequency: {
                type: 'select', label: 'Frequency', default: '16MHz',
                options: ['32.768kHz', '4MHz', '8MHz', '12MHz', '16MHz', '20MHz', '24MHz', '25MHz', '32MHz', '48MHz'], unit: ''
            },
            loadCapacitance: {
                type: 'select', label: 'Load Capacitance', default: '18pF',
                options: ['8pF', '12pF', '15pF', '18pF', '20pF', '30pF'], unit: ''
            },
            tolerance: {
                type: 'select', label: 'Frequency Tolerance', default: '±30 ppm',
                options: ['±10 ppm', '±20 ppm', '±30 ppm', '±50 ppm', '±100 ppm'], unit: ''
            },
            stabilityOverTemp: {
                type: 'select', label: 'Stability Over Temp', default: '±50 ppm',
                options: ['±20 ppm', '±50 ppm', '±100 ppm'], unit: ''
            },
            esr: {
                type: 'select', label: 'ESR (Max)', default: '100Ω',
                options: ['40Ω', '60Ω', '80Ω', '100Ω', '150Ω', '200Ω'], unit: ''
            },
            operatingMode: {
                type: 'select', label: 'Operating Mode', default: 'Fundamental',
                options: ['Fundamental', '3rd Overtone', '5th Overtone'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'HC-49S',
                options: ['HC-49S', 'HC-49U', 'SMD 3.2x2.5mm', 'SMD 5x3.2mm', 'SMD 7x5mm'], unit: ''
            },
            temperatureRange: {
                type: 'select', label: 'Temperature Range', default: '-10 to +60°C',
                options: ['-10 to +60°C', '-20 to +70°C', '-40 to +85°C'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Microcontroller',
                options: ['Microcontroller', 'RTC (Real Time Clock)', 'RF Oscillator', 'Precision Timing'], unit: ''
            }
        },
        defaultValue: '16MHz',
        description: 'Crystal oscillator'
    },

    FUSE_PROTECTION: {
        label: 'Protection Fuse',
        category: 'Other',
        w: 80,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: 'IN' },
            { x: 80, y: 20, type: 'OUT' }
        ],
        properties: {
            currentRating: {
                type: 'select', label: 'Current Rating', default: '5A',
                options: ['100mA', '250mA', '500mA', '1A', '2A', '3A', '5A', '10A', '15A', '20A', '30A', '50A', '100A'], unit: ''
            },
            voltageRating: {
                type: 'select', label: 'Voltage Rating', default: '250V AC',
                options: ['32V DC', '63V DC', '125V AC', '250V AC', '500V AC', '600V AC'], unit: ''
            },
            fuseType: {
                type: 'select', label: 'Fuse Type', default: 'Fast Acting (F)',
                options: ['Fast Acting (F)', 'Time Delay (T)', 'Slow Blow (SB)', 'Very Fast (FF)'], unit: ''
            },
            fuseClass: {
                type: 'select', label: 'Fuse Class', default: 'gL (General Purpose)',
                options: ['gL (General Purpose)', 'aM (Motor Protection)', 'gR (Semiconductor)', 'gG (Full Range)', 'Class CC', 'Class J', 'Class T'], unit: ''
            },
            breakingCapacity: {
                type: 'select', label: 'Breaking Capacity', default: '1.5kA',
                options: ['35A', '100A', '1.5kA', '10kA', '20kA', '50kA', '100kA'], unit: ''
            },
            i2t: {
                type: 'select', label: 'I²t Rating', default: '10 A²s',
                options: ['0.5 A²s', '5 A²s', '10 A²s', '100 A²s', '1000 A²s'], unit: ''
            },
            packageSize: {
                type: 'select', label: 'Package Size', default: '5x20mm',
                options: ['3AG (1/4" x 1-1/4")', '5x20mm', '6.3x32mm', 'Blade (ATO/ATC)', 'Cartridge'], unit: ''
            },
            indicatorType: {
                type: 'select', label: 'Indicator', default: 'None',
                options: ['None', 'Visual Indicator', 'Blown Fuse Indicator'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Inline',
                options: ['Inline', 'PCB', 'Panel Mount', 'DIN Rail'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60269',
                options: ['IEC 60269', 'UL 248', 'BS 88'], unit: ''
            }
        },
        defaultValue: '5A Fast',
        description: 'Overcurrent protection'
    },

    MOTOR_DC: {
        label: 'DC Motor',
        category: 'Other',
        w: 80,
        h: 80,
        terminals: [
            { x: 0, y: 40, type: '+' },
            { x: 80, y: 40, type: '-' }
        ],
        properties: {
            nominalVoltage: {
                type: 'select', label: 'Nominal Voltage', default: '12V DC',
                options: ['6V DC', '12V DC', '24V DC', '48V DC', '90V DC', '180V DC'], unit: ''
            },
            motorType: {
                type: 'select', label: 'Motor Type', default: 'Brushed DC',
                options: ['Brushed DC', 'Brushless DC (BLDC)', 'Permanent Magnet DC (PMDC)', 'Series Wound', 'Shunt Wound', 'Compound Wound'], unit: ''
            },
            powerRating: {
                type: 'select', label: 'Power Rating', default: '250W',
                options: ['10W', '25W', '50W', '100W', '250W', '500W', '750W', '1kW', '2kW', '5kW'], unit: ''
            },
            noLoadSpeed: {
                type: 'select', label: 'No-Load Speed', default: '3000 RPM',
                options: ['1500 RPM', '3000 RPM', '4500 RPM', '6000 RPM', '10000 RPM'], unit: ''
            },
            ratedTorque: {
                type: 'select', label: 'Rated Torque', default: '0.5 N·m',
                options: ['0.1 N·m', '0.2 N·m', '0.5 N·m', '1 N·m', '2 N·m', '5 N·m', '10 N·m', '20 N·m'], unit: ''
            },
            ratedCurrent: {
                type: 'select', label: 'Rated Current', default: '2A',
                options: ['0.5A', '1A', '2A', '5A', '10A', '20A', '50A'], unit: ''
            },
            efficiency: {
                type: 'select', label: 'Efficiency', default: '80%',
                options: ['70%', '75%', '80%', '85%', '90%', '92%'], unit: ''
            },
            encoderResolution: {
                type: 'select', label: 'Encoder Resolution', default: 'No Encoder',
                options: ['No Encoder', '64 PPR', '128 PPR', '256 PPR', '500 PPR', '1000 PPR', '2048 PPR'], unit: ''
            },
            protectionClass: {
                type: 'select', label: 'Protection Class', default: 'IP54',
                options: ['IP00', 'IP20', 'IP44', 'IP54', 'IP55', 'IP65'], unit: ''
            },
            coolingMethod: {
                type: 'select', label: 'Cooling Method', default: 'Self-Cooled (IC06)',
                options: ['Self-Cooled (IC06)', 'Force Ventilated (IC17)', 'External Fan (IC27)'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Foot Mount (B3)',
                options: ['Foot Mount (B3)', 'Flange Mount (B5)', 'Foot and Flange (B35)'], unit: ''
            },
            dutyCycle: {
                type: 'select', label: 'Duty Cycle', default: 'S1 (Continuous)',
                options: ['S1 (Continuous)', 'S2 (Short-Time)', 'S3 (Intermittent)'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60034',
                options: ['IEC 60034', 'NEMA MG 1'], unit: ''
            }
        },
        defaultValue: '12V',
        description: 'DC motor'
    },

    // ==================== MEASUREMENT INSTRUMENTS ====================
    VOLTMETER: {
        label: 'Voltmeter',
        category: 'Measurement Instruments',
        w: 60, h: 60,
        terminals: [{ x: 0, y: 30 }, { x: 60, y: 30 }],
        properties: {},
        defaultValue: '',
        description: 'Voltmeter'
    },
    AMMETER: {
        label: 'Ammeter',
        category: 'Measurement Instruments',
        w: 60, h: 60,
        terminals: [{ x: 0, y: 30 }, { x: 60, y: 30 }],
        properties: {},
        defaultValue: '',
        description: 'Ammeter'
    },
    POWER_METER: {
        label: 'Power Meter',
        category: 'Measurement Instruments',
        w: 60, h: 60,
        terminals: [{ x: 0, y: 30 }, { x: 60, y: 30 }],
        properties: {
            systemType: {
                type: 'select', label: 'System Type', default: '1-Phase 2-Wire',
                options: ['1-Phase 2-Wire', '1-Phase 3-Wire', '3-Phase 3-Wire', '3-Phase 4-Wire'], unit: ''
            },
            measuredParameters: {
                type: 'select', label: 'Measured Parameters', default: 'Basic (P, Q, S)',
                options: ['Basic (P, Q, S)', 'Standard (P, Q, S, PF, THD)', 'Advanced (All + Harmonics)', 'Full (All + Waveform Capture)'], unit: ''
            },
            voltageRange: {
                type: 'select', label: 'Voltage Range', default: '0-500V AC',
                options: ['0-300V AC', '0-500V AC', '0-690V AC', 'Auto-Range'], unit: ''
            },
            currentRange: {
                type: 'select', label: 'Current Range', default: '0-5A',
                options: ['0-1A', '0-5A', '0-10A (via CT)', '0-100A (via CT)', '0-1000A (via CT)'], unit: ''
            },
            accuracy: {
                type: 'select', label: 'Accuracy', default: 'Class 1.0',
                options: ['Class 0.2S', 'Class 0.5S', 'Class 1.0', 'Class 2.0'], unit: ''
            },
            powerAccuracy: {
                type: 'select', label: 'Power Accuracy', default: '±1%',
                options: ['±0.2%', '±0.5%', '±1%', '±2%'], unit: ''
            },
            displayType: {
                type: 'select', label: 'Display', default: 'LCD 4-digit',
                options: ['LED 3-digit', 'LCD 4-digit', 'LCD Backlit', 'TFT Color', 'No Display (Modbus Only)'], unit: ''
            },
            powerSupply: {
                type: 'select', label: 'Power Supply', default: 'Self-Powered',
                options: ['Self-Powered', '24V DC Aux', '110-230V AC Aux', 'Universal 85-265V AC'], unit: ''
            },
            communicationProtocol: {
                type: 'select', label: 'Communication', default: 'None',
                options: ['None', 'Modbus RTU', 'Modbus TCP', 'Profibus', 'BACnet', 'M-Bus', 'Ethernet'], unit: ''
            },
            dataLogging: {
                type: 'select', label: 'Data Logging', default: 'No',
                options: ['No', 'Internal Memory', 'SD Card', 'Cloud'], unit: ''
            },
            pulseOutput: {
                type: 'select', label: 'Pulse Output', default: 'None',
                options: ['None', '1 kWh/pulse', '10 kWh/pulse', '100 kWh/pulse', 'Programmable'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Panel Mount',
                options: ['DIN Rail', 'Panel Mount 72x72mm', 'Panel Mount 96x96mm', 'Surface Mount'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61557-12',
                options: ['IEC 61557-12', 'IEC 62053-21/22', 'EN 50470', 'ANSI C12.20'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Power Meter'
    },

    // ==================== MOTORS & DRIVES ====================
    MOTOR_3PHASE: {
        label: '3-Phase Motor',
        category: 'Motors & Drives',
        w: 100, h: 100,
        terminals: [{ x: 30, y: 0 }, { x: 50, y: 0 }, { x: 70, y: 0 }],
        properties: {
            power: {
                type: 'select', label: 'Power', default: '5kW',
                options: ['0.5kW', '0.75kW', '1.1kW', '1.5kW', '2.2kW', '3kW', '4kW', '5.5kW', '7.5kW', '11kW', '15kW', '18.5kW', '22kW', '30kW', '37kW', '45kW', '55kW', '75kW', '90kW', '110kW', '132kW'], unit: ''
            },
            voltage: {
                type: 'select', label: 'Voltage', default: '400V',
                options: ['200V', '220V', '230V', '380V', '400V', '415V', '440V', '460V', '480V', '575V', '690V'], unit: ''
            },
            frequency: {
                type: 'select', label: 'Frequency', default: '50Hz',
                options: ['50Hz', '60Hz'], unit: ''
            },
            poles: {
                type: 'select', label: 'Number of Poles', default: '4P',
                options: ['2P (3000rpm)', '4P (1500rpm)', '6P (1000rpm)', '8P (750rpm)'], unit: ''
            },
            speed: { type: 'text', label: 'Rated Speed', default: '1450rpm', unit: 'rpm' },
            efficiencyClass: {
                type: 'select', label: 'Efficiency Class', default: 'IE3',
                options: ['IE1 (Standard)', 'IE2 (High)', 'IE3 (Premium)', 'IE4 (Super Premium)', 'IE5 (Ultra Premium)'], unit: ''
            },
            efficiency: { type: 'text', label: 'Efficiency', default: '89.5%', unit: '%' },
            powerFactor: { type: 'text', label: 'Power Factor', default: '0.85', unit: '' },
            current: { type: 'text', label: 'Rated Current', default: '10A', unit: 'A' },
            connection: {
                type: 'select', label: 'Connection', default: 'Delta/Star',
                options: ['Star (Y)', 'Delta (Δ)', 'Delta/Star (Δ/Y)'], unit: ''
            },
            insulationClass: {
                type: 'select', label: 'Insulation Class', default: 'F',
                options: ['B (130°C)', 'F (155°C)', 'H (180°C)'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP55',
                options: ['IP44', 'IP54', 'IP55', 'IP56', 'IP65', 'IP66'], unit: ''
            },
            mounting: {
                type: 'select', label: 'Mounting Type', default: 'B3 (Foot)',
                options: ['B3 (Foot)', 'B5 (Flange)', 'B14 (Face)', 'B35 (Foot+Flange)'], unit: ''
            },
            duty: {
                type: 'select', label: 'Duty Type', default: 'S1',
                options: ['S1 (Continuous)', 'S2 (Short-time)', 'S3 (Intermittent)', 'S4', 'S5', 'S6'], unit: ''
            },
            coolingMethod: {
                type: 'select', label: 'Cooling Method', default: 'IC411',
                options: ['IC01 (Natural)', 'IC411 (External Fan)', 'IC416 (Shaft Fan)', 'IC81W (Water Cooled)'], unit: ''
            },
            frame: {
                type: 'select', label: 'Frame Size', default: 'IEC 132',
                options: ['IEC 80', 'IEC 90', 'IEC 100', 'IEC 112', 'IEC 132', 'IEC 160', 'IEC 180', 'IEC 200'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60034',
                options: ['IEC 60034', 'NEMA MG1', 'EN 60034'], unit: ''
            }
        },
        defaultValue: '5kW',
        description: '3-Phase Motor'
    },
    VFD: {
        label: 'VFD',
        category: 'Motors & Drives',
        w: 120, h: 100,
        terminals: [
            { x: 0, y: 30 }, { x: 0, y: 50 }, { x: 0, y: 70 },
            { x: 120, y: 30 }, { x: 120, y: 50 }, { x: 120, y: 70 }
        ],
        properties: {},
        defaultValue: '',
        description: 'Variable Frequency Drive'
    },

    // ==================== INDUSTRIAL CONTROL ====================
    CONTACTOR: {
        label: 'Contactor',
        category: 'Industrial Control',
        w: 80, h: 100,
        terminals: [{ x: 40, y: 0 }, { x: 40, y: 100 }],
        properties: {},
        defaultValue: '',
        description: 'Contactor'
    },
    THERMAL_RELAY: {
        label: 'Thermal Relay',
        category: 'Industrial Control',
        w: 70, h: 90,
        terminals: [{ x: 35, y: 0 }, { x: 35, y: 90 }],
        properties: {
            currentAdjustmentRange: {
                type: 'select', label: 'Adjustment Range', default: '0.4-0.63A',
                options: ['0.1-0.16A', '0.16-0.25A', '0.25-0.4A', '0.4-0.63A', '0.63-1A', '1-1.6A', '1.6-2.5A', '2.5-4A', '4-6.3A', '5.5-8A', '7-10A', '9-13A', '12-18A', '17-25A', '23-32A', '30-40A', '48-65A', '55-70A', '63-80A', '80-93A'], unit: ''
            },
            tripClass: {
                type: 'select', label: 'Trip Class', default: 'Class 10A',
                options: ['Class 10A (2-10s @ 7.2xIn)', 'Class 10 (4-10s @ 7.2xIn)', 'Class 20 (6-20s @ 7.2xIn)', 'Class 30 (9-30s @ 7.2xIn)'], unit: ''
            },
            contactConfiguration: {
                type: 'select', label: 'Contact Config', default: '1NO+1NC',
                options: ['1NO', '1NC', '1NO+1NC', '2NO+2NC'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '6A @ 250V AC',
                options: ['3A @ 250V AC', '6A @ 250V AC', '10A @ 250V AC'], unit: ''
            },
            resetType: {
                type: 'select', label: 'Reset Type', default: 'Manual',
                options: ['Manual', 'Automatic', 'Manual/Auto Selectable'], unit: ''
            },
            ambientTempCompensation: {
                type: 'select', label: 'Temp Compensation', default: 'Yes',
                options: ['Yes', 'No'], unit: ''
            },
            tripIndicator: {
                type: 'select', label: 'Trip Indicator', default: 'Mechanical Flag',
                options: ['None', 'Mechanical Flag', 'LED'], unit: ''
            },
            testButton: {
                type: 'select', label: 'Test Button', default: 'Yes',
                options: ['Yes', 'No'], unit: ''
            },
            differentialTrip: {
                type: 'select', label: 'Differential Trip', default: 'No',
                options: ['No', 'Yes (Phase Loss Detection)'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Direct to Contactor',
                options: ['Direct to Contactor', 'Separate DIN Rail', 'Adaptor Required'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-25 to +60°C',
                options: ['-25 to +60°C', '-40 to +60°C', '-20 to +55°C'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60947-4-1',
                options: ['IEC 60947-4-1', 'UL 508', 'CSA C22.2', 'EN 60947-4'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Thermal Overload Relay'
    },
    PUSH_BUTTON_NO: {
        label: 'Push Button NO',
        category: 'Industrial Control',
        w: 50, h: 60,
        terminals: [{ x: 25, y: 0 }, { x: 25, y: 60 }],
        properties: {
            buttonType: {
                type: 'select', label: 'Button Type', default: 'Momentary',
                options: ['Momentary', 'Maintained', 'Selector 2-Position', 'Selector 3-Position'], unit: ''
            },
            contactConfiguration: {
                type: 'select', label: 'Contact Config', default: '1NO',
                options: ['1NO', '1NC', '1NO+1NC', '2NO', '2NC', '2NO+2NC'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['3A @ 250V AC', '6A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            operatorColor: {
                type: 'select', label: 'Operator Color', default: 'Black',
                options: ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'White'], unit: ''
            },
            illumination: {
                type: 'select', label: 'Illumination', default: 'None',
                options: ['None', 'LED 24V AC/DC', 'LED 110-230V AC', 'Incandescent 24V', 'Neon 230V AC'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '1M ops',
                options: ['500k ops', '1M ops', '5M ops', '10M ops', '30M ops'], unit: ''
            },
            operatingForce: {
                type: 'select', label: 'Operating Force', default: '3.5N',
                options: ['2N', '3.5N', '5N', '10N'], unit: ''
            },
            mountingHole: {
                type: 'select', label: 'Mounting Hole', default: '22mm',
                options: ['16mm', '22mm', '30mm'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP65 (Front)',
                options: ['IP40', 'IP54', 'IP65 (Front)', 'IP67', 'IP69K'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60947-5-1',
                options: ['IEC 60947-5-1', 'UL 508', 'CE'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Push Button Normally Open'
    },
    EMERGENCY_STOP: {
        label: 'Emergency Stop',
        category: 'Industrial Control',
        w: 60, h: 60,
        terminals: [{ x: 30, y: 0 }, { x: 30, y: 60 }],
        properties: {
            contactType: {
                type: 'select', label: 'Contact Type', default: '1NC+1NO (Slow-Break)',
                options: ['1NC (Slow-Break)', '1NC+1NO (Slow-Break)', '2NC (Slow-Break)', '2NC+2NO'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['6A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            safetyCategory: {
                type: 'select', label: 'Safety Category', default: 'Category 0',
                options: ['Category 0 (Uncontrolled Stop)', 'Category 1 (Controlled Stop)', 'Category 2 (Monitored Stop)'], unit: ''
            },
            mushroomHeadDiameter: {
                type: 'select', label: 'Head Diameter', default: '40mm',
                options: ['30mm', '40mm', '60mm'], unit: ''
            },
            releaseAction: {
                type: 'select', label: 'Release Action', default: 'Twist-to-Release',
                options: ['Twist-to-Release', 'Pull-to-Release', 'Key-Release'], unit: ''
            },
            operatingForce: {
                type: 'select', label: 'Operating Force', default: '15N Max',
                options: ['10N Max', '15N Max', '20N Max'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '1M ops',
                options: ['500k ops', '1M ops', '3M ops'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP65',
                options: ['IP54', 'IP65', 'IP66', 'IP67'], unit: ''
            },
            mountingHole: {
                type: 'select', label: 'Mounting Hole', default: '22mm',
                options: ['22mm', '30mm'], unit: ''
            },
            color: {
                type: 'select', label: 'Color', default: 'Red',
                options: ['Red'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'ISO 13850',
                options: ['ISO 13850', 'IEC 60947-5-5', 'EN 418', 'NFPA 79'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Emergency Stop Button'
    },
    PILOT_LIGHT: {
        label: 'Pilot Light',
        category: 'Industrial Control',
        w: 40, h: 40,
        terminals: [{ x: 20, y: 0 }, { x: 20, y: 40 }],
        properties: {
            lampType: {
                type: 'select', label: 'Lamp Type', default: 'LED',
                options: ['LED', 'Incandescent', 'Neon', 'Halogen'], unit: ''
            },
            voltage: {
                type: 'select', label: 'Voltage', default: '24V AC/DC',
                options: ['12V AC/DC', '24V AC/DC', '48V AC/DC', '110V AC', '120V AC', '230V AC', '400V AC'], unit: ''
            },
            color: {
                type: 'select', label: 'Color', default: 'Green',
                options: ['Red', 'Green', 'Yellow/Amber', 'Blue', 'White', 'Clear'], unit: ''
            },
            lensType: {
                type: 'select', label: 'Lens Type', default: 'Flat',
                options: ['Flat', 'Domed', 'Flush'], unit: ''
            },
            operatingMode: {
                type: 'select', label: 'Operating Mode', default: 'Steady',
                options: ['Steady', 'Flashing', 'Steady/Flashing'], unit: ''
            },
            mountingHole: {
                type: 'select', label: 'Mounting Hole', default: '22mm',
                options: ['16mm', '22mm', '30mm'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP65',
                options: ['IP40', 'IP54', 'IP65', 'IP66', 'IP67'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60947-5-1',
                options: ['IEC 60947-5-1', 'UL 508', 'EN 60947-5-1'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Indicator Light'
    },
    SELECTOR_SWITCH: {
        label: 'Selector Switch',
        category: 'Industrial Control',
        w: 60, h: 60,
        terminals: [{ x: 30, y: 0 }, { x: 30, y: 60 }],
        properties: {
            numberOfPositions: {
                type: 'select', label: 'Number of Positions', default: '2',
                options: ['2', '3', '4'], unit: ''
            },
            positionLabels: {
                type: 'select', label: 'Position Labels', default: '0-I',
                options: ['0-I', '0-I-II', 'OFF-ON', 'OFF-AUTO-MANUAL', 'STOP-START', 'FWD-OFF-REV', 'Custom'], unit: ''
            },
            contactConfiguration: {
                type: 'select', label: 'Contact Config', default: '1NO+1NC',
                options: ['1NO', '1NC', '1NO+1NC', '2NO+2NC', '3NO+3NC'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['6A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            operatingAngle: {
                type: 'select', label: 'Operating Angle', default: '90°',
                options: ['45°', '60°', '90°'], unit: ''
            },
            returnType: {
                type: 'select', label: 'Return Type', default: 'Maintained',
                options: ['Maintained', 'Spring Return Left', 'Spring Return Right', 'Spring Return Center'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '1M ops',
                options: ['500k ops', '1M ops', '3M ops', '10M ops'], unit: ''
            },
            mountingHole: {
                type: 'select', label: 'Mounting Hole', default: '22mm',
                options: ['22mm', '30mm'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60947-5-1',
                options: ['IEC 60947-5-1', 'EN 60947-5-1', 'UL 508'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Selector Switch'
    },

    // ==================== TRANSFORMERS ====================
    TRANSFORMER_1PHASE: {
        label: '1-Phase Transformer',
        category: 'Transformers',
        w: 100, h: 100,
        terminals: [
            { x: 0, y: 30 }, { x: 0, y: 70 },
            { x: 100, y: 30 }, { x: 100, y: 70 }
        ],
        properties: {
            ratio: { type: 'text', label: 'Turns Ratio', default: '1:1' }
        },
        defaultValue: '',
        description: 'Single Phase Transformer'
    },
    TRANSFORMER_3PHASE: {
        label: '3-Phase Transformer',
        category: 'Transformers',
        w: 120, h: 120,
        terminals: [
            { x: 0, y: 30 }, { x: 0, y: 60 }, { x: 0, y: 90 },
            { x: 120, y: 30 }, { x: 120, y: 60 }, { x: 120, y: 90 }
        ],
        properties: {},
        defaultValue: '',
        description: '3-Phase Transformer'
    },
    CT: {
        label: 'Current Transformer',
        category: 'Transformers',
        w: 80, h: 80,
        terminals: [{ x: 0, y: 40 }, { x: 80, y: 40 }],
        properties: {},
        defaultValue: '',
        description: 'Current Transformer'
    },

    // ==================== PLC & AUTOMATION ====================
    PLC_CPU: {
        label: 'PLC CPU',
        category: 'PLC & Automation',
        w: 120, h: 140,
        terminals: [],
        properties: {
            cpuFamily: {
                type: 'select', label: 'CPU Family', default: 'Medium Performance',
                options: ['Compact', 'Basic', 'Medium Performance', 'High Performance', 'Safety CPU'], unit: ''
            },
            processorType: {
                type: 'select', label: 'Processor', default: '32-bit ARM',
                options: ['8-bit', '16-bit', '32-bit ARM', '64-bit'], unit: ''
            },
            programMemory: {
                type: 'select', label: 'Program Memory', default: '256 KB',
                options: ['32 KB', '64 KB', '128 KB', '256 KB', '512 KB', '1 MB', '2 MB', '4 MB'], unit: ''
            },
            dataMemory: {
                type: 'select', label: 'Data Memory', default: '128 KB',
                options: ['16 KB', '32 KB', '64 KB', '128 KB', '256 KB', '512 KB', '1 MB'], unit: ''
            },
            maxIOPoints: {
                type: 'select', label: 'Max I/O Points', default: '512',
                options: ['64', '128', '256', '512', '1024', '2048', '4096', '8192'], unit: ''
            },
            digitalInputs: {
                type: 'select', label: 'Onboard DI', default: '16',
                options: ['0', '8', '16', '24', '32'], unit: ''
            },
            digitalOutputs: {
                type: 'select', label: 'Onboard DO', default: '16',
                options: ['0', '8', '16', '24', '32'], unit: ''
            },
            analogInputs: {
                type: 'select', label: 'Onboard AI', default: '0',
                options: ['0', '2', '4', '8'], unit: ''
            },
            scanTime: {
                type: 'select', label: 'Typical Scan Time', default: '1 ms/K',
                options: ['0.1 ms/K', '0.5 ms/K', '1 ms/K', '2 ms/K', '5 ms/K'], unit: ''
            },
            communicationPorts: {
                type: 'select', label: 'Communication Ports', default: 'Ethernet + RS485',
                options: ['RS232', 'RS485', 'Ethernet', 'Ethernet + RS485', 'Profibus DP', 'Profinet', 'EtherCAT'], unit: ''
            },
            supportedProtocols: {
                type: 'select', label: 'Protocols', default: 'Modbus TCP/RTU',
                options: ['Modbus RTU', 'Modbus TCP', 'Modbus TCP/RTU', 'Profibus DP', 'Profinet IO', 'EtherNet/IP', 'OPC UA'], unit: ''
            },
            powerSupply: {
                type: 'select', label: 'Power Supply', default: '24V DC',
                options: ['24V DC', '24V DC (Redundant)', '110-230V AC', 'Universal 85-265V AC/DC'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '0 to +55°C',
                options: ['-20 to +60°C', '0 to +55°C', '0 to +60°C'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61131-3',
                options: ['IEC 61131-3', 'IEC 61508 SIL2', 'IEC 61508 SIL3', 'UL 508', 'CE'], unit: ''
            }
        },
        defaultValue: '',
        description: 'PLC CPU Module'
    },
    PLC_DI: {
        label: 'Digital Input',
        category: 'PLC & Automation',
        w: 80, h: 120,
        terminals: [],
        properties: {
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '16',
                options: ['8', '16', '24', '32'], unit: ''
            },
            inputType: {
                type: 'select', label: 'Input Type', default: 'Sinking (NPN)',
                options: ['Sinking (NPN)', 'Sourcing (PNP)', 'Universal (NPN/PNP)'], unit: ''
            },
            inputVoltageRange: {
                type: 'select', label: 'Voltage Range', default: '24V DC',
                options: ['5V DC', '12V DC', '24V DC', '48V DC', '110-120V AC', '220-240V AC', 'Universal 10-30V DC'], unit: ''
            },
            inputCurrent: {
                type: 'select', label: 'Input Current', default: '7 mA',
                options: ['3 mA', '5 mA', '7 mA', '10 mA', '15 mA'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Response Time', default: '3 ms',
                options: ['0.1 ms (High Speed)', '0.5 ms', '1 ms', '3 ms', '10 ms'], unit: ''
            },
            inputFilter: {
                type: 'select', label: 'Input Filter', default: 'Software (Adjustable)',
                options: ['None', 'Hardware Fixed', 'Software (Adjustable)'], unit: ''
            },
            isolation: {
                type: 'select', label: 'Isolation', default: 'Channel-to-Channel',
                options: ['None', 'Group Isolation', 'Channel-to-Channel (Galvanic)', 'Optical Isolation'], unit: ''
            },
            isolationVoltage: {
                type: 'select', label: 'Isolation Voltage', default: '1500V AC',
                options: ['500V AC', '1000V AC', '1500V AC', '2500V AC'], unit: ''
            },
            statusIndicators: {
                type: 'select', label: 'Status Indicators', default: 'LED per Channel',
                options: ['Module LED Only', 'LED per Channel'], unit: ''
            },
            diagnostics: {
                type: 'select', label: 'Diagnostics', default: 'Wire Break Detection',
                options: ['Basic', 'Wire Break Detection', 'Short Circuit Detection', 'Full Diagnostics'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61131-2',
                options: ['IEC 61131-2', 'UL 508', 'CE'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Digital Input Module'
    },
    PLC_DO: {
        label: 'Digital Output',
        category: 'PLC & Automation',
        w: 80, h: 120,
        terminals: [],
        properties: {
            numberOfOutputs: {
                type: 'select', label: 'Number of Outputs', default: '16',
                options: ['8', '16', '24', '32'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Transistor (NPN)',
                options: ['Relay', 'Transistor (NPN)', 'Transistor (PNP)', 'Triac (AC)', 'SSR (Solid State Relay)'], unit: ''
            },
            outputVoltageRange: {
                type: 'select', label: 'Voltage Range', default: '24V DC',
                options: ['5V DC', '12V DC', '24V DC', '48V DC', '110-120V AC', '220-240V AC', 'Universal 5-30V DC'], unit: ''
            },
            currentPerChannel: {
                type: 'select', label: 'Current per Channel', default: '0.5A',
                options: ['0.1A', '0.5A', '1A', '2A', '5A (Relay)'], unit: ''
            },
            totalModuleCurrent: {
                type: 'select', label: 'Total Module Current', default: '4A',
                options: ['2A', '4A', '8A', '16A'], unit: ''
            },
            switchingTime: {
                type: 'select', label: 'Switching Time', default: '0.5 ms',
                options: ['0.1 ms (Transistor)', '0.5 ms', '1 ms', '10 ms (Relay)', '20 ms (Relay)'], unit: ''
            },
            protectionFeatures: {
                type: 'select', label: 'Protection Features', default: 'Overload + Short Circuit',
                options: ['None', 'Overload', 'Short Circuit', 'Overload + Short Circuit', 'Full (Overload/SC/Overvoltage)'], unit: ''
            },
            isolation: {
                type: 'select', label: 'Isolation', default: 'Channel-to-Channel',
                options: ['None', 'Group Isolation', 'Channel-to-Channel (Galvanic)', 'Optical Isolation'], unit: ''
            },
            isolationVoltage: {
                type: 'select', label: 'Isolation Voltage', default: '1500V AC',
                options: ['500V AC', '1000V AC', '1500V AC', '2500V AC'], unit: ''
            },
            statusIndicators: {
                type: 'select', label: 'Status Indicators', default: 'LED per Channel',
                options: ['Module LED Only', 'LED per Channel'], unit: ''
            },
            diagnostics: {
                type: 'select', label: 'Diagnostics', default: 'Overload Detection',
                options: ['Basic', 'Overload Detection', 'Short Circuit Detection', 'Wire Break + Full Diagnostics'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61131-2',
                options: ['IEC 61131-2', 'UL 508', 'CE'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Digital Output Module'
    },

    // ==================== PASSIVE VARIATIONS ====================
    VARIABLE_RESISTOR: {
        label: 'Variable Resistor',
        category: 'Passive - Resistors',
        w: 70, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 70, y: 20 }],
        properties: {
            resistanceRange: {
                type: 'select', label: 'Resistance Range', default: '0-10kΩ',
                options: ['0-100Ω', '0-1kΩ', '0-10kΩ', '0-100kΩ', '0-1MΩ'], unit: ''
            },
            taper: {
                type: 'select', label: 'Taper', default: 'Linear',
                options: ['Linear', 'Logarithmic (Audio)', 'Reverse Log', 'Antilog'], unit: ''
            },
            powerRating: {
                type: 'select', label: 'Power Rating', default: '2W',
                options: ['0.5W', '1W', '2W', '3W', '5W', '10W', '25W', '50W'], unit: ''
            },
            tolerance: {
                type: 'select', label: 'Tolerance', default: '±10%',
                options: ['±5%', '±10%', '±20%'], unit: ''
            },
            adjustmentType: {
                type: 'select', label: 'Adjustment Type', default: 'Single Turn',
                options: ['Single Turn', 'Multi-Turn (10 turns)', 'Multi-Turn (25 turns)', 'Slide Pot'], unit: ''
            },
            temperatureCoefficient: {
                type: 'select', label: 'Temp Coefficient', default: '100 ppm/°C',
                options: ['50 ppm/°C', '100 ppm/°C', '200 ppm/°C'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting Type', default: 'Panel Mount',
                options: ['PCB', 'Panel Mount', 'Chassis Mount', 'Through-Hole'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60393',
                options: ['IEC 60393', 'MIL-PRF-39035'], unit: ''
            }
        },
        defaultValue: '10k',
        description: 'Rheostat'
    },
    VARIABLE_CAPACITOR: {
        label: 'Variable Capacitor',
        category: 'Passive - Capacitors',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            capacitanceRange: {
                type: 'select', label: 'Capacitance Range', default: '10-365pF',
                options: ['5-50pF', '10-100pF', '10-365pF', '20-500pF', '50-1000pF'], unit: ''
            },
            voltageRating: {
                type: 'select', label: 'Voltage Rating', default: '250V DC',
                options: ['50V DC', '100V DC', '250V DC', '500V DC', '1000V DC'], unit: ''
            },
            dielectricType: {
                type: 'select', label: 'Dielectric Type', default: 'Air',
                options: ['Air', 'Mica', 'Ceramic', 'Plastic Film'], unit: ''
            },
            tuningMechanism: {
                type: 'select', label: 'Tuning Mechanism', default: 'Single Gang',
                options: ['Single Gang', 'Dual Gang', 'Triple Gang', 'Split-Stator', 'Trimmer (Screwdriver)'], unit: ''
            },
            tolerance: {
                type: 'select', label: 'Tolerance', default: '±5%',
                options: ['±2%', '±5%', '±10%', '±20%'], unit: ''
            },
            qualityFactor: {
                type: 'select', label: 'Quality Factor (Q)', default: '1000',
                options: ['500', '1000', '2000', '5000'], unit: ''
            },
            temperatureCoefficient: {
                type: 'select', label: 'Temp Coefficient', default: '100 ppm/°C',
                options: ['50 ppm/°C', '100 ppm/°C', '200 ppm/°C'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'RF Tuning',
                options: ['RF Tuning', 'Antenna Matching', 'Oscillator', 'Filter Adjustment'], unit: ''
            }
        },
        defaultValue: '100p',
        description: 'Variable Capacitor'
    },
    TAPPED_INDUCTOR: {
        label: 'Tapped Inductor',
        category: 'Passive - Inductors',
        w: 80, h: 60,
        terminals: [{ x: 0, y: 30 }, { x: 80, y: 30 }, { x: 40, y: 60 }],
        properties: {
            totalInductance: {
                type: 'select', label: 'Total Inductance', default: '100µH',
                options: ['10µH', '47µH', '100µH', '220µH', '470µH', '1mH', '2.2mH', '10mH', '100mH'], unit: ''
            },
            tapRatio: {
                type: 'select', label: 'Tap Ratio', default: '50% (Center Tap)',
                options: ['25%', '33%', '50% (Center Tap)', '66%', '75%', 'Multi-Tap'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '1A',
                options: ['100mA', '500mA', '1A', '2A', '5A', '10A', '20A'], unit: ''
            },
            dcResistance: {
                type: 'select', label: 'DC Resistance (DCR)', default: '50mΩ',
                options: ['10mΩ', '50mΩ', '100mΩ', '500mΩ', '1Ω', '5Ω'], unit: ''
            },
            qualityFactor: {
                type: 'select', label: 'Quality Factor (Q)', default: '50',
                options: ['20', '40', '50', '80', '100', '150'], unit: ''
            },
            coreType: {
                type: 'select', label: 'Core Type', default: 'Ferrite',
                options: ['Air Core', 'Ferrite', 'Powdered Iron', 'Iron Core', 'Laminated Steel'], unit: ''
            },
            tolerance: {
                type: 'select', label: 'Tolerance', default: '±10%',
                options: ['±5%', '±10%', '±20%'], unit: ''
            },
            saturationCurrent: {
                type: 'select', label: 'Saturation Current (Isat)', default: '2A',
                options: ['0.5A', '1A', '2A', '5A', '10A', '20A'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Center-Tapped Transformer',
                options: ['Center-Tapped Transformer', 'Push-Pull Converter', 'Balun', 'Impedance Matching', 'RF Coupling'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Through-Hole',
                options: ['Through-Hole', 'SMD', 'Chassis Mount'], unit: ''
            }
        },
        defaultValue: '100u',
        description: 'Tapped Inductor'
    },

    // ==================== SEMICONDUCTORS ====================
    SCHOTTKY: {
        label: 'Schottky Diode',
        category: 'Semiconductors - Diodes',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            vrrm: {
                type: 'select', label: 'Reverse Voltage (VRRM)', default: '40V',
                options: ['20V', '30V', '40V', '60V', '100V', '200V'], unit: ''
            },
            ifAverage: {
                type: 'select', label: 'Average Forward Current (IF)', default: '1A',
                options: ['0.5A', '1A', '3A', '5A', '10A', '15A', '30A'], unit: ''
            },
            vf: {
                type: 'select', label: 'Forward Voltage (VF)', default: '0.4V @ 1A',
                options: ['0.25V @ 1A', '0.3V @ 1A', '0.4V @ 1A', '0.5V @ 1A', '0.6V @ 1A'], unit: ''
            },
            ifSurge: {
                type: 'select', label: 'Surge Current (IFSM)', default: '30A',
                options: ['10A', '20A', '30A', '50A', '100A', '150A'], unit: ''
            },
            reverseRecovery: {
                type: 'select', label: 'Reverse Recovery (trr)', default: '<10ns',
                options: ['<5ns', '<10ns', '<15ns', '<20ns'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'DO-41',
                options: ['DO-41', 'DO-201AD', 'TO-220', 'TO-220AB', 'SMB', 'SMC', 'SMA'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'General Purpose',
                options: ['General Purpose', 'High Frequency', 'Power Rectification', 'Solar/Battery Protection'], unit: ''
            },
            powerDissipation: {
                type: 'select', label: 'Power Dissipation', default: '1W',
                options: ['0.5W', '1W', '2W', '5W', '25W', '50W'], unit: ''
            },
            junctionTemp: {
                type: 'select', label: 'Junction Temp (Tj)', default: '150°C',
                options: ['125°C', '150°C', '175°C'], unit: ''
            },
            capacitance: {
                type: 'select', label: 'Capacitance (Cj)', default: '50pF',
                options: ['10pF', '30pF', '50pF', '100pF', '500pF'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60747-2',
                options: ['IEC 60747-2', 'JEDEC'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Schottky Diode'
    },
    PHOTODIODE: {
        label: 'Photodiode',
        category: 'Semiconductors - Diodes',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            spectralRange: {
                type: 'select', label: 'Spectral Range', default: 'Visible (400-700nm)',
                options: ['UV (200-400nm)', 'Visible (400-700nm)', 'Near-IR (700-1100nm)', 'IR (1100-1700nm)', 'Broadband (350-1100nm)'], unit: ''
            },
            peakWavelength: {
                type: 'select', label: 'Peak Wavelength', default: '960nm (Si)',
                options: ['400nm (UV)', '550nm (Green)', '850nm (IR)', '960nm (Si)', '1310nm (InGaAs)', '1550nm (InGaAs)'], unit: ''
            },
            responsivity: {
                type: 'select', label: 'Responsivity', default: '0.5 A/W',
                options: ['0.2 A/W', '0.4 A/W', '0.5 A/W', '0.6 A/W', '0.8 A/W', '1.0 A/W'], unit: ''
            },
            activeArea: {
                type: 'select', label: 'Active Area', default: '5mm²',
                options: ['0.2mm²', '1mm²', '5mm²', '10mm²', '50mm²', '100mm²'], unit: ''
            },
            darkCurrent: {
                type: 'select', label: 'Dark Current (ID)', default: '2nA',
                options: ['0.5nA', '1nA', '2nA', '5nA', '10nA', '50nA'], unit: ''
            },
            reverseVoltage: {
                type: 'select', label: 'Reverse Voltage (VR)', default: '10V',
                options: ['5V', '10V', '20V', '50V', '100V'], unit: ''
            },
            junctionCapacitance: {
                type: 'select', label: 'Capacitance (Cj)', default: '10pF',
                options: ['5pF', '10pF', '20pF', '50pF', '100pF', '500pF'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Rise Time (tr)', default: '10ns',
                options: ['1ns', '5ns', '10ns', '50ns', '100ns', '1µs'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'TO-18',
                options: ['TO-5', 'TO-18', 'TO-46', 'SMD', 'Ceramic', 'Through-Hole Radial'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Light Detection',
                options: ['Light Detection', 'Optical Communication', 'Position Sensing', 'UV Detection', 'Solar Radiation'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Photodiode'
    },
    JFET_N: {
        label: 'N-JFET',
        category: 'Semiconductors - Transistors',
        w: 80, h: 80,
        terminals: [{ x: 0, y: 40 }, { x: 80, y: 20 }, { x: 80, y: 60 }],
        properties: {
            idss: {
                type: 'select', label: 'IDSS (Drain Saturation Current)', default: '10mA',
                options: ['2mA', '5mA', '10mA', '20mA', '50mA', '100mA'], unit: ''
            },
            vgsOff: {
                type: 'select', label: 'VGS(off) Pinch-off Voltage', default: '-2V',
                options: ['-0.5V', '-1V', '-2V', '-3V', '-4V', '-5V', '-8V'], unit: ''
            },
            vdss: {
                type: 'select', label: 'VDSS (Drain-Source Voltage)', default: '25V',
                options: ['15V', '25V', '30V', '40V', '50V'], unit: ''
            },
            gm: {
                type: 'select', label: 'Transconductance (gm)', default: '3000 µS',
                options: ['1000 µS', '2000 µS', '3000 µS', '5000 µS', '10000 µS'], unit: ''
            },
            rdsOn: {
                type: 'select', label: 'On Resistance (RDS(on))', default: '50Ω',
                options: ['10Ω', '25Ω', '50Ω', '100Ω', '200Ω'], unit: ''
            },
            inputCapacitance: {
                type: 'select', label: 'Input Capacitance (Ciss)', default: '5pF',
                options: ['3pF', '5pF', '10pF', '20pF', '50pF'], unit: ''
            },
            noiseVoltage: {
                type: 'select', label: 'Input Noise Voltage', default: '2nV/√Hz',
                options: ['1nV/√Hz', '2nV/√Hz', '5nV/√Hz', '10nV/√Hz'], unit: ''
            },
            powerDissipation: {
                type: 'select', label: 'Power Dissipation (Pd)', default: '350mW',
                options: ['200mW', '350mW', '500mW', '1W', '2W'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'TO-92',
                options: ['TO-92', 'TO-18', 'TO-220', 'SOT-23', 'SOIC-8'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Low Noise Amplifier',
                options: ['Low Noise Amplifier', 'RF Amplifier', 'Switch', 'Constant Current Source', 'Variable Resistor'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'JEDEC',
                options: ['JEDEC', 'IEC 60747'], unit: ''
            }
        },
        defaultValue: '',
        description: 'N-Channel JFET'
    },
    SCR: {
        label: 'SCR',
        category: 'Semiconductors - Thyristors',
        w: 80, h: 80,
        terminals: [{ x: 0, y: 40 }, { x: 80, y: 40 }, { x: 40, y: 0 }],
        properties: {
            vdrm: {
                type: 'select', label: 'VDRM (Blocking Voltage)', default: '400V',
                options: ['100V', '200V', '400V', '600V', '800V', '1000V', '1200V', '1600V'], unit: ''
            },
            itAverageRated: {
                type: 'select', label: 'IT(AV) Rated Current', default: '10A',
                options: ['1A', '5A', '10A', '16A', '25A', '35A', '50A', '80A', '110A', '160A'], unit: ''
            },
            itsm: {
                type: 'select', label: 'ITSM (Surge Current)', default: '150A',
                options: ['50A', '100A', '150A', '250A', '400A', '600A', '1000A', '2000A'], unit: ''
            },
            igt: {
                type: 'select', label: 'IGT (Gate Trigger)', default: '15mA',
                options: ['5mA', '10mA', '15mA', '20mA', '30mA', '50mA'], unit: ''
            },
            vgt: {
                type: 'select', label: 'VGT (Gate Voltage)', default: '1.5V',
                options: ['0.7V', '1.0V', '1.5V', '2.0V', '3.0V'], unit: ''
            },
            ih: {
                type: 'select', label: 'IH (Holding Current)', default: '10mA',
                options: ['5mA', '10mA', '20mA', '30mA', '50mA', '100mA'], unit: ''
            },
            il: {
                type: 'select', label: 'IL (Latching Current)', default: '20mA',
                options: ['10mA', '20mA', '30mA', '50mA', '100mA'], unit: ''
            },
            vfm: {
                type: 'select', label: 'VT(M) On-State Voltage', default: '1.5V',
                options: ['1.0V', '1.5V', '2.0V', '2.5V'], unit: ''
            },
            dvdt: {
                type: 'select', label: 'dv/dt Critical Rise', default: '100V/µs',
                options: ['20V/µs', '50V/µs', '100V/µs', '200V/µs', '500V/µs', '1000V/µs'], unit: ''
            },
            i2t: {
                type: 'select', label: 'I²t (10ms)', default: '100 A²s',
                options: ['10 A²s', '50 A²s', '100 A²s', '500 A²s', '1000 A²s', '5000 A²s'], unit: ''
            },
            thermalResistance: {
                type: 'select', label: 'Rth(j-c)', default: '1.5°C/W',
                options: ['0.5°C/W', '1.0°C/W', '1.5°C/W', '2.5°C/W', '5°C/W'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'TO-220',
                options: ['TO-92', 'TO-126', 'TO-220', 'TO-247', 'TO-3P', 'SOT-223', 'D-PAK', 'Module'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60747-6',
                options: ['IEC 60747-6', 'JEDEC', 'MIL-PRF-19500'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Silicon Controlled Rectifier'
    },
    TRIAC: {
        label: 'TRIAC',
        category: 'Semiconductors - Thyristors',
        w: 80, h: 80,
        terminals: [{ x: 0, y: 40 }, { x: 80, y: 40 }, { x: 40, y: 0 }],
        properties: {
            vdrm: {
                type: 'select', label: 'VDRM (Blocking Voltage)', default: '400V',
                options: ['100V', '200V', '400V', '600V', '800V'], unit: ''
            },
            itRMS: {
                type: 'select', label: 'IT(RMS) Current', default: '16A',
                options: ['1A', '4A', '8A', '12A', '16A', '25A', '40A'], unit: ''
            },
            itsm: {
                type: 'select', label: 'ITSM (Surge Current)', default: '160A',
                options: ['40A', '80A', '160A', '250A', '400A'], unit: ''
            },
            igt: {
                type: 'select', label: 'IGT (Gate Trigger)', default: '35mA',
                options: ['5mA', '10mA', '25mA', '35mA', '50mA', '70mA'], unit: ''
            },
            vgt: {
                type: 'select', label: 'VGT (Gate Voltage)', default: '1.3V',
                options: ['0.7V', '1.0V', '1.3V', '2.0V'], unit: ''
            },
            ih: {
                type: 'select', label: 'IH (Holding Current)', default: '30mA',
                options: ['10mA', '20mA', '30mA', '50mA', '75mA'], unit: ''
            },
            quadrantOperation: {
                type: 'select', label: 'Quadrant Operation', default: 'All 4 Quadrants',
                options: ['All 4 Quadrants', 'Quadrant I-II-III (Snubberless)'], unit: ''
            },
            dvdt: {
                type: 'select', label: 'dv/dt Critical Rise', default: '50V/µs',
                options: ['10V/µs', '50V/µs', '100V/µs', '500V/µs', '1000V/µs (Snubberless)'], unit: ''
            },
            diCommutating: {
                type: 'select', label: 'dI/dt Commutating', default: '10A/ms',
                options: ['5A/ms', '10A/ms', '20A/ms', '50A/ms'], unit: ''
            },
            thermalResistance: {
                type: 'select', label: 'Rth(j-c)', default: '2°C/W',
                options: ['0.8°C/W', '1.5°C/W', '2°C/W', '3°C/W', '5°C/W'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'TO-220',
                options: ['TO-92', 'TO-220', 'TO-220AB Isolated', 'D²PAK', 'TOP-3'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60747-6',
                options: ['IEC 60747-6', 'JEDEC'], unit: ''
            }
        },
        defaultValue: '',
        description: 'TRIAC'
    },
    DIAC: {
        label: 'DIAC',
        category: 'Semiconductors - Thyristors',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            vbo: {
                type: 'select', label: 'VBO (Breakover Voltage)', default: '32V',
                options: ['20V', '28V', '32V', '36V', '40V'], unit: ''
            },
            vboSymmetry: {
                type: 'select', label: 'VBO Symmetry', default: '±3V',
                options: ['±2V', '±3V', '±5V'], unit: ''
            },
            ibo: {
                type: 'select', label: 'IBO (Breakover Current)', default: '200µA',
                options: ['50µA', '100µA', '200µA', '500µA'], unit: ''
            },
            iMAX: {
                type: 'select', label: 'I(MAX) Peak Current', default: '2A',
                options: ['1A', '2A', '5A'], unit: ''
            },
            dvdt: {
                type: 'select', label: 'dv/dt', default: '50V/µs',
                options: ['10V/µs', '50V/µs', '100V/µs'], unit: ''
            },
            capacitance: {
                type: 'select', label: 'Capacitance', default: '10pF',
                options: ['5pF', '10pF', '15pF', '20pF'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +125°C',
                options: ['-40 to +100°C', '-40 to +125°C', '-55 to +150°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DO-35',
                options: ['DO-35', 'DO-204', 'SOT-23', 'SOD-123'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'TRIAC Trigger',
                options: ['TRIAC Trigger', 'Voltage Trigger', 'Timing Circuit'], unit: ''
            }
        },
        defaultValue: '',
        description: 'DIAC'
    },

    // ==================== ICs ====================
    COMPARATOR: {
        label: 'Comparator',
        category: 'Integrated Circuits - Analog',
        w: 80, h: 80,
        terminals: [{ x: 0, y: 20 }, { x: 0, y: 60 }, { x: 80, y: 40 }],
        properties: {
            type: {
                type: 'select', label: 'Type', default: 'General Purpose',
                options: ['General Purpose', 'High Speed', 'Precision', 'Low Power', 'Window Comparator', 'Dual/Quad'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage', default: '±15V',
                options: ['Single 5V', 'Single 3.3V', '±5V', '±15V', '2.7-36V (Wide Range)'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Response Time', default: '1.3µs',
                options: ['5ns', '10ns', '40ns', '300ns', '1.3µs', '10µs'], unit: ''
            },
            inputOffsetVoltage: {
                type: 'select', label: 'Input Offset Voltage', default: '5mV',
                options: ['0.5mV', '2mV', '5mV', '10mV'], unit: ''
            },
            inputBiasCurrent: {
                type: 'select', label: 'Input Bias Current', default: '250nA',
                options: ['1pA', '50pA', '250nA', '500nA', '2µA'], unit: ''
            },
            hysteresis: {
                type: 'select', label: 'Hysteresis', default: 'None',
                options: ['None', 'Built-in 5mV', 'Built-in 10mV', 'External Programmable'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Open-Collector',
                options: ['Open-Collector', 'Open-Drain', 'Push-Pull', 'TTL', 'CMOS'], unit: ''
            },
            outputVoltageSwing: {
                type: 'select', label: 'Output Voltage Swing', default: '0-5V',
                options: ['0-5V', '0-15V', '0-Vcc', 'Rail-to-Rail'], unit: ''
            },
            commonModeRange: {
                type: 'select', label: 'Common Mode Range', default: 'Vcc-1.5V',
                options: ['0 to Vcc-1.5V', '0 to Vcc-0.2V', 'Rail-to-Rail'], unit: ''
            },
            numberOfComparators: {
                type: 'select', label: 'Number of Comparators', default: '1',
                options: ['1', '2 (Dual)', '4 (Quad)'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-8',
                options: ['DIP-8', 'DIP-14', 'SOIC-8', 'SOT-23-5', 'MSOP-8'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Comparator'
    },

    // ==================== LOGIC GATES ====================
    AND_GATE: {
        label: 'AND Gate',
        category: 'Digital Logic - Basic Gates',
        w: 70, h: 50,
        terminals: [{ x: 0, y: 15 }, { x: 0, y: 35 }, { x: 70, y: 25 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4', '8'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '4',
                options: ['1', '2', '3', '4', '6'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'DIP-16', 'SOIC-14', 'TSSOP-14', 'SSOP-14', 'QFN-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'AND Gate'
    },
    OR_GATE: {
        label: 'OR Gate',
        category: 'Digital Logic - Basic Gates',
        w: 70, h: 50,
        terminals: [{ x: 0, y: 15 }, { x: 0, y: 35 }, { x: 70, y: 25 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4', '8'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '4',
                options: ['1', '2', '3', '4', '6'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'DIP-16', 'SOIC-14', 'TSSOP-14', 'SSOP-14', 'QFN-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'OR Gate'
    },
    NOT_GATE: {
        label: 'NOT Gate',
        category: 'Digital Logic - Basic Gates',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '6',
                options: ['1', '2', '4', '6'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'SOIC-14', 'TSSOP-14', 'SSOP-14', 'SC-70-5'], unit: ''
            }
        },
        defaultValue: '',
        description: 'NOT Gate'
    },
    NAND_GATE: {
        label: 'NAND Gate',
        category: 'Digital Logic - Basic Gates',
        w: 70, h: 50,
        terminals: [{ x: 0, y: 15 }, { x: 0, y: 35 }, { x: 70, y: 25 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4', '8'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '4',
                options: ['1', '2', '3', '4', '6'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'DIP-16', 'SOIC-14', 'TSSOP-14', 'SSOP-14', 'QFN-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'NAND Gate'
    },
    NOR_GATE: {
        label: 'NOR Gate',
        category: 'Digital Logic - Basic Gates',
        w: 70, h: 50,
        terminals: [{ x: 0, y: 15 }, { x: 0, y: 35 }, { x: 70, y: 25 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4', '8'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '4',
                options: ['1', '2', '3', '4', '6'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'DIP-16', 'SOIC-14', 'TSSOP-14', 'SSOP-14', 'QFN-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'NOR Gate'
    },
    XOR_GATE: {
        label: 'XOR Gate',
        category: 'Digital Logic - Basic Gates',
        w: 70, h: 50,
        terminals: [{ x: 0, y: 15 }, { x: 0, y: 35 }, { x: 70, y: 25 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '4',
                options: ['2', '3', '4'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'SOIC-14', 'TSSOP-14', 'SSOP-14'], unit: ''
            }
        },
        defaultValue: '',
        description: 'XOR Gate'
    },
    XNOR_GATE: {
        label: 'XNOR Gate',
        category: 'Digital Logic - Basic Gates',
        w: 70, h: 50,
        terminals: [{ x: 0, y: 15 }, { x: 0, y: 35 }, { x: 70, y: 25 }],
        properties: {
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC (CMOS)',
                options: ['74xx (TTL)', '74LS (Low Power Schottky)', '74HCT (CMOS TTL)', '74HC (CMOS)', '74AC (Advanced CMOS)', '74AHC', '4000 Series CMOS'], unit: ''
            },
            numberOfInputs: {
                type: 'select', label: 'Number of Inputs', default: '2',
                options: ['2', '3', '4'], unit: ''
            },
            gatesPerPackage: {
                type: 'select', label: 'Gates per Package', default: '4',
                options: ['2', '3', '4'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '10ns',
                options: ['3ns', '5ns', '7ns', '10ns', '15ns', '25ns', '50ns', '100ns'], unit: ''
            },
            outputDriveCapability: {
                type: 'select', label: 'Fan-Out', default: '10',
                options: ['10', '20', '50', '100', '200'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V (CMOS)', '4.5-5.5V (TTL)'], unit: ''
            },
            inputHighVoltage: {
                type: 'select', label: 'VIH (Input High)', default: '2.0V',
                options: ['2.0V (TTL)', '3.5V (CMOS 5V)', '0.7Vcc (CMOS)'], unit: ''
            },
            inputLowVoltage: {
                type: 'select', label: 'VIL (Input Low)', default: '0.8V',
                options: ['0.8V (TTL)', '1.0V (CMOS 5V)', '0.3Vcc (CMOS)'], unit: ''
            },
            outputHighVoltage: {
                type: 'select', label: 'VOH (Output High)', default: '2.4V',
                options: ['2.4V (TTL)', '4.4V (CMOS 5V)', 'Vcc-0.1V (CMOS)'], unit: ''
            },
            outputLowVoltage: {
                type: 'select', label: 'VOL (Output Low)', default: '0.4V',
                options: ['0.4V (TTL)', '0.1V (CMOS)', '0.33V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power per Gate', default: '1mW',
                options: ['0.01µW (Static CMOS)', '1mW', '2mW', '10mW (TTL)', '20mW'], unit: ''
            },
            package: {
                type: 'select', label: 'Package Type', default: 'DIP-14',
                options: ['DIP-14', 'SOIC-14', 'TSSOP-14', 'SSOP-14'], unit: ''
            }
        },
        defaultValue: '',
        description: 'XNOR Gate'
    },

    // ==================== COMBINATIONAL ====================
    MULTIPLEXER: {
        label: 'Multiplexer',
        category: 'Digital Logic - Combinational',
        w: 80, h: 100,
        terminals: [
            { x: 0, y: 25 }, { x: 0, y: 50 }, { x: 0, y: 75 },
            { x: 80, y: 50 }
        ],
        properties: {
            muxType: {
                type: 'select', label: 'MUX Type', default: '4-to-1',
                options: ['2-to-1', '4-to-1', '8-to-1', '16-to-1'], unit: ''
            },
            dataWidth: {
                type: 'select', label: 'Data Width', default: '1-bit',
                options: ['1-bit', '2-bit', '4-bit', '8-bit'], unit: ''
            },
            selectLines: {
                type: 'select', label: 'Select Lines', default: '2',
                options: ['1', '2', '3', '4'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT', '4000 Series'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '12ns',
                options: ['5ns', '8ns', '12ns', '20ns', '50ns'], unit: ''
            },
            enableControl: {
                type: 'select', label: 'Enable Control', default: 'Active Low',
                options: ['None', 'Active Low', 'Active High', 'Dual Enable'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Standard',
                options: ['Standard', 'Three-State', 'Open-Collector'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power Consumption', default: '1mW',
                options: ['0.5mW', '1mW', '2mW', '5mW'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-14', 'DIP-16', 'DIP-24', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'MUX'
    },
    DEMULTIPLEXER: {
        label: 'Demultiplexer',
        category: 'Digital Logic - Combinational',
        w: 80, h: 100,
        terminals: [
            { x: 0, y: 50 },
            { x: 80, y: 25 }, { x: 80, y: 75 }
        ],
        properties: {
            demuxType: {
                type: 'select', label: 'DEMUX Type', default: '1-to-4',
                options: ['1-to-2', '1-to-4', '1-to-8', '1-to-16'], unit: ''
            },
            dataWidth: {
                type: 'select', label: 'Data Width', default: '1-bit',
                options: ['1-bit', '2-bit', '4-bit', '8-bit'], unit: ''
            },
            selectLines: {
                type: 'select', label: 'Select Lines', default: '2',
                options: ['1', '2', '3', '4'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT', '4000 Series'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '15ns',
                options: ['5ns', '10ns', '15ns', '25ns', '50ns'], unit: ''
            },
            enableControl: {
                type: 'select', label: 'Enable Control', default: 'Active Low',
                options: ['Active Low', 'Active High'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Standard',
                options: ['Standard', 'Three-State', 'Open-Collector'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            powerConsumption: {
                type: 'select', label: 'Power Consumption', default: '1mW',
                options: ['0.5mW', '1mW', '2mW', '5mW'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-14', 'DIP-16', 'DIP-24', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'DEMUX'
    },
    DECODER: {
        label: 'Decoder',
        category: 'Digital Logic - Combinational',
        w: 80, h: 100,
        terminals: [],
        properties: {
            decoderType: {
                type: 'select', label: 'Decoder Type', default: '3-to-8 Line',
                options: ['2-to-4 Line', '3-to-8 Line', '4-to-16 Line', 'BCD-to-Decimal', 'BCD-to-7-Segment'], unit: ''
            },
            inputLines: {
                type: 'select', label: 'Input Lines', default: '3',
                options: ['2', '3', '4'], unit: ''
            },
            outputLines: {
                type: 'select', label: 'Output Lines', default: '8',
                options: ['4', '7', '8', '10', '16'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '20ns',
                options: ['10ns', '15ns', '20ns', '30ns', '50ns'], unit: ''
            },
            enableInputs: {
                type: 'select', label: 'Enable Inputs', default: 'Triple (3 Enable)',
                options: ['None', 'Single', 'Dual', 'Triple (3 Enable)'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Active Low',
                options: ['Active Low', 'Active High', 'Open-Collector'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-16', 'DIP-24', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Decoder'
    },
    ENCODER: {
        label: 'Encoder',
        category: 'Digital Logic - Combinational',
        w: 80, h: 100,
        terminals: [],
        properties: {
            encoderType: {
                type: 'select', label: 'Encoder Type', default: '8-to-3 Priority',
                options: ['4-to-2 Line', '8-to-3 Line', '8-to-3 Priority', '10-to-4 BCD', 'Decimal-to-BCD'], unit: ''
            },
            inputLines: {
                type: 'select', label: 'Input Lines', default: '8',
                options: ['4', '8', '10'], unit: ''
            },
            outputLines: {
                type: 'select', label: 'Output Lines', default: '3',
                options: ['2', '3', '4'], unit: ''
            },
            priorityEncoding: {
                type: 'select', label: 'Priority Encoding', default: 'Yes',
                options: ['No', 'Yes (Highest Priority)'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '20ns',
                options: ['10ns', '15ns', '20ns', '30ns', '50ns'], unit: ''
            },
            enableInput: {
                type: 'select', label: 'Enable Input', default: 'Active Low',
                options: ['None', 'Active Low', 'Active High'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-14', 'DIP-16', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Encoder'
    },
    ADDER: {
        label: 'Full Adder',
        category: 'Digital Logic - Combinational',
        w: 80, h: 80,
        terminals: [],
        properties: {
            adderType: {
                type: 'select', label: 'Adder Type', default: '4-bit Full Adder',
                options: ['1-bit Full Adder', '4-bit Full Adder', '8-bit Adder', '4-bit Adder/Subtractor'], unit: ''
            },
            bitWidth: {
                type: 'select', label: 'Bit Width', default: '4',
                options: ['1', '4', '8', '16'], unit: ''
            },
            carryConfiguration: {
                type: 'select', label: 'Carry Configuration', default: 'Ripple Carry',
                options: ['Ripple Carry', 'Look-Ahead Carry', 'Carry Save'], unit: ''
            },
            arithmeticMode: {
                type: 'select', label: 'Arithmetic Mode', default: 'Add Only',
                options: ['Add Only', 'Add/Subtract', 'ALU (Add/Sub/AND/OR)'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '25ns',
                options: ['10ns', '15ns', '25ns', '40ns', '60ns'], unit: ''
            },
            carryPropagationDelay: {
                type: 'select', label: 'Carry Propagation', default: '100ns',
                options: ['40ns (Look-Ahead)', '60ns', '100ns (Ripple)', '160ns'], unit: ''
            },
            carryOutputs: {
                type: 'select', label: 'Carry Outputs', default: 'Carry Out',
                options: ['Carry Out', 'Carry Generate/Propagate'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-14', 'DIP-16', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Full Adder'
    },

    // ==================== SEQUENTIAL ====================
    FLIPFLOP_D: {
        label: 'D Flip-Flop',
        category: 'Digital Logic - Sequential',
        w: 80, h: 80,
        terminals: [
            { x: 0, y: 20 }, { x: 0, y: 60 },
            { x: 80, y: 20 }, { x: 80, y: 60 }
        ],
        properties: {
            flipflopType: {
                type: 'select', label: 'Type', default: 'Dual D FF',
                options: ['Single D FF', 'Dual D FF', 'Quad D FF', 'Octal D FF'], unit: ''
            },
            clockTrigger: {
                type: 'select', label: 'Clock Trigger', default: 'Positive Edge',
                options: ['Positive Edge', 'Negative Edge', 'Level-Triggered'], unit: ''
            },
            resetType: {
                type: 'select', label: 'Reset Type', default: 'Asynchronous',
                options: ['None', 'Asynchronous (Async)', 'Synchronous (Sync)', 'Both'], unit: ''
            },
            setType: {
                type: 'select', label: 'Set Type', default: 'Asynchronous',
                options: ['None', 'Asynchronous (Preset)', 'Synchronous'], unit: ''
            },
            outputConfiguration: {
                type: 'select', label: 'Output Config', default: 'Q and ̅Q',
                options: ['Q Only', 'Q and ̅Q (Complementary)'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT', '4000 Series'], unit: ''
            },
            maxClockFrequency: {
                type: 'select', label: 'Max Clock Frequency', default: '50MHz',
                options: ['10MHz', '25MHz', '50MHz', '100MHz', '200MHz'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '15ns',
                options: ['5ns', '10ns', '15ns', '25ns', '40ns'], unit: ''
            },
            setupTime: {
                type: 'select', label: 'Setup Time (tsu)', default: '10ns',
                options: ['3ns', '5ns', '10ns', '20ns'], unit: ''
            },
            holdTime: {
                type: 'select', label: 'Hold Time (th)', default: '5ns',
                options: ['0ns', '2ns', '5ns', '10ns'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-14',
                options: ['DIP-14', 'DIP-16', 'SOIC-14', 'TSSOP-14'], unit: ''
            }
        },
        defaultValue: '',
        description: 'D Flip-Flop'
    },
    FLIPFLOP_JK: {
        label: 'JK Flip-Flop',
        category: 'Digital Logic - Sequential',
        w: 80, h: 80,
        terminals: [
            { x: 0, y: 20 }, { x: 0, y: 60 },
            { x: 80, y: 20 }, { x: 80, y: 60 }
        ],
        properties: {
            flipflopType: {
                type: 'select', label: 'Type', default: 'Dual JK FF',
                options: ['Single JK FF', 'Dual JK FF', 'Quad JK FF'], unit: ''
            },
            clockTrigger: {
                type: 'select', label: 'Clock Trigger', default: 'Negative Edge',
                options: ['Positive Edge', 'Negative Edge', 'Master-Slave'], unit: ''
            },
            resetType: {
                type: 'select', label: 'Reset Type', default: 'Asynchronous',
                options: ['None', 'Asynchronous (Async)', 'Synchronous (Sync)', 'Both'], unit: ''
            },
            setType: {
                type: 'select', label: 'Set Type', default: 'Asynchronous',
                options: ['None', 'Asynchronous (Preset)', 'Synchronous'], unit: ''
            },
            outputConfiguration: {
                type: 'select', label: 'Output Config', default: 'Q and ̅Q',
                options: ['Q Only', 'Q and ̅Q (Complementary)'], unit: ''
            },
            toggleMode: {
                type: 'select', label: 'Toggle Mode (J=K=1)', default: 'Enabled',
                options: ['Enabled', 'Disabled'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74LS',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT'], unit: ''
            },
            maxClockFrequency: {
                type: 'select', label: 'Max Clock Frequency', default: '30MHz',
                options: ['10MHz', '20MHz', '30MHz', '50MHz', '100MHz'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '20ns',
                options: ['10ns', '15ns', '20ns', '30ns', '50ns'], unit: ''
            },
            setupTime: {
                type: 'select', label: 'Setup Time (tsu)', default: '15ns',
                options: ['5ns', '10ns', '15ns', '25ns'], unit: ''
            },
            holdTime: {
                type: 'select', label: 'Hold Time (th)', default: '5ns',
                options: ['0ns', '3ns', '5ns', '10ns'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['5V', '4.5-5.5V'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-14',
                options: ['DIP-14', 'DIP-16', 'SOIC-14', 'TSSOP-14'], unit: ''
            }
        },
        defaultValue: '',
        description: 'JK Flip-Flop'
    },
    FLIPFLOP_T: {
        label: 'T Flip-Flop',
        category: 'Digital Logic - Sequential',
        w: 80, h: 80,
        terminals: [
            { x: 0, y: 40 },
            { x: 80, y: 20 }, { x: 80, y: 60 }
        ],
        properties: {
            flipflopType: {
                type: 'select', label: 'Type', default: 'Dual T FF',
                options: ['Single T FF', 'Dual T FF', 'Quad T FF'], unit: ''
            },
            clockTrigger: {
                type: 'select', label: 'Clock Trigger', default: 'Positive Edge',
                options: ['Positive Edge', 'Negative Edge'], unit: ''
            },
            resetType: {
                type: 'select', label: 'Reset Type', default: 'Asynchronous',
                options: ['None', 'Asynchronous', 'Synchronous'], unit: ''
            },
            outputConfiguration: {
                type: 'select', label: 'Output Config', default: 'Q and ̅Q',
                options: ['Q Only', 'Q and ̅Q (Complementary)'], unit: ''
            },
            toggleInput: {
                type: 'select', label: 'Toggle Input', default: 'T Input',
                options: ['T Input', 'Enable Input (T=1 Always)'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT'], unit: ''
            },
            maxClockFrequency: {
                type: 'select', label: 'Max Clock Frequency', default: '50MHz',
                options: ['20MHz', '30MHz', '50MHz', '100MHz'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay (tpd)', default: '15ns',
                options: ['8ns', '12ns', '15ns', '25ns', '40ns'], unit: ''
            },
            setupTime: {
                type: 'select', label: 'Setup Time (tsu)', default: '10ns',
                options: ['5ns', '10ns', '15ns'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            operatingTemp: {
                type: 'select', label: 'Operating Temp', default: '-40 to +85°C',
                options: ['-40 to +85°C', '-55 to +125°C'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-14',
                options: ['DIP-14', 'SOIC-14', 'TSSOP-14'], unit: ''
            }
        },
        defaultValue: '',
        description: 'T Flip-Flop'
    },
    COUNTER: {
        label: 'Counter',
        category: 'Digital Logic - Sequential',
        w: 80, h: 80,
        terminals: [],
        properties: {
            counterType: {
                type: 'select', label: 'Counter Type', default: '4-bit Binary',
                options: ['4-bit Binary', '8-bit Binary', 'BCD (Decade)', '4-bit Up/Down', 'Presettable'], unit: ''
            },
            bitWidth: {
                type: 'select', label: 'Bit Width', default: '4',
                options: ['4', '8', '12', '16'], unit: ''
            },
            countMode: {
                type: 'select', label: 'Count Mode', default: 'Up',
                options: ['Up', 'Down', 'Up/Down Selectable'], unit: ''
            },
            modulus: {
                type: 'select', label: 'Modulus', default: '16 (MOD-16)',
                options: ['10 (BCD)', '12 (MOD-12)', '16 (MOD-16)', '60 (MOD-60)', '256 (MOD-256)', 'Programmable'], unit: ''
            },
            clockTrigger: {
                type: 'select', label: 'Clock Trigger', default: 'Positive Edge',
                options: ['Positive Edge', 'Negative Edge'], unit: ''
            },
            resetType: {
                type: 'select', label: 'Reset Type', default: 'Asynchronous',
                options: ['Asynchronous', 'Synchronous', 'Both'], unit: ''
            },
            presetCapability: {
                type: 'select', label: 'Preset Capability', default: 'No',
                options: ['No', 'Yes (Parallel Load)', 'Yes (Synchronous Load)'], unit: ''
            },
            carryOutput: {
                type: 'select', label: 'Carry/Borrow Output', default: 'Terminal Count (TC)',
                options: ['None', 'Terminal Count (TC)', 'Ripple Carry Out (RCO)'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT', '4000 Series'], unit: ''
            },
            maxClockFrequency: {
                type: 'select', label: 'Max Clock Frequency', default: '30MHz',
                options: ['5MHz', '10MHz', '25MHz', '30MHz', '50MHz', '100MHz'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '25ns',
                options: ['10ns', '20ns', '25ns', '40ns', '60ns'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage (Vcc)', default: '5V',
                options: ['3.3V', '5V', '2-6V'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-14', 'DIP-16', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Counter'
    },
    SHIFT_REGISTER: {
        label: 'Shift Register',
        category: 'Digital Logic - Sequential',
        w: 100, h: 80,
        terminals: [],
        properties: {
            shiftRegisterType: {
                type: 'select', label: 'Type', default: '8-bit SIPO',
                options: ['4-bit SISO', '8-bit SISO', '4-bit SIPO', '8-bit SIPO', '4-bit PISO', '8-bit PISO', 'Universal (PIPO/SISO/SIPO/PISO)'], unit: ''
            },
            bitWidth: {
                type: 'select', label: 'Bit Width', default: '8',
                options: ['4', '8', '16', '32'], unit: ''
            },
            shiftDirection: {
                type: 'select', label: 'Shift Direction', default: 'Left',
                options: ['Left Only', 'Right Only', 'Left/Right Bidirectional'], unit: ''
            },
            dataInput: {
                type: 'select', label: 'Data Input', default: 'Serial',
                options: ['Serial', 'Parallel', 'Serial and Parallel'], unit: ''
            },
            dataOutput: {
                type: 'select', label: 'Data Output', default: 'Parallel',
                options: ['Serial', 'Parallel', 'Serial and Parallel'], unit: ''
            },
            clockTrigger: {
                type: 'select', label: 'Clock Trigger', default: 'Positive Edge',
                options: ['Positive Edge', 'Negative Edge'], unit: ''
            },
            resetType: {
                type: 'select', label: 'Reset Type', default: 'Asynchronous',
                options: ['None', 'Asynchronous', 'Synchronous'], unit: ''
            },
            parallelLoadEnable: {
                type: 'select', label: 'Parallel Load', default: 'Synchronous',
                options: ['No', 'Synchronous', 'Asynchronous'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'Three-State',
                options: ['Standard', 'Three-State'], unit: ''
            },
            logicFamily: {
                type: 'select', label: 'Logic Family', default: '74HC',
                options: ['74xx (TTL)', '74LS', '74HC (CMOS)', '74HCT', '4000 Series'], unit: ''
            },
            maxClockFrequency: {
                type: 'select', label: 'Max Clock Frequency', default: '50MHz',
                options: ['10MHz', '25MHz', '50MHz', '100MHz'], unit: ''
            },
            propagationDelay: {
                type: 'select', label: 'Propagation Delay', default: '20ns',
                options: ['10ns', '15ns', '20ns', '30ns', '50ns'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-16',
                options: ['DIP-16', 'DIP-20', 'SOIC-16', 'TSSOP-16'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Shift Register'
    },

    // ==================== DISPLAY/IO ====================
    SEVEN_SEGMENT: {
        label: '7-Segment Display',
        category: 'Digital - I/O & Display',
        w: 60, h: 80,
        terminals: [],
        properties: {
            numberOfDigits: {
                type: 'select', label: 'Number of Digits', default: '1',
                options: ['1', '2', '3', '4', '6', '8'], unit: ''
            },
            displayType: {
                type: 'select', label: 'Display Type', default: 'LED Red',
                options: ['LED Red', 'LED Green', 'LED Blue', 'LED White', 'LCD', 'OLED'], unit: ''
            },
            digitHeight: {
                type: 'select', label: 'Digit Height', default: '0.56 inch (14mm)',
                options: ['0.28" (7mm)', '0.36" (9mm)', '0.56" (14mm)', '0.8" (20mm)', '1.0" (25mm)', '2.3" (58mm)'], unit: ''
            },
            commonConfiguration: {
                type: 'select', label: 'Common Config', default: 'Common Cathode',
                options: ['Common Cathode', 'Common Anode'], unit: ''
            },
            forwardVoltage: {
                type: 'select', label: 'Forward Voltage', default: '2.0V',
                options: ['1.8V', '2.0V', '2.1V', '3.2V (Blue/White)'], unit: ''
            },
            forwardCurrent: {
                type: 'select', label: 'Forward Current', default: '20mA',
                options: ['10mA', '20mA', '25mA', '30mA'], unit: ''
            },
            brightness: {
                type: 'select', label: 'Brightness', default: '10 mcd',
                options: ['5 mcd', '10 mcd', '20 mcd', '50 mcd', '100 mcd'], unit: ''
            },
            decimalPoint: {
                type: 'select', label: 'Decimal Point', default: 'Yes',
                options: ['No', 'Yes', 'Left DP', 'Right DP'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP',
                options: ['DIP', 'SMD', 'Through-Hole'], unit: ''
            }
        },
        defaultValue: '',
        description: '7-Segment Display'
    },
    LED_INDICATOR: {
        label: 'LED Indicator',
        category: 'Digital - I/O & Display',
        w: 30, h: 30,
        terminals: [{ x: 15, y: 0 }, { x: 15, y: 30 }],
        properties: {
            ledColor: {
                type: 'select', label: 'LED Color', default: 'Red',
                options: ['Red', 'Green', 'Yellow', 'Blue', 'White', 'RGB', 'Amber'], unit: ''
            },
            ledSize: {
                type: 'select', label: 'LED Size', default: '5mm',
                options: ['3mm', '5mm', '8mm', '10mm', '0603 SMD', '0805 SMD', '1206 SMD'], unit: ''
            },
            forwardVoltage: {
                type: 'select', label: 'Forward Voltage (Vf)', default: '2.0V',
                options: ['1.8V (Red)', '2.0V (Red)', '2.1V (Green)', '3.0V (Blue)', '3.2V (White)'], unit: ''
            },
            forwardCurrent: {
                type: 'select', label: 'Forward Current (If)', default: '20mA',
                options: ['10mA', '20mA', '30mA', '50mA'], unit: ''
            },
            brightness: {
                type: 'select', label: 'Luminous Intensity', default: '1000 mcd',
                options: ['100 mcd', '500 mcd', '1000 mcd', '5000 mcd', '10000 mcd'], unit: ''
            },
            viewingAngle: {
                type: 'select', label: 'Viewing Angle', default: '60°',
                options: ['30°', '60°', '120°', '160°'], unit: ''
            },
            lensType: {
                type: 'select', label: 'Lens Type', default: 'Clear',
                options: ['Clear', 'Diffused', 'Water Clear'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Through-Hole',
                options: ['Through-Hole', 'SMD', 'Panel Mount'], unit: ''
            }
        },
        defaultValue: '',
        description: 'LED Indicator'
    },
    BUZZER: {
        label: 'Buzzer',
        category: 'Digital - I/O & Display',
        w: 40, h: 40,
        terminals: [{ x: 20, y: 0 }, { x: 20, y: 40 }],
        properties: {
            buzzerType: {
                type: 'select', label: 'Buzzer Type', default: 'Piezo (Active)',
                options: ['Piezo (Active)', 'Piezo (Passive)', 'Electromagnetic', 'Magnetic'], unit: ''
            },
            operatingVoltage: {
                type: 'select', label: 'Operating Voltage', default: '5V DC',
                options: ['3V DC', '5V DC', '6V DC', '9V DC', '12V DC', '24V DC'], unit: ''
            },
            frequency: {
                type: 'select', label: 'Frequency', default: '2.3 kHz',
                options: ['400 Hz', '1 kHz', '2 kHz', '2.3 kHz', '3 kHz', '4 kHz', 'Variable (Passive)'], unit: ''
            },
            soundOutput: {
                type: 'select', label: 'Sound Output', default: '85 dB',
                options: ['70 dB', '75 dB', '80 dB', '85 dB', '90 dB', '95 dB', '100 dB'], unit: ''
            },
            current: {
                type: 'select', label: 'Current Draw', default: '30 mA',
                options: ['10 mA', '20 mA', '30 mA', '50 mA', '100 mA'], unit: ''
            },
            tone: {
                type: 'select', label: 'Tone', default: 'Continuous',
                options: ['Continuous', 'Pulsed', 'Warble', 'Siren', 'Programmable'], unit: ''
            },
            diameter: {
                type: 'select', label: 'Diameter', default: '12mm',
                options: ['9mm', '12mm', '14mm', '16mm', '23mm', '30mm'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'PCB Mount',
                options: ['PCB Mount', 'Panel Mount', 'Wire Leads'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60529',
                options: ['IEC 60529', 'RoHS Compliant'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Buzzer'
    },
    CLOCK: {
        label: 'Clock Generator',
        category: 'Digital - I/O & Display',
        w: 60, h: 60,
        terminals: [{ x: 60, y: 30 }],
        properties: {
            frequencyRange: {
                type: 'select', label: 'Frequency Range', default: '1 MHz',
                options: ['32.768 kHz', '1 MHz', '10 MHz', '25 MHz', '50 MHz', '100 MHz', '156.25 MHz', 'Programmable'], unit: ''
            },
            oscillatorType: {
                type: 'select', label: 'Oscillator Type', default: 'Crystal (XTAL)',
                options: ['RC', 'Crystal (XTAL)', 'MEMS', 'TCXO', 'OCXO', 'VCXO'], unit: ''
            },
            dutyCycle: {
                type: 'select', label: 'Duty Cycle', default: '50%',
                options: ['45%', '50%', '55%', 'Adjustable'], unit: ''
            },
            outputType: {
                type: 'select', label: 'Output Type', default: 'CMOS',
                options: ['TTL', 'CMOS', 'LVDS', 'LVPECL', 'HCSL', 'Differential'], unit: ''
            },
            outputLevels: {
                type: 'select', label: 'Output Levels', default: '0-3.3V',
                options: ['0-3.3V', '0-5V', 'Differential'], unit: ''
            },
            jitter: {
                type: 'select', label: 'Jitter (RMS)', default: '1 ps',
                options: ['0.1 ps', '0.5 ps', '1 ps', '5 ps', '10 ps'], unit: ''
            },
            frequencyStability: {
                type: 'select', label: 'Frequency Stability', default: '±50 ppm',
                options: ['±10 ppm', '±20 ppm', '±50 ppm', '±100 ppm'], unit: ''
            },
            supplyVoltage: {
                type: 'select', label: 'Supply Voltage', default: '3.3V',
                options: ['1.8V', '2.5V', '3.3V', '5V'], unit: ''
            },
            package: {
                type: 'select', label: 'Package', default: 'DIP-8',
                options: ['DIP-8', 'DIP-14', 'SOIC-8', 'TSSOP-8', '5x7 SMD', '7x5 SMD'], unit: ''
            }
        },
        defaultValue: '1MHz',
        description: 'Clock'
    },

    // ==================== SWITCHES ====================
    SWITCH_TOGGLE: {
        label: 'Toggle Switch',
        category: 'Switches & Relays',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            poleConfiguration: {
                type: 'select', label: 'Pole Configuration', default: 'SPDT',
                options: ['SPST', 'SPDT', 'DPST', 'DPDT', '3PDT', '4PDT'], unit: ''
            },
            positions: {
                type: 'select', label: 'Positions', default: '2 Position (ON-ON)',
                options: ['2 Position (ON-ON)', '3 Position (ON-OFF-ON)', '3 Position (ON-ON-ON)'], unit: ''
            },
            actuationType: {
                type: 'select', label: 'Actuation', default: 'Toggle',
                options: ['Toggle', 'Bat Handle', 'Paddle', 'Lever'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '6A @ 125V AC',
                options: ['3A @ 125V AC', '6A @ 125V AC', '10A @ 125V AC', '15A @ 125V AC', '20A @ 125V AC'], unit: ''
            },
            terminalType: {
                type: 'select', label: 'Terminal Type', default: 'Solder Lug',
                options: ['Solder Lug', 'Screw Terminal', 'Quick Connect', 'PCB Mount'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '50k ops',
                options: ['25k ops', '50k ops', '100k ops', '500k ops'], unit: ''
            },
            momentary: {
                type: 'select', label: 'Momentary Action', default: 'No',
                options: ['No', 'Yes (Spring Return)'], unit: ''
            },
            mountingHole: {
                type: 'select', label: 'Mounting Hole', default: '12mm',
                options: ['6mm', '12mm', '15mm'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'UL 1054',
                options: ['UL 1054', 'CSA C22.2', 'IEC 61058'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Toggle Switch'
    },
    SWITCH_SPST: {
        label: 'SPST Switch',
        category: 'Switches & Relays',
        w: 60, h: 40,
        terminals: [{ x: 0, y: 20 }, { x: 60, y: 20 }],
        properties: {
            actuationType: {
                type: 'select', label: 'Actuation Type', default: 'Rocker',
                options: ['Toggle', 'Rocker', 'Pushbutton', 'Slide', 'Rotary', 'DIP'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '6A @ 125V AC',
                options: ['1A @ 125V AC', '3A @ 125V AC', '6A @ 125V AC', '10A @ 125V AC', '15A @ 125V AC', '20A @ 125V AC'], unit: ''
            },
            contactType: {
                type: 'select', label: 'Contact Type', default: 'Silver Alloy',
                options: ['Silver', 'Silver Alloy', 'Gold Plated'], unit: ''
            },
            terminalType: {
                type: 'select', label: 'Terminal Type', default: 'Solder Lug',
                options: ['Solder Lug', 'Quick Connect', 'PCB Mount', 'Screw Terminal'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '50k ops',
                options: ['10k ops', '25k ops', '50k ops', '100k ops'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Panel Mount',
                options: ['Panel Mount', 'PCB Through-Hole', 'SMD', 'Chassis Mount'], unit: ''
            },
            ipRating: {
                type: 'select', label: 'IP Rating', default: 'IP40',
                options: ['IP00', 'IP40', 'IP54', 'IP67'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'UL 1054',
                options: ['UL 1054', 'IEC 61058', 'CSA C22.2'], unit: ''
            }
        },
        defaultValue: '',
        description: 'SPST Switch'
    },
    SWITCH_SPDT: {
        label: 'SPDT Switch',
        category: 'Switches & Relays',
        w: 60, h: 60,
        terminals: [
            { x: 0, y: 30 },
            { x: 60, y: 15 }, { x: 60, y: 45 }
        ],
        properties: {
            actuationType: {
                type: 'select', label: 'Actuation Type', default: 'Toggle',
                options: ['Toggle', 'Rocker', 'Slide', 'Rotary', 'Lever'], unit: ''
            },
            positions: {
                type: 'select', label: 'Positions', default: '2 Position (ON-ON)',
                options: ['2 Position (ON-ON)', '3 Position (ON-OFF-ON)', '3 Position (ON-ON)', 'Momentary'], unit: ''
            },
            currentRating: {
                type: 'select', label: 'Current Rating', default: '6A @ 125V AC',
                options: ['1A @ 125V AC', '3A @ 125V AC', '6A @ 125V AC', '10A @ 125V AC', '15A @ 125V AC'], unit: ''
            },
            contactType: {
                type: 'select', label: 'Contact Type', default: 'Silver Alloy',
                options: ['Silver', 'Silver Alloy', 'Gold Plated'], unit: ''
            },
            terminalType: {
                type: 'select', label: 'Terminal Type', default: 'Solder Lug',
                options: ['Solder Lug', 'Quick Connect', 'PCB Mount', 'Screw Terminal'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '50k ops',
                options: ['25k ops', '50k ops', '100k ops', '500k ops'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'Panel Mount',
                options: ['Panel Mount', 'PCB Through-Hole', 'Chassis Mount'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'UL 1054',
                options: ['UL 1054', 'IEC 61058', 'CSA C22.2'], unit: ''
            }
        },
        defaultValue: '',
        description: 'SPDT Switch'
    },
    RELAY_SPDT: {
        label: 'SPDT Relay',
        category: 'Switches & Relays',
        w: 80, h: 80,
        terminals: [
            { x: 0, y: 20 }, { x: 0, y: 60 },
            { x: 80, y: 20 }, { x: 80, y: 40 }, { x: 80, y: 60 }
        ],
        properties: {
            coilVoltage: {
                type: 'select', label: 'Coil Voltage', default: '12V DC',
                options: ['5V DC', '6V DC', '9V DC', '12V DC', '24V DC', '48V DC', '110V AC', '230V AC'], unit: ''
            },
            coilPower: {
                type: 'select', label: 'Coil Power', default: '500mW',
                options: ['200mW', '360mW', '500mW', '1W', '2W'], unit: ''
            },
            coilResistance: {
                type: 'select', label: 'Coil Resistance', default: '288Ω',
                options: ['50Ω', '100Ω', '200Ω', '288Ω', '500Ω', '1kΩ', '5kΩ'], unit: ''
            },
            contactRating: {
                type: 'select', label: 'Contact Rating', default: '10A @ 250V AC',
                options: ['2A @ 30V DC', '5A @ 125V AC', '7A @ 250V AC', '10A @ 250V AC', '16A @ 250V AC'], unit: ''
            },
            contactMaterial: {
                type: 'select', label: 'Contact Material', default: 'AgNi',
                options: ['Silver (Ag)', 'Silver Nickel (AgNi)', 'Silver Cadmium Oxide (AgCdO)', 'Gold Plated'], unit: ''
            },
            operateTime: {
                type: 'select', label: 'Operate Time', default: '10ms',
                options: ['5ms', '10ms', '15ms', '20ms'], unit: ''
            },
            releaseTime: {
                type: 'select', label: 'Release Time', default: '5ms',
                options: ['3ms', '5ms', '10ms'], unit: ''
            },
            mechanicalLife: {
                type: 'select', label: 'Mechanical Life', default: '10M ops',
                options: ['1M ops', '5M ops', '10M ops', '20M ops', '100M ops'], unit: ''
            },
            electricalLife: {
                type: 'select', label: 'Electrical Life', default: '100k ops',
                options: ['50k ops', '100k ops', '200k ops', '500k ops'], unit: ''
            },
            mountingType: {
                type: 'select', label: 'Mounting', default: 'PCB',
                options: ['PCB', 'Socket', 'DIN Rail', 'Panel Mount'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 61810',
                options: ['IEC 61810', 'UL 508', 'EN 60255'], unit: ''
            }
        },
        defaultValue: '',
        description: 'SPDT Relay'
    },

    // ==================== OTHER ====================
    OPTOCOUPLER: {
        label: 'Optocoupler',
        category: 'Specialized & Other',
        w: 80, h: 80,
        terminals: [
            { x: 0, y: 20 }, { x: 0, y: 60 },
            { x: 80, y: 20 }, { x: 80, y: 60 }
        ],
        properties: {
            outputType: {
                type: 'select', label: 'Output Type', default: 'Transistor',
                options: ['Transistor (NPN)', 'Darlington', 'MOSFET', 'Triac', 'SCR', 'Logic Gate'], unit: ''
            },
            ctr: {
                type: 'select', label: 'CTR (Current Transfer Ratio)', default: '50-200%',
                options: ['20-50%', '50-200%', '100-300%', '200-400%', '300-600%'], unit: ''
            },
            isolationVoltage: {
                type: 'select', label: 'Isolation Voltage', default: '2500V RMS',
                options: ['1000V RMS', '2500V RMS', '3750V RMS', '5000V RMS', '7500V RMS'], unit: ''
            },
            inputCurrent: {
                type: 'select', label: 'Input Forward Current (IF)', default: '10mA',
                options: ['5mA', '10mA', '20mA', '50mA'], unit: ''
            },
            inputVoltage: {
                type: 'select', label: 'Input Forward Voltage (VF)', default: '1.2V',
                options: ['1.0V', '1.2V', '1.5V', '1.8V'], unit: ''
            },
            outputCurrent: {
                type: 'select', label: 'Output Current (IC)', default: '50mA',
                options: ['20mA', '50mA', '100mA', '150mA', '500mA (Darlington)'], unit: ''
            },
            outputVoltage: {
                type: 'select', label: 'Output Voltage (VCEO)', default: '30V',
                options: ['20V', '30V', '50V', '80V', '400V (Triac)'], unit: ''
            },
            responseTime: {
                type: 'select', label: 'Response Time', default: '10µs',
                options: ['1µs (High Speed)', '3µs', '10µs', '50µs', '100µs', '1ms (Slow)'], unit: ''
            },
            packageType: {
                type: 'select', label: 'Package', default: 'DIP-6',
                options: ['DIP-4', 'DIP-6', 'DIP-8', 'SOP-4', 'SO-6', 'SMD'], unit: ''
            },
            application: {
                type: 'select', label: 'Application', default: 'Signal Isolation',
                options: ['Signal Isolation', 'AC Line Detection', 'Logic Ground Isolation', 'MOSFET/IGBT Driver', 'Triac Control'], unit: ''
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60747-5-5',
                options: ['IEC 60747-5-5', 'UL 1577 (Safety)', 'VDE 0884'], unit: ''
            }
        },
        defaultValue: '',
        description: 'Optocoupler'
    },

    LABEL: {
        label: 'Text Label',
        category: 'Specialized & Other',
        w: 100,
        h: 30,
        terminals: [],
        properties: {
            text: { type: 'text', label: 'Text', default: 'Label' },
            fontSize: { type: 'number', label: 'Size', default: 14 }
        },
        defaultValue: '',
        description: 'Text annotation'
    },

    // ==================== CONTROL INPUT DEVICES ====================

    PUSH_BUTTON_NO: {
        label: 'Push Button NO',
        category: 'Control Inputs',
        w: 40,
        h: 60,
        terminals: [
            { x: 20, y: 0, type: 'in' },
            { x: 20, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'S1', unit: '' },
            color: {
                type: 'select', label: 'Button Color', default: 'Black',
                options: ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'White'], unit: ''
            },
            illuminated: { type: 'select', label: 'Illuminated', default: 'No', options: ['Yes', 'No'], unit: '' },
            momentary: { type: 'select', label: 'Action', default: 'Momentary', options: ['Momentary', 'Maintained'], unit: '' },
            voltage: { type: 'select', label: 'Lamp Voltage', default: '24V', options: ['24V', '110V', '230V'], unit: 'V' }
        },
        defaultValue: 'S1',
        description: 'Normally Open Push Button (IEC 60617)'
    },

    PUSH_BUTTON_NC: {
        label: 'Push Button NC',
        category: 'Control Inputs',
        w: 40,
        h: 60,
        terminals: [
            { x: 20, y: 0, type: 'in' },
            { x: 20, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'S2', unit: '' },
            color: {
                type: 'select', label: 'Button Color', default: 'Black',
                options: ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'White'], unit: ''
            },
            illuminated: { type: 'select', label: 'Illuminated', default: 'No', options: ['Yes', 'No'], unit: '' },
            momentary: { type: 'select', label: 'Action', default: 'Momentary', options: ['Momentary', 'Maintained'], unit: '' }
        },
        defaultValue: 'S2',
        description: 'Normally Closed Push Button (IEC 60617)'
    },

    EMERGENCY_STOP: {
        label: 'Emergency Stop',
        category: 'Control Inputs',
        w: 60,
        h: 60,
        terminals: [
            { x: 30, y: 0, type: 'in' },
            { x: 30, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'E-STOP', unit: '' },
            contacts: { type: 'select', label: 'Contacts', default: '2NC', options: ['1NC', '2NC', '3NC', '4NC'], unit: '' },
            standard: { type: 'select', label: 'Standard', default: 'IEC 60947-5-5', options: ['IEC 60947-5-5', 'ISO 13850'], unit: '' },
            category: { type: 'select', label: 'Safety Category', default: 'Cat 0', options: ['Cat 0', 'Cat 1'], unit: '' }
        },
        defaultValue: 'E-STOP',
        description: 'Emergency Stop Button (IEC 60947-5-5)'
    },

    LIMIT_SWITCH_NO: {
        label: 'Limit Switch NO',
        category: 'Control Inputs',
        w: 40,
        h: 60,
        terminals: [
            { x: 20, y: 0, type: 'in' },
            { x: 20, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'LS1', unit: '' },
            actuatorType: {
                type: 'select', label: 'Actuator', default: 'Roller',
                options: ['Roller', 'Lever', 'Plunger', 'Whisker'], unit: ''
            },
            ipRating: { type: 'select', label: 'IP Rating', default: 'IP67', options: ['IP54', 'IP65', 'IP67', 'IP69K'], unit: '' },
            current: { type: 'select', label: 'Current Rating', default: '10A', options: ['3A', '6A', '10A', '15A'], unit: 'A' }
        },
        defaultValue: 'LS1',
        description: 'Normally Open Limit Switch'
    },

    LIMIT_SWITCH_NC: {
        label: 'Limit Switch NC',
        category: 'Control Inputs',
        w: 40,
        h: 60,
        terminals: [
            { x: 20, y: 0, type: 'in' },
            { x: 20, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'LS2', unit: '' },
            actuatorType: {
                type: 'select', label: 'Actuator', default: 'Roller',
                options: ['Roller', 'Lever', 'Plunger', 'Whisker'], unit: ''
            },
            ipRating: { type: 'select', label: 'IP Rating', default: 'IP67', options: ['IP54', 'IP65', 'IP67', 'IP69K'], unit: '' },
            current: { type: 'select', label: 'Current Rating', default: '10A', options: ['3A', '6A', '10A', '15A'], unit: 'A' }
        },
        defaultValue: 'LS2',
        description: 'Normally Closed Limit Switch'
    },

    PROXIMITY_SENSOR_NO: {
        label: 'Proximity Sensor NO',
        category: 'Control Inputs',
        w: 50,
        h: 60,
        terminals: [
            { x: 25, y: 0, type: 'in' },
            { x: 25, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'B1', unit: '' },
            sensorType: {
                type: 'select', label: 'Type', default: 'Inductive',
                options: ['Inductive', 'Capacitive', 'Photoelectric', 'Ultrasonic'], unit: ''
            },
            sensingRange: { type: 'select', label: 'Range', default: '4mm', options: ['2mm', '4mm', '8mm', '12mm', '20mm'], unit: '' },
            voltage: { type: 'select', label: 'Voltage', default: '24VDC', options: ['12VDC', '24VDC', '110VAC', '230VAC'], unit: '' }
        },
        defaultValue: 'B1',
        description: 'Normally Open Proximity Sensor'
    },

    PROXIMITY_SENSOR_NC: {
        label: 'Proximity Sensor NC',
        category: 'Control Inputs',
        w: 50,
        h: 60,
        terminals: [
            { x: 25, y: 0, type: 'in' },
            { x: 25, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'B2', unit: '' },
            sensorType: {
                type: 'select', label: 'Type', default: 'Inductive',
                options: ['Inductive', 'Capacitive', 'Photoelectric', 'Ultrasonic'], unit: ''
            },
            sensingRange: { type: 'select', label: 'Range', default: '4mm', options: ['2mm', '4mm', '8mm', '12mm', '20mm'], unit: '' },
            voltage: { type: 'select', label: 'Voltage', default: '24VDC', options: ['12VDC', '24VDC', '110VAC', '230VAC'], unit: '' }
        },
        defaultValue: 'B2',
        description: 'Normally Closed Proximity Sensor'
    },

    // ==================== CONTACTORS & RELAYS ====================

    CONTACTOR_COIL: {
        label: 'Contactor Coil',
        category: 'Contactors & Relays',
        w: 60,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: 'A1' },
            { x: 60, y: 30, type: 'A2' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'K1', unit: '' },
            voltage: {
                type: 'select', label: 'Coil Voltage', default: '24VDC',
                options: ['12VDC', '24VDC', '48VDC', '24VAC', '110VAC', '230VAC'], unit: ''
            },
            current: { type: 'text', label: 'Coil Current', default: '200mA', unit: 'mA' },
            powerRating: {
                type: 'select', label: 'Power Rating', default: '9A',
                options: ['9A', '12A', '18A', '25A', '32A', '40A', '65A', '95A'], unit: 'A'
            },
            poles: { type: 'select', label: 'Poles', default: '3', options: ['1', '2', '3', '4'], unit: '' },
            auxiliaryContacts: {
                type: 'select', label: 'Aux Contacts', default: '1NO+1NC',
                options: ['None', '1NO', '1NC', '1NO+1NC', '2NO+2NC'], unit: ''
            }
        },
        defaultValue: 'K1',
        description: 'Contactor Coil (IEC 60947-4-1)'
    },

    CONTACT_NO: {
        label: 'NO Contact',
        category: 'Contactors & Relays',
        w: 40,
        h: 60,
        terminals: [
            { x: 20, y: 0, type: 'in' },
            { x: 20, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'K1', unit: '' },
            contactNumber: { type: 'text', label: 'Contact #', default: '13-14', unit: '' },
            type: {
                type: 'select', label: 'Type', default: 'Auxiliary',
                options: ['Power', 'Auxiliary'], unit: ''
            },
            current: {
                type: 'select', label: 'Current Rating', default: '10A',
                options: ['6A', '10A', '16A', '25A', '32A', '40A'], unit: 'A'
            }
        },
        defaultValue: 'K1',
        description: 'Normally Open Contact'
    },

    CONTACT_NC: {
        label: 'NC Contact',
        category: 'Contactors & Relays',
        w: 40,
        h: 60,
        terminals: [
            { x: 20, y: 0, type: 'in' },
            { x: 20, y: 60, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'K1', unit: '' },
            contactNumber: { type: 'text', label: 'Contact #', default: '21-22', unit: '' },
            type: {
                type: 'select', label: 'Type', default: 'Auxiliary',
                options: ['Power', 'Auxiliary'], unit: ''
            },
            current: {
                type: 'select', label: 'Current Rating', default: '10A',
                options: ['6A', '10A', '16A', '25A', '32A', '40A'], unit: 'A'
            }
        },
        defaultValue: 'K1',
        description: 'Normally Closed Contact'
    },

    TIMER_ON_DELAY: {
        label: 'Timer On-Delay',
        category: 'Contactors & Relays',
        w: 70,
        h: 70,
        terminals: [
            { x: 0, y: 35, type: 'A1' },
            { x: 70, y: 35, type: 'A2' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'T1', unit: '' },
            voltage: {
                type: 'select', label: 'Coil Voltage', default: '24VDC',
                options: ['12VDC', '24VDC', '48VDC', '24VAC', '110VAC', '230VAC'], unit: ''
            },
            timeRange: {
                type: 'select', label: 'Time Range', default: '0-10s',
                options: ['0-1s', '0-10s', '0-60s', '0-10min', '0-60min'], unit: ''
            },
            setTime: { type: 'text', label: 'Set Time', default: '5s', unit: 's' },
            contacts: {
                type: 'select', label: 'Contacts', default: '1NO+1NC',
                options: ['1NO', '1NC', '1NO+1NC', '2NO+2NC'], unit: ''
            }
        },
        defaultValue: 'T1',
        description: 'On-Delay Timer Relay'
    },

    TIMER_OFF_DELAY: {
        label: 'Timer Off-Delay',
        category: 'Contactors & Relays',
        w: 70,
        h: 70,
        terminals: [
            { x: 0, y: 35, type: 'A1' },
            { x: 70, y: 35, type: 'A2' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'T2', unit: '' },
            voltage: {
                type: 'select', label: 'Coil Voltage', default: '24VDC',
                options: ['12VDC', '24VDC', '48VDC', '24VAC', '110VAC', '230VAC'], unit: ''
            },
            timeRange: {
                type: 'select', label: 'Time Range', default: '0-10s',
                options: ['0-1s', '0-10s', '0-60s', '0-10min', '0-60min'], unit: ''
            },
            setTime: { type: 'text', label: 'Set Time', default: '5s', unit: 's' },
            contacts: {
                type: 'select', label: 'Contacts', default: '1NO+1NC',
                options: ['1NO', '1NC', '1NO+1NC', '2NO+2NC'], unit: ''
            }
        },
        defaultValue: 'T2',
        description: 'Off-Delay Timer Relay'
    },

    // ==================== PROTECTION DEVICES ====================

    CIRCUIT_BREAKER_1P: {
        label: 'Circuit Breaker 1P',
        category: 'Protection',
        w: 50,
        h: 80,
        terminals: [
            { x: 25, y: 0, type: 'in' },
            { x: 25, y: 80, type: 'out' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'F1', unit: '' },
            current: {
                type: 'select', label: 'Rated Current', default: '16A',
                options: ['6A', '10A', '13A', '16A', '20A', '25A', '32A', '40A', '50A', '63A'], unit: 'A'
            },
            curve: { type: 'select', label: 'Trip Curve', default: 'C', options: ['B', 'C', 'D', 'K', 'Z'], unit: '' },
            breakingCapacity: {
                type: 'select', label: 'Breaking Capacity', default: '6kA',
                options: ['3kA', '6kA', '10kA', '15kA', '25kA'], unit: 'kA'
            },
            standard: {
                type: 'select', label: 'Standard', default: 'IEC 60898',
                options: ['IEC 60898', 'IEC 60947-2', 'UL 489'], unit: ''
            }
        },
        defaultValue: 'F1',
        description: 'Single Pole Circuit Breaker'
    },

    CIRCUIT_BREAKER_3P: {
        label: 'Circuit Breaker 3P',
        category: 'Protection',
        w: 80,
        h: 100,
        terminals: [
            { x: 20, y: 0, type: 'L1' },
            { x: 40, y: 0, type: 'L2' },
            { x: 60, y: 0, type: 'L3' },
            { x: 20, y: 100, type: 'L1' },
            { x: 40, y: 100, type: 'L2' },
            { x: 60, y: 100, type: 'L3' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'F1', unit: '' },
            current: {
                type: 'select', label: 'Rated Current', default: '16A',
                options: ['6A', '10A', '16A', '20A', '25A', '32A', '40A', '50A', '63A', '80A', '100A'], unit: 'A'
            },
            curve: { type: 'select', label: 'Trip Curve', default: 'C', options: ['B', 'C', 'D', 'K'], unit: '' },
            breakingCapacity: {
                type: 'select', label: 'Breaking Capacity', default: '10kA',
                options: ['6kA', '10kA', '15kA', '25kA', '35kA', '50kA'], unit: 'kA'
            }
        },
        defaultValue: 'F1',
        description: 'Three Pole Circuit Breaker'
    },

    MOTOR_STARTER: {
        label: 'Motor Starter',
        category: 'Protection',
        w: 100,
        h: 120,
        terminals: [
            { x: 25, y: 0, type: 'L1' },
            { x: 50, y: 0, type: 'L2' },
            { x: 75, y: 0, type: 'L3' },
            { x: 25, y: 120, type: 'T1' },
            { x: 50, y: 120, type: 'T2' },
            { x: 75, y: 120, type: 'T3' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'Q1', unit: '' },
            current: {
                type: 'select', label: 'Rated Current', default: '12A',
                options: ['4A', '6.3A', '9A', '12A', '18A', '25A', '32A', '40A'], unit: 'A'
            },
            motorPower: {
                type: 'select', label: 'Motor Power', default: '5.5kW',
                options: ['1.5kW', '2.2kW', '3kW', '4kW', '5.5kW', '7.5kW', '11kW', '15kW'], unit: 'kW'
            },
            tripClass: {
                type: 'select', label: 'Trip Class', default: 'Class 10',
                options: ['Class 5', 'Class 10', 'Class 15', 'Class 20', 'Class 30'], unit: ''
            },
            adjustmentRange: { type: 'text', label: 'Adjustment Range', default: '9-12A', unit: 'A' }
        },
        defaultValue: 'Q1',
        description: 'Motor Protection Circuit Breaker'
    },

    THERMAL_OVERLOAD: {
        label: 'Thermal Overload',
        category: 'Protection',
        w: 80,
        h: 80,
        terminals: [
            { x: 20, y: 0, type: '1' },
            { x: 40, y: 0, type: '3' },
            { x: 60, y: 0, type: '5' },
            { x: 20, y: 80, type: '2' },
            { x: 40, y: 80, type: '4' },
            { x: 60, y: 80, type: '6' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'F2', unit: '' },
            adjustmentRange: {
                type: 'select', label: 'Adjustment Range', default: '9-13A',
                options: ['0.4-0.63A', '0.63-1A', '1-1.6A', '1.6-2.5A', '2.5-4A', '4-6A', '6-9A', '9-13A', '12-18A'], unit: 'A'
            },
            tripClass: {
                type: 'select', label: 'Trip Class', default: 'Class 10',
                options: ['Class 5', 'Class 10', 'Class 15', 'Class 20', 'Class 30'], unit: ''
            },
            resetType: { type: 'select', label: 'Reset', default: 'Manual', options: ['Manual', 'Automatic'], unit: '' }
        },
        defaultValue: 'F2',
        description: 'Thermal Overload Relay'
    },

    // ==================== INDICATORS & OUTPUTS ====================

    PILOT_LIGHT: {
        label: 'Pilot Light',
        category: 'Indicators',
        w: 40,
        h: 40,
        terminals: [
            { x: 0, y: 20, type: '+' },
            { x: 40, y: 20, type: '-' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'H1', unit: '' },
            color: {
                type: 'select', label: 'Color', default: 'Green',
                options: ['Red', 'Green', 'Yellow', 'Blue', 'White', 'Orange'], unit: ''
            },
            voltage: {
                type: 'select', label: 'Voltage', default: '24V',
                options: ['12V', '24V', '110V', '230V'], unit: 'V'
            },
            lampType: { type: 'select', label: 'Type', default: 'LED', options: ['LED', 'Incandescent', 'Neon'], unit: '' }
        },
        defaultValue: 'H1',
        description: 'Pilot Light / Indicator Lamp'
    },

    BUZZER: {
        label: 'Buzzer',
        category: 'Indicators',
        w: 50,
        h: 50,
        terminals: [
            { x: 0, y: 25, type: '+' },
            { x: 50, y: 25, type: '-' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'H2', unit: '' },
            voltage: {
                type: 'select', label: 'Voltage', default: '24V',
                options: ['12V', '24V', '110V', '230V'], unit: 'V'
            },
            soundLevel: {
                type: 'select', label: 'Sound Level', default: '85dB',
                options: ['75dB', '85dB', '95dB', '105dB'], unit: 'dB'
            },
            tone: {
                type: 'select', label: 'Tone', default: 'Continuous',
                options: ['Continuous', 'Pulsing', 'Intermittent'], unit: ''
            }
        },
        defaultValue: 'H2',
        description: 'Buzzer / Horn'
    },

    SOLENOID_VALVE: {
        label: 'Solenoid Valve',
        category: 'Indicators',
        w: 60,
        h: 60,
        terminals: [
            { x: 0, y: 30, type: '+' },
            { x: 60, y: 30, type: '-' }
        ],
        properties: {
            designation: { type: 'text', label: 'Designation', default: 'Y1', unit: '' },
            voltage: {
                type: 'select', label: 'Coil Voltage', default: '24VDC',
                options: ['12VDC', '24VDC', '110VAC', '230VAC'], unit: ''
            },
            valveType: {
                type: 'select', label: 'Valve Type', default: '2/2 NO',
                options: ['2/2 NO', '2/2 NC', '3/2 NO', '3/2 NC', '5/2', '5/3'], unit: ''
            },
            portSize: {
                type: 'select', label: 'Port Size', default: '1/4"',
                options: ['1/8"', '1/4"', '3/8"', '1/2"', '3/4"', '1"'], unit: ''
            }
        },
        defaultValue: 'Y1',
        description: 'Solenoid Valve / Magnetic Valve'
    }
};

/**
 * Create a new component instance
 */
export function createComponent(type, x, y) {
    const def = COMPONENT_DEFINITIONS[type];
    if (!def) {
        console.error('Unknown component type:', type);
        return null;
    }

    const component = {
        id: `comp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: type,
        x: x || 100,
        y: y || 100,
        w: def.w,
        h: def.h,
        rotation: 0,
        label: def.label,
        value: def.defaultValue || '',
        terminals: def.terminals ? JSON.parse(JSON.stringify(def.terminals)) : [],
        state: false,
        properties: {}
    };

    // Initialize properties with defaults
    if (def.properties) {
        Object.keys(def.properties).forEach(key => {
            const prop = def.properties[key];
            component.properties[key] = prop.default;
        });
    }

    return component;
}

/**
 * Get components by category
 */
export function getComponentsByCategory(category) {
    const cat = COMPONENT_CATEGORIES[category];
    return cat ? cat.components : [];
}

/**
 * Get all categories for a main category
 */
export function getCategoriesByMain(mainCategory) {
    return Object.entries(COMPONENT_CATEGORIES)
        .filter(([_, cat]) => cat.main === mainCategory)
        .map(([name, _]) => name);
}

/**
 * Get all categories
 */
export function getAllCategories() {
    return Object.keys(COMPONENT_CATEGORIES);
}
