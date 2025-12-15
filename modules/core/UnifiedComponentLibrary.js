/**
 * UNIFIED COMPONENT LIBRARY
 * Consolidates all component libraries:
 * - KiCad Symbols (IEC 60617 with canvas rendering)
 * - Protection Components (with simulation)
 * - Standard Components (passive, sources, semiconductors, ICs)
 * - Digital Logic
 * 
 * This file eliminates duplication and provides a single entry point
 */

export class UnifiedComponentLibrary {
    constructor() {
        this.kicadAvailable = typeof window !== 'undefined' && window.KiCadSymbols;
        this.protectionAvailable = typeof window !== 'undefined' && window.PROTECTION_COMPONENTS;
        
        // Component categories with their sources
        this.componentMap = this.buildComponentMap();
    }

    buildComponentMap() {
        return {
            // ========== ELECTRICAL POWER & CONTROL ==========
            'Power Sources': {
                main: 'ELECTRICAL',
                symbol: '⚡',
                components: {
                    'AC_SOURCE': { 
                        label: 'AC Voltage Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'VOLTAGE_SOURCES.ac'
                    },
                    'DC_SOURCE': {
                        label: 'DC Voltage Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'VOLTAGE_SOURCES.dc'
                    },
                    'THREE_PHASE_SOURCE': {
                        label: '3-Phase AC Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'VOLTAGE_SOURCES.threephase'
                    },
                    'BATTERY': {
                        label: 'Battery',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'VOLTAGE_SOURCES.battery'
                    },
                    'CURRENT_SOURCE': {
                        label: 'Current Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'VOLTAGE_SOURCES.current'
                    },
                    'PULSE_SOURCE': {
                        label: 'Pulse Generator',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'VOLTAGE_SOURCES.pulse'
                    },
                    'GROUND': {
                        label: 'Ground',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        module: 'GROUND_COMPONENTS.chassis',
                        kicad: 'helpers.drawGround'
                    }
                }
            },
            
            'Controlled Sources': {
                main: 'ELECTRICAL',
                symbol: '◇',
                components: {
                    'VCVS': {
                        label: 'Voltage Controlled Voltage Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'CONTROLLED_SOURCES.vcvs'
                    },
                    'VCCS': {
                        label: 'Voltage Controlled Current Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'CONTROLLED_SOURCES.vccs'
                    },
                    'CCVS': {
                        label: 'Current Controlled Voltage Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'CONTROLLED_SOURCES.ccvs'
                    },
                    'CCCS': {
                        label: 'Current Controlled Current Source',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'CONTROLLED_SOURCES.cccs'
                    }
                }
            },
            
            'Measurement Instruments': {
                main: 'ELECTRICAL',
                symbol: '📊',
                components: {
                    'VOLTMETER': {
                        label: 'Voltmeter',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'MEASUREMENT_INSTRUMENTS.voltmeter'
                    },
                    'AMMETER': {
                        label: 'Ammeter',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'MEASUREMENT_INSTRUMENTS.ammeter'
                    },
                    'POWER_METER': {
                        label: 'Power Meter',
                        source: 'standard',
                        file: 'sources/SourcesStandard.js',
                        module: 'MEASUREMENT_INSTRUMENTS.wattmeter'
                    }
                }
            },
            
            'Power Distribution & Protection': {
                main: 'ELECTRICAL',
                symbol: '🔌',
                components: {
                    'MCB': {
                        label: 'Circuit Breaker (MCB)',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        kicad: 'industrial.circuitBreaker',
                        module: 'PROTECTION_COMPONENTS.mcb'
                    },
                    'FUSE': {
                        label: 'Fuse',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        kicad: 'industrial.fuse',
                        module: 'PROTECTION_COMPONENTS.fuse'
                    },
                    'RCD': {
                        label: 'Residual Current Device',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js'
                    }
                }
            },
            
            'Motors & Drives': {
                main: 'ELECTRICAL',
                symbol: '⚙',
                components: {
                    'MOTOR_3PHASE': {
                        label: '3-Phase Motor',
                        source: 'kicad',
                        file: 'kicad-symbols/IndustrialComponents.js',
                        kicad: 'industrial.motor3Phase',
                        render: 'KiCadIndustrialComponents.motor3Phase'
                    },
                    'MOTOR_DC': {
                        label: 'DC Motor',
                        source: 'basic'
                    },
                    'VFD': {
                        label: 'Variable Frequency Drive',
                        source: 'automation',
                        file: 'kicad-symbols/AutomationComponents.js'
                    }
                }
            },
            
            'Industrial Control': {
                main: 'ELECTRICAL',
                symbol: '🎛',
                components: {
                    'CONTACTOR': {
                        label: 'Contactor',
                        source: 'kicad',
                        file: 'kicad-symbols/IndustrialComponents.js',
                        kicad: 'industrial.contactor',
                        render: 'KiCadIndustrialComponents.contactor'
                    },
                    'THERMAL_RELAY': {
                        label: 'Thermal Overload Relay',
                        source: 'kicad',
                        file: 'kicad-symbols/IndustrialComponents.js',
                        render: 'KiCadIndustrialComponents.thermalRelay'
                    },
                    'PUSH_BUTTON_NO': {
                        label: 'Push Button (NO)',
                        source: 'kicad',
                        file: 'kicad-symbols/ControlDevices.js',
                        kicad: 'control.pushButtonNO',
                        render: 'KiCadControlDevices.pushButtonNO'
                    },
                    'EMERGENCY_STOP': {
                        label: 'Emergency Stop',
                        source: 'kicad',
                        file: 'kicad-symbols/ControlDevices.js',
                        kicad: 'control.emergencyStop',
                        render: 'KiCadControlDevices.emergencyStop'
                    },
                    'PILOT_LIGHT': {
                        label: 'Pilot Light / Indicator',
                        source: 'kicad',
                        file: 'kicad-symbols/ControlDevices.js',
                        render: 'KiCadControlDevices.pilotLight'
                    },
                    'SELECTOR_SWITCH': {
                        label: 'Selector Switch',
                        source: 'kicad',
                        file: 'kicad-symbols/ControlDevices.js',
                        render: 'KiCadControlDevices.selectorSwitch'
                    }
                }
            },
            
            'Transformers': {
                main: 'ELECTRICAL',
                symbol: '⊕',
                components: {
                    'TRANSFORMER_1PHASE': {
                        label: 'Single Phase Transformer',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        module: 'TRANSFORMERS_STANDARD.singlephase'
                    },
                    'TRANSFORMER_3PHASE': {
                        label: '3-Phase Transformer',
                        source: 'kicad',
                        file: 'kicad-symbols/IndustrialComponents.js',
                        render: 'KiCadIndustrialComponents.transformer3Phase'
                    },
                    'CT': {
                        label: 'Current Transformer',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        module: 'TRANSFORMERS_STANDARD.current'
                    }
                }
            },
            
            'PLC & Automation': {
                main: 'ELECTRICAL',
                symbol: '🤖',
                components: {
                    'PLC_CPU': {
                        label: 'PLC CPU',
                        source: 'automation',
                        file: 'kicad-symbols/AutomationComponents.js',
                        module: 'AUTOMATION_COMPONENTS.plc_cpu_standard'
                    },
                    'PLC_DI': {
                        label: 'Digital Input Module',
                        source: 'automation',
                        file: 'kicad-symbols/AutomationComponents.js',
                        module: 'AUTOMATION_COMPONENTS.plc_di_8'
                    },
                    'PLC_DO': {
                        label: 'Digital Output Module',
                        source: 'automation',
                        file: 'kicad-symbols/AutomationComponents.js'
                    }
                }
            },
            
            // ========== ELECTRONICS COMPONENTS ==========
            'Passive - Resistors': {
                main: 'ELECTRONICS',
                symbol: '⎍',
                components: {
                    'RESISTOR': {
                        label: 'Resistor',
                        source: 'kicad',
                        file: 'kicad-symbols/PassiveComponents.js',
                        kicad: 'passive.resistor',
                        render: 'KiCadPassiveComponents.resistor',
                        standard: 'RESISTORS_STANDARD.resistor'
                    },
                    'POTENTIOMETER': {
                        label: 'Potentiometer',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        standard: 'RESISTORS_STANDARD.potentiometer'
                    },
                    'VARIABLE_RESISTOR': {
                        label: 'Variable Resistor',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        standard: 'RESISTORS_STANDARD.rheostat'
                    },
                    'THERMISTOR': {
                        label: 'Thermistor (NTC/PTC)',
                        source: 'basic'
                    }
                }
            },
            
            'Passive - Capacitors': {
                main: 'ELECTRONICS',
                symbol: '⊥',
                components: {
                    'CAPACITOR': {
                        label: 'Capacitor',
                        source: 'kicad',
                        file: 'kicad-symbols/PassiveComponents.js',
                        kicad: 'passive.capacitor',
                        render: 'KiCadPassiveComponents.capacitor',
                        standard: 'CAPACITORS_STANDARD.capacitor'
                    },
                    'CAPACITOR_POLARIZED': {
                        label: 'Electrolytic Capacitor',
                        source: 'kicad',
                        file: 'kicad-symbols/PassiveComponents.js',
                        kicad: 'passive.capacitor',
                        render: 'KiCadPassiveComponents.capacitor',
                        renderParams: { polarized: true },
                        standard: 'CAPACITORS_STANDARD.polarized'
                    },
                    'VARIABLE_CAPACITOR': {
                        label: 'Variable Capacitor',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        standard: 'CAPACITORS_STANDARD.variable'
                    }
                }
            },
            
            'Passive - Inductors': {
                main: 'ELECTRONICS',
                symbol: '∿',
                components: {
                    'INDUCTOR': {
                        label: 'Inductor',
                        source: 'kicad',
                        file: 'kicad-symbols/PassiveComponents.js',
                        kicad: 'passive.inductor',
                        render: 'KiCadPassiveComponents.inductor',
                        standard: 'INDUCTORS_STANDARD.inductor'
                    },
                    'VARIABLE_INDUCTOR': {
                        label: 'Variable Inductor',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        standard: 'INDUCTORS_STANDARD.variable'
                    },
                    'TAPPED_INDUCTOR': {
                        label: 'Tapped Inductor',
                        source: 'standard',
                        file: 'passive/PassiveComponentsStandard.js',
                        standard: 'INDUCTORS_STANDARD.tapped'
                    }
                }
            },
            
            'Semiconductors - Diodes': {
                main: 'ELECTRONICS',
                symbol: '▷',
                components: {
                    'DIODE': {
                        label: 'Rectifier Diode',
                        source: 'kicad',
                        file: 'kicad-symbols/Semiconductors.js',
                        kicad: 'semiconductors.diode',
                        render: 'KiCadSemiconductors.diode',
                        standard: 'DIODES_STANDARD.pn'
                    },
                    'LED': {
                        label: 'Light Emitting Diode',
                        source: 'kicad',
                        file: 'kicad-symbols/Semiconductors.js',
                        kicad: 'semiconductors.led',
                        render: 'KiCadSemiconductors.led',
                        standard: 'DIODES_STANDARD.led'
                    },
                    'ZENER': {
                        label: 'Zener Diode',
                        source: 'kicad',
                        file: 'kicad-symbols/Semiconductors.js',
                        kicad: 'semiconductors.zenerDiode',
                        render: 'KiCadSemiconductors.zenerDiode',
                        standard: 'DIODES_STANDARD.zener'
                    },
                    'SCHOTTKY': {
                        label: 'Schottky Diode',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'DIODES_STANDARD.schottky'
                    },
                    'PHOTODIODE': {
                        label: 'Photodiode',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'DIODES_STANDARD.photodiode'
                    }
                }
            },
            
            'Semiconductors - Transistors': {
                main: 'ELECTRONICS',
                symbol: '⊳',
                components: {
                    'TRANSISTOR_NPN': {
                        label: 'NPN Transistor (BJT)',
                        source: 'kicad',
                        file: 'kicad-symbols/Semiconductors.js',
                        kicad: 'semiconductors.transistorNPN',
                        render: 'KiCadSemiconductors.transistorNPN',
                        standard: 'TRANSISTORS_STANDARD.npn',
                        advanced: 'AdvancedSemiconductors.Transistor'
                    },
                    'TRANSISTOR_PNP': {
                        label: 'PNP Transistor (BJT)',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'TRANSISTORS_STANDARD.pnp',
                        advanced: 'AdvancedSemiconductors.Transistor'
                    },
                    'MOSFET_N': {
                        label: 'N-Channel MOSFET',
                        source: 'kicad',
                        file: 'kicad-symbols/Semiconductors.js',
                        kicad: 'semiconductors.mosfetN',
                        render: 'KiCadSemiconductors.mosfetN',
                        standard: 'TRANSISTORS_STANDARD.nmos',
                        advanced: 'AdvancedSemiconductors.Transistor'
                    },
                    'MOSFET_P': {
                        label: 'P-Channel MOSFET',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'TRANSISTORS_STANDARD.pmos',
                        advanced: 'AdvancedSemiconductors.Transistor'
                    },
                    'JFET_N': {
                        label: 'N-Channel JFET',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'TRANSISTORS_STANDARD.njfet'
                    }
                }
            },
            
            'Semiconductors - Thyristors': {
                main: 'ELECTRONICS',
                symbol: '⊿',
                components: {
                    'SCR': {
                        label: 'Silicon Controlled Rectifier',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'THYRISTORS_STANDARD.scr'
                    },
                    'TRIAC': {
                        label: 'TRIAC',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'THYRISTORS_STANDARD.triac'
                    },
                    'DIAC': {
                        label: 'DIAC',
                        source: 'standard',
                        file: 'semiconductors/ElectronicComponentsStandard.js',
                        standard: 'THYRISTORS_STANDARD.diac'
                    }
                }
            },
            
            'Integrated Circuits - Analog': {
                main: 'ELECTRONICS',
                symbol: '⬚',
                components: {
                    'OPAMP': {
                        label: 'Operational Amplifier',
                        source: 'kicad',
                        file: 'kicad-symbols/Semiconductors.js',
                        kicad: 'semiconductors.opamp',
                        render: 'KiCadSemiconductors.opamp',
                        standard: 'OPAMP_COMPONENTS.opamp_ideal',
                        advanced: 'AdvancedSemiconductors.OpAmp'
                    },
                    'COMPARATOR': {
                        label: 'Comparator',
                        source: 'standard',
                        file: 'ics/ICComponentsStandard.js',
                        module: 'COMPARATOR_COMPONENTS.lm339'
                    },
                    'VOLTAGE_REGULATOR': {
                        label: 'Voltage Regulator',
                        source: 'standard',
                        file: 'ics/ICComponentsStandard.js',
                        module: 'VOLTAGE_REGULATOR_COMPONENTS.lm7805',
                        advanced: 'AdvancedSemiconductors.VoltageRegulator'
                    },
                    '555_TIMER': {
                        label: '555 Timer IC',
                        source: 'standard',
                        file: 'ics/ICComponentsStandard.js'
                    }
                }
            },
            
            'Digital Logic - Basic Gates': {
                main: 'ELECTRONICS',
                symbol: '&',
                components: {
                    'AND_GATE': {
                        label: 'AND Gate',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        kicad: 'digital.gateAND',
                        render: 'KiCadDigitalLogic.gateAND',
                        standard: 'BASIC_GATES.and_gate'
                    },
                    'OR_GATE': {
                        label: 'OR Gate',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        kicad: 'digital.gateOR',
                        render: 'KiCadDigitalLogic.gateOR',
                        standard: 'BASIC_GATES.or_gate'
                    },
                    'NOT_GATE': {
                        label: 'NOT Gate / Inverter',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        kicad: 'digital.gateNOT',
                        render: 'KiCadDigitalLogic.gateNOT',
                        standard: 'BASIC_GATES.not_gate'
                    },
                    'NAND_GATE': {
                        label: 'NAND Gate',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        kicad: 'digital.gateNAND',
                        render: 'KiCadDigitalLogic.gateNAND',
                        standard: 'BASIC_GATES.nand_gate'
                    },
                    'NOR_GATE': {
                        label: 'NOR Gate',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        kicad: 'digital.gateNOR',
                        render: 'KiCadDigitalLogic.gateNOR',
                        standard: 'BASIC_GATES.nor_gate'
                    },
                    'XOR_GATE': {
                        label: 'XOR Gate',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        kicad: 'digital.gateXOR',
                        render: 'KiCadDigitalLogic.gateXOR',
                        standard: 'BASIC_GATES.xor_gate'
                    },
                    'XNOR_GATE': {
                        label: 'XNOR Gate',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'BASIC_GATES.xnor_gate'
                    }
                }
            },
            
            'Digital Logic - Combinational': {
                main: 'ELECTRONICS',
                symbol: '◆',
                components: {
                    'MULTIPLEXER': {
                        label: 'Multiplexer (MUX)',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'COMBINATIONAL_COMPONENTS.multiplexer'
                    },
                    'DEMULTIPLEXER': {
                        label: 'Demultiplexer (DEMUX)',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'COMBINATIONAL_COMPONENTS.demultiplexer'
                    },
                    'DECODER': {
                        label: 'Decoder',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'COMBINATIONAL_COMPONENTS.decoder'
                    },
                    'ENCODER': {
                        label: 'Encoder',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'COMBINATIONAL_COMPONENTS.encoder'
                    },
                    'ADDER': {
                        label: 'Full Adder',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'COMBINATIONAL_COMPONENTS.full_adder'
                    }
                }
            },
            
            'Digital Logic - Sequential': {
                main: 'ELECTRONICS',
                symbol: 'FF',
                components: {
                    'FLIPFLOP_D': {
                        label: 'D Flip-Flop',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        render: 'KiCadDigitalLogic.flipFlopD',
                        standard: 'SEQUENTIAL_COMPONENTS.dff'
                    },
                    'FLIPFLOP_JK': {
                        label: 'JK Flip-Flop',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'SEQUENTIAL_COMPONENTS.jkff'
                    },
                    'FLIPFLOP_T': {
                        label: 'T Flip-Flop',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'SEQUENTIAL_COMPONENTS.tff'
                    },
                    'COUNTER': {
                        label: 'Counter',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'SEQUENTIAL_COMPONENTS.counter'
                    },
                    'SHIFT_REGISTER': {
                        label: 'Shift Register',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'SEQUENTIAL_COMPONENTS.shift_register'
                    }
                }
            },
            
            'Digital - I/O & Display': {
                main: 'ELECTRONICS',
                symbol: '💡',
                components: {
                    'SEVEN_SEGMENT': {
                        label: '7-Segment Display',
                        source: 'kicad',
                        file: 'kicad-symbols/DigitalLogic.js',
                        render: 'KiCadDigitalLogic.display7Seg',
                        standard: 'IO_CLOCK_COMPONENTS.seven_segment'
                    },
                    'LED_INDICATOR': {
                        label: 'LED Indicator',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'IO_CLOCK_COMPONENTS.led'
                    },
                    'BUZZER': {
                        label: 'Buzzer',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'IO_CLOCK_COMPONENTS.buzzer'
                    },
                    'CLOCK': {
                        label: 'Clock Generator',
                        source: 'digital',
                        file: 'digital/DigitalComponents.js',
                        module: 'IO_CLOCK_COMPONENTS.clock'
                    }
                }
            },
            
            'Switches & Relays': {
                main: 'ELECTRONICS',
                symbol: '╱',
                components: {
                    'SWITCH_TOGGLE': {
                        label: 'Toggle Switch',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        module: 'SWITCH_COMPONENTS.toggle'
                    },
                    'SWITCH_SPST': {
                        label: 'SPST Switch',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        module: 'SWITCH_COMPONENTS.spst'
                    },
                    'SWITCH_SPDT': {
                        label: 'SPDT Switch',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        module: 'SWITCH_COMPONENTS.spdt'
                    },
                    'RELAY_SPDT': {
                        label: 'SPDT Relay',
                        source: 'protection',
                        file: 'protection/ProtectionComponents.js',
                        module: 'RELAY_COMPONENTS.spdt'
                    }
                }
            },
            
            'Specialized & Other': {
                main: 'ELECTRONICS',
                symbol: '◇',
                components: {
                    'CRYSTAL': {
                        label: 'Crystal Oscillator',
                        source: 'basic'
                    },
                    'OPTOCOUPLER': {
                        label: 'Optocoupler',
                        source: 'advanced',
                        file: 'semiconductors/AdvancedSemiconductors.js'
                    },
                    'LABEL': {
                        label: 'Text Label',
                        source: 'basic'
                    }
                }
            }
        };
    }

    /**
     * Get all categories
     */
    getCategories() {
        return Object.keys(this.componentMap);
    }

    /**
     * Get components in a category
     */
    getComponentsInCategory(categoryName) {
        const category = this.componentMap[categoryName];
        return category ? Object.keys(category.components) : [];
    }

    /**
     * Get component info
     */
    getComponentInfo(componentType) {
        for (const category of Object.values(this.componentMap)) {
            if (category.components[componentType]) {
                return {
                    ...category.components[componentType],
                    category: category.main
                };
            }
        }
        return null;
    }

    /**
     * Check if KiCad rendering is available for component
     */
    hasKiCadRendering(componentType) {
        const info = this.getComponentInfo(componentType);
        return info && info.source === 'kicad' && this.kicadAvailable;
    }

    /**
     * Get KiCad render function for component
     */
    getKiCadRenderer(componentType) {
        if (!this.kicadAvailable) return null;
        
        const info = this.getComponentInfo(componentType);
        if (!info || !info.render) return null;
        
        // Parse render path like 'KiCadPassiveComponents.resistor'
        const parts = info.render.split('.');
        if (parts.length === 2) {
            const obj = window[parts[0]];
            return obj ? obj[parts[1]] : null;
        }
        
        return null;
    }

    /**
     * Export for ComponentDefinitions.js compatibility
     */
    exportAsLegacyFormat() {
        const COMPONENT_CATEGORIES = {};
        const COMPONENT_DEFINITIONS = {};
        
        for (const [categoryName, categoryData] of Object.entries(this.componentMap)) {
            COMPONENT_CATEGORIES[categoryName] = {
                main: categoryData.main,
                symbol: categoryData.symbol,
                components: Object.keys(categoryData.components)
            };
            
            // Build component definitions
            for (const [compType, compInfo] of Object.entries(categoryData.components)) {
                COMPONENT_DEFINITIONS[compType] = {
                    label: compInfo.label,
                    category: categoryName,
                    source: compInfo.source,
                    kicad: compInfo.kicad,
                    render: compInfo.render,
                    standard: compInfo.standard,
                    module: compInfo.module
                };
            }
        }
        
        return { COMPONENT_CATEGORIES, COMPONENT_DEFINITIONS };
    }
}

// Create singleton instance
export const unifiedLibrary = new UnifiedComponentLibrary();

// Export legacy format for backward compatibility
const { COMPONENT_CATEGORIES, COMPONENT_DEFINITIONS } = unifiedLibrary.exportAsLegacyFormat();
export { COMPONENT_CATEGORIES, COMPONENT_DEFINITIONS };
