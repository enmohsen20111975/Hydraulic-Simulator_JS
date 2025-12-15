/**
 * Hydraulic Circuit Examples
 * Pre-made example circuits for common hydraulic systems
 */

export const HYDRAULIC_EXAMPLES = {
    'Simple Cylinder Control': {
        components: [
            {
                id: 'pump1',
                type: 'PUMP',
                x: 100,
                y: 100,
                properties: {
                    displacement: '10',
                    speed: '1450',
                    maxPressure: '210'
                }
            },
            {
                id: 'relief1',
                type: 'PRESSURE_RELIEF',
                x: 300,
                y: 100,
                properties: {
                    setPoint: '210'
                }
            },
            {
                id: 'cyl1',
                type: 'CYLINDER',
                x: 500,
                y: 100,
                properties: {
                    bore: '32',
                    stroke: '250'
                }
            },
            {
                id: 'res1',
                type: 'RESERVOIR',
                x: 700,
                y: 400,
                properties: {
                    volume: '200'
                }
            }
        ],
        connections: [
            { from: 'pump1', fromPort: 'Outlet', to: 'relief1', toPort: 'Inlet' },
            { from: 'relief1', fromPort: 'Outlet', to: 'cyl1', toPort: 'Cap-End' },
            { from: 'cyl1', fromPort: 'Rod-End', to: 'res1', toPort: 'Return' },
            { from: 'res1', toPort: 'Suction', to: 'pump1', fromPort: 'Inlet' }
        ],
        description: 'Basic single-cylinder system with pressure relief'
    },

    'Dual Cylinder System': {
        components: [
            {
                id: 'pump1',
                type: 'PUMP',
                x: 50,
                y: 150,
                properties: {
                    displacement: '15',
                    speed: '1450',
                    maxPressure: '210'
                }
            },
            {
                id: 'relief1',
                type: 'PRESSURE_RELIEF',
                x: 250,
                y: 150,
                properties: {
                    setPoint: '210'
                }
            },
            {
                id: 'flow1',
                type: 'FLOW_CONTROL',
                x: 450,
                y: 150,
                properties: {
                    flowSetting: '30'
                }
            },
            {
                id: 'cyl1',
                type: 'CYLINDER',
                x: 600,
                y: 50,
                properties: {
                    bore: '32',
                    stroke: '250'
                }
            },
            {
                id: 'cyl2',
                type: 'CYLINDER',
                x: 600,
                y: 250,
                properties: {
                    bore: '25',
                    stroke: '200'
                }
            },
            {
                id: 'res1',
                type: 'RESERVOIR',
                x: 800,
                y: 400,
                properties: {
                    volume: '300'
                }
            }
        ],
        connections: [
            { from: 'pump1', fromPort: 'Outlet', to: 'relief1', toPort: 'Inlet' },
            { from: 'relief1', fromPort: 'Outlet', to: 'flow1', toPort: 'Inlet' },
            { from: 'flow1', fromPort: 'Outlet', to: 'cyl1', toPort: 'Cap-End' },
            { from: 'cyl1', fromPort: 'Rod-End', to: 'res1', toPort: 'Return' },
            { from: 'cyl2', fromPort: 'Cap-End', to: 'res1', toPort: 'Return' },
            { from: 'res1', toPort: 'Suction', to: 'pump1', fromPort: 'Inlet' }
        ],
        description: 'Dual-cylinder system with flow control'
    },

    'Motor Drive System': {
        components: [
            {
                id: 'pump1',
                type: 'PUMP',
                x: 50,
                y: 200,
                properties: {
                    displacement: '20',
                    speed: '1450',
                    maxPressure: '210'
                }
            },
            {
                id: 'relief1',
                type: 'PRESSURE_RELIEF',
                x: 250,
                y: 200,
                properties: {
                    setPoint: '210'
                }
            },
            {
                id: 'motor1',
                type: 'MOTOR',
                x: 500,
                y: 100,
                properties: {
                    displacement: '10',
                    maxPressure: '210'
                }
            },
            {
                id: 'cooler1',
                type: 'COOLER',
                x: 500,
                y: 300,
                properties: {
                    coolingCapacity: '50'
                }
            },
            {
                id: 'res1',
                type: 'RESERVOIR',
                x: 700,
                y: 500,
                properties: {
                    volume: '500'
                }
            }
        ],
        connections: [
            { from: 'pump1', fromPort: 'Outlet', to: 'relief1', toPort: 'Inlet' },
            { from: 'relief1', fromPort: 'Outlet', to: 'motor1', toPort: 'Pressure' },
            { from: 'motor1', fromPort: 'Tank', to: 'cooler1', toPort: 'Inlet' },
            { from: 'cooler1', fromPort: 'Outlet', to: 'res1', toPort: 'Return' },
            { from: 'res1', toPort: 'Suction', to: 'pump1', fromPort: 'Inlet' }
        ],
        description: 'Hydraulic motor with cooling system'
    },

    'Pressure Control System': {
        components: [
            {
                id: 'pump1',
                type: 'PUMP',
                x: 50,
                y: 150,
                properties: {
                    displacement: '10',
                    speed: '1450',
                    maxPressure: '210'
                }
            },
            {
                id: 'relief1',
                type: 'PRESSURE_RELIEF',
                x: 250,
                y: 100,
                properties: {
                    setPoint: '210'
                }
            },
            {
                id: 'reducing1',
                type: 'PRESSURE_REDUCING',
                x: 450,
                y: 150,
                properties: {
                    outputPressure: '100'
                }
            },
            {
                id: 'acc1',
                type: 'ACCUMULATOR',
                x: 600,
                y: 150,
                properties: {
                    volume: '10',
                    preCharge: '80'
                }
            },
            {
                id: 'cyl1',
                type: 'CYLINDER',
                x: 750,
                y: 50,
                properties: {
                    bore: '25'
                }
            },
            {
                id: 'res1',
                type: 'RESERVOIR',
                x: 700,
                y: 400,
                properties: {
                    volume: '200'
                }
            }
        ],
        connections: [
            { from: 'pump1', fromPort: 'Outlet', to: 'relief1', toPort: 'Inlet' },
            { from: 'relief1', fromPort: 'Outlet', to: 'reducing1', toPort: 'Inlet' },
            { from: 'reducing1', fromPort: 'Outlet', to: 'acc1', toPort: 'Fluid' },
            { from: 'acc1', fromPort: 'Fluid', to: 'cyl1', toPort: 'Cap-End' },
            { from: 'cyl1', fromPort: 'Rod-End', to: 'res1', toPort: 'Return' },
            { from: 'res1', toPort: 'Suction', to: 'pump1', fromPort: 'Inlet' }
        ],
        description: 'Pressure control with accumulator for peak-shaving'
    },

    'Filtration System': {
        components: [
            {
                id: 'pump1',
                type: 'PUMP',
                x: 50,
                y: 150,
                properties: {
                    displacement: '10',
                    speed: '1450'
                }
            },
            {
                id: 'relief1',
                type: 'PRESSURE_RELIEF',
                x: 250,
                y: 150,
                properties: {
                    setPoint: '210'
                }
            },
            {
                id: 'filter1',
                type: 'FILTER',
                x: 450,
                y: 100,
                properties: {
                    filterMicrons: '10'
                }
            },
            {
                id: 'cooler1',
                type: 'COOLER',
                x: 450,
                y: 200,
                properties: {
                    coolingCapacity: '50'
                }
            },
            {
                id: 'cyl1',
                type: 'CYLINDER',
                x: 650,
                y: 100,
                properties: {
                    bore: '32'
                }
            },
            {
                id: 'res1',
                type: 'RESERVOIR',
                x: 700,
                y: 450,
                properties: {
                    volume: '400',
                    cleanlinessLevel: 'ISO 17/15/12'
                }
            }
        ],
        connections: [
            { from: 'pump1', fromPort: 'Outlet', to: 'relief1', toPort: 'Inlet' },
            { from: 'relief1', fromPort: 'Outlet', to: 'filter1', toPort: 'Inlet' },
            { from: 'filter1', fromPort: 'Outlet', to: 'cooler1', toPort: 'Inlet' },
            { from: 'cooler1', fromPort: 'Outlet', to: 'cyl1', toPort: 'Cap-End' },
            { from: 'cyl1', fromPort: 'Rod-End', to: 'res1', toPort: 'Return' },
            { from: 'res1', toPort: 'Suction', to: 'pump1', fromPort: 'Inlet' }
        ],
        description: 'Complete filtration and cooling circuit'
    }
};

export default HYDRAULIC_EXAMPLES;
