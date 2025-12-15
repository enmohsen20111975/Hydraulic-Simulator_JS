/**
 * INTEGRATION EXAMPLE
 * How to use the new professional features in your application
 */

import { MotorCalculations } from './modules/features/MotorCalculations.js';
import { VFDControlPanel } from './modules/ui/VFDControlPanel.js';
import { PLCIOSystem, PLCIOPresets } from './modules/integration/PLCIOSystem.js';
import { LadderLogicEditor } from './modules/ui/LadderLogicEditor.js';

// ============================================================================
// EXAMPLE 1: Using Enhanced Motor Calculations
// ============================================================================

function exampleMotorCalculations() {
    const motorCalc = new MotorCalculations();
    
    // Example: 7.5 kW, 400V, 50Hz, 4-pole motor
    const motorProps = {
        power: '7.5kW',
        voltage: '400',
        frequency: '50',
        poles: '4P',
        efficiency: '91.5%',
        powerFactor: '0.87',
        connection: 'Delta/Star',
        insulationClass: 'F',
        efficiencyClass: 'IE3'
    };
    
    // Calculate all motor parameters
    const motorData = motorCalc.calculateMotorParameters(motorProps);
    
    console.log('=== MOTOR PERFORMANCE DATA ===');
    console.log('Rated Power:', motorData.ratedPowerKW, 'kW');
    console.log('Rated Speed:', motorData.ratedSpeed, 'rpm');
    console.log('Rated Torque:', motorData.ratedTorque, 'Nm');
    console.log('Rated Current:', motorData.ratedCurrent, 'A');
    console.log('Starting Current:', motorData.startingCurrent, 'A');
    console.log('Efficiency:', motorData.efficiency);
    console.log('Power Factor:', motorData.powerFactor);
    console.log('Input Power:', motorData.inputPower, 'kW');
    console.log('Total Losses:', motorData.totalLosses, 'kW');
    console.log('Heat Generation:', motorData.heatGeneration);
    console.log('Recommended Starting:', motorData.startingMethod);
    
    // Get torque-speed curve
    const torqueCurve = motorCalc.getTorqueSpeedCurve(motorData);
    console.log('Torque-Speed Curve:', torqueCurve);
    
    // Get current-speed curve
    const currentCurve = motorCalc.getCurrentSpeedCurve(motorData);
    console.log('Current-Speed Curve:', currentCurve);
}

// ============================================================================
// EXAMPLE 2: Using Professional VFD Control Panel
// ============================================================================

function exampleVFDControl(state) {
    // Create VFD control panel
    const vfdPanel = new VFDControlPanel(state);
    
    // Make it globally accessible for UI
    window.vfdPanel = vfdPanel;
    
    // Find VFD component in circuit
    const vfdComponent = state.components.find(c => c.type === 'VFD');
    
    if (vfdComponent) {
        // Show VFD control panel
        vfdPanel.show(vfdComponent);
        
        // Access VFD parameters
        const params = vfdPanel.vfdParameters.get(vfdComponent.id);
        
        // Example: Programmatically set parameters
        params.P03_setFrequency = 45.0;  // Set frequency to 45 Hz
        params.P07_accelTime1 = 15.0;    // 15 second acceleration
        params.P08_decelTime1 = 12.0;    // 12 second deceleration
        params.P22_torqueBoost = 5.0;    // 5% torque boost
        
        // Configure digital inputs
        params.P71_DI1_function = 'Run';
        params.P72_DI2_function = 'FWD/REV';
        params.P73_DI3_function = 'Multi-speed 1';
        
        // Configure digital outputs
        params.P91_DO1_function = 'Running';
        params.P93_DO2_function = 'Fault Output';
        
        // Set motor parameters
        params.P11_motorPower = 7.5;     // 7.5 kW motor
        params.P12_motorVoltage = 400;   // 400V
        params.P13_motorCurrent = 15.2;  // 15.2A
        params.P14_motorFrequency = 50;  // 50 Hz
        params.P15_motorSpeed = 1450;    // 1450 rpm
        
        console.log('VFD configured for 7.5kW motor');
    }
}

// ============================================================================
// EXAMPLE 3: Using Professional PLC I/O System
// ============================================================================

function examplePLCIOSystem() {
    // Create PLC I/O system
    const plcIO = new PLCIOSystem();
    
    // Example 1: Manual module creation
    console.log('=== Creating I/O Modules ===');
    
    // Create 24V DC Digital Input module
    const diModule = plcIO.createModule(
        'DI_Module_1',
        'DI_24VDC_16CH',
        {
            name: 'Field_Inputs',
            slotNumber: 0,
            rackNumber: 0,
            pointNames: [
                'Start_Button',
                'Stop_Button',
                'Emergency_Stop',
                'Reset_Button',
                'Overload_Relay_M1',
                'Overload_Relay_M2',
                'Overload_Relay_M3',
                'Thermal_Switch',
                'Door_Interlock',
                'Pressure_Switch_High',
                'Pressure_Switch_Low',
                'Level_Switch',
                'Auto_Mode_Selector',
                'Manual_Mode_Selector',
                'Spare_DI_14',
                'Spare_DI_15'
            ]
        }
    );
    
    // Create 24V DC Digital Output module
    const doModule = plcIO.createModule(
        'DO_Module_1',
        'DO_24VDC_16CH_TRANSISTOR',
        {
            name: 'Field_Outputs',
            slotNumber: 1,
            rackNumber: 0,
            pointNames: [
                'Motor_Contactor_K1',
                'Motor_Contactor_K2',
                'Motor_Contactor_K3',
                'Star_Contactor',
                'Delta_Contactor',
                'Run_Lamp_Green',
                'Stop_Lamp_Red',
                'Fault_Lamp_Yellow',
                'VFD_Run_Command',
                'VFD_Reset',
                'Alarm_Horn',
                'Cooling_Fan',
                'Hydraulic_Pump',
                'Solenoid_Valve_1',
                'Solenoid_Valve_2',
                'Spare_DO_15'
            ]
        }
    );
    
    // Create Analog Input module
    const aiModule = plcIO.createModule(
        'AI_Module_1',
        'AI_CURRENT_8CH',
        {
            name: 'Process_Analog_Inputs',
            slotNumber: 2,
            rackNumber: 0,
            pointNames: [
                'VFD_Speed_Feedback',
                'VFD_Current_Feedback',
                'VFD_Torque_Feedback',
                'Motor_Temperature_RTD',
                'System_Pressure',
                'Flow_Rate',
                'Tank_Level',
                'Spare_AI_7'
            ]
        }
    );
    
    // Create Analog Output module
    const aoModule = plcIO.createModule(
        'AO_Module_1',
        'AO_CURRENT_4CH',
        {
            name: 'Process_Analog_Outputs',
            slotNumber: 3,
            rackNumber: 0,
            pointNames: [
                'VFD_Speed_Command',
                'VFD_Torque_Limit',
                'Valve_Position_Command',
                'Spare_AO_3'
            ]
        }
    );
    
    console.log('Created modules:', plcIO.getAllModules().length);
    
    // Example 2: Set I/O values by name
    console.log('=== Setting I/O Values ===');
    
    plcIO.setValueByName('Start_Button', true);
    plcIO.setValueByName('Motor_Contactor_K1', true);
    plcIO.setValueByName('Run_Lamp_Green', true);
    plcIO.setValueByName('VFD_Speed_Command', 45.5); // 45.5 Hz
    
    // Read I/O values
    const startButton = plcIO.getValueByName('Start_Button');
    const runLamp = plcIO.getValueByName('Run_Lamp_Green');
    console.log('Start Button:', startButton);
    console.log('Run Lamp:', runLamp);
    
    // Example 3: Export configuration
    console.log('=== Exporting Configuration ===');
    
    const config = plcIO.exportConfiguration();
    console.log('I/O Configuration:', JSON.stringify(config, null, 2));
    
    // Example 4: Generate wiring diagram
    const wiring = plcIO.generateWiringDiagram('DI_Module_1');
    console.log('Wiring Diagram:', wiring);
    
    // Example 5: Get diagnostics
    const diag = plcIO.getModuleDiagnostics('DI_Module_1');
    console.log('Module Diagnostics:', diag);
    
    // Example 6: Simulate I/O scan
    const scanResult = plcIO.scanIO();
    console.log('Scan completed:', scanResult);
    
    return plcIO;
}

// ============================================================================
// EXAMPLE 4: Using Motor Control Preset
// ============================================================================

function exampleMotorControlPreset() {
    const plcIO = new PLCIOSystem();
    
    // Load pre-configured motor control setup
    const preset = PLCIOPresets.motorControl;
    
    console.log('Loading preset:', preset.name);
    
    preset.modules.forEach((moduleConfig, index) => {
        const module = plcIO.createModule(
            `Module_${index}`,
            moduleConfig.type,
            {
                name: moduleConfig.name,
                slotNumber: index,
                pointNames: moduleConfig.pointNames
            }
        );
        console.log(`Created: ${module.name} with ${module.channels} channels`);
    });
    
    // Now you have a complete motor control I/O configuration!
    console.log('Motor Control Station configured with:');
    console.log('- Start/Stop buttons');
    console.log('- Emergency stop');
    console.log('- Motor contactors');
    console.log('- Status lamps');
    console.log('- VFD control signals');
    console.log('- Process feedback (speed, temperature, etc.)');
    
    return plcIO;
}

// ============================================================================
// EXAMPLE 5: Using Ladder Logic Editor
// ============================================================================

function exampleLadderLogicEditor(plcIOSystem) {
    // Create ladder logic editor with I/O system
    const ladderEditor = new LadderLogicEditor(plcIOSystem);
    
    // Make it globally accessible
    window.ladderEditor = ladderEditor;
    
    // Show the editor
    ladderEditor.show();
    
    console.log('Ladder Logic Editor opened');
    console.log('Available elements:', Object.keys(ladderEditor.elements).length);
    console.log('You can now:');
    console.log('- Drag elements from sidebar');
    console.log('- Build ladder logic programs');
    console.log('- Use I/O symbolic names');
    console.log('- Add rungs, comments');
    console.log('- Compile and download to PLC');
}

// ============================================================================
// EXAMPLE 6: Complete System Integration
// ============================================================================

function exampleCompleteSystem(state) {
    console.log('=== INITIALIZING PROFESSIONAL ELECTRICAL SYSTEM ===');
    
    // Step 1: Initialize motor calculations
    const motorCalc = new MotorCalculations();
    console.log('✓ Motor calculation engine initialized');
    
    // Step 2: Initialize PLC I/O system with motor control preset
    const plcIO = exampleMotorControlPreset();
    console.log('✓ PLC I/O system initialized with Motor Control preset');
    
    // Step 3: Initialize VFD control
    const vfdPanel = new VFDControlPanel(state);
    window.vfdPanel = vfdPanel;
    console.log('✓ VFD control panel initialized');
    
    // Step 4: Initialize Ladder Logic Editor
    const ladderEditor = new LadderLogicEditor(plcIO);
    window.ladderEditor = ladderEditor;
    console.log('✓ Ladder Logic Editor initialized');
    
    // Step 5: Connect VFD component
    const vfdComponent = state.components.find(c => c.type === 'VFD');
    if (vfdComponent) {
        vfdPanel.show(vfdComponent);
        console.log('✓ VFD control panel connected');
    }
    
    // Step 6: Calculate motor parameters
    const motorComponent = state.components.find(c => c.type === 'MOTOR_3PHASE');
    if (motorComponent) {
        const motorData = motorCalc.calculateMotorParameters(motorComponent.properties);
        console.log('✓ Motor parameters calculated');
        console.log('  Power:', motorData.ratedPowerKW, 'kW');
        console.log('  Speed:', motorData.ratedSpeed, 'rpm');
        console.log('  Torque:', motorData.ratedTorque, 'Nm');
        console.log('  Current:', motorData.ratedCurrent, 'A');
    }
    
    console.log('=== SYSTEM READY ===');
    console.log('All professional features are now available!');
    
    return {
        motorCalc,
        plcIO,
        vfdPanel,
        ladderEditor
    };
}

// ============================================================================
// EXAMPLE 7: Add to Your Application (app.js)
// ============================================================================

/*
// In your app.js or main application file:

import { MotorCalculations } from './modules/features/MotorCalculations.js';
import { VFDControlPanel } from './modules/ui/VFDControlPanel.js';
import { PLCIOSystem } from './modules/integration/PLCIOSystem.js';
import { LadderLogicEditor } from './modules/ui/LadderLogicEditor.js';

// Initialize systems when app starts
window.addEventListener('DOMContentLoaded', () => {
    // Initialize state first
    const state = window.state || { components: [] };
    
    // Initialize professional systems
    window.professionalSystems = exampleCompleteSystem(state);
    
    console.log('Professional electrical engineering features loaded!');
});

// Add UI buttons to trigger features:
// - Button to open VFD control panel
// - Button to open Ladder Logic Editor
// - Button to show motor calculations
// - Button to configure PLC I/O

*/

// ============================================================================
// EXPORTS
// ============================================================================

export {
    exampleMotorCalculations,
    exampleVFDControl,
    examplePLCIOSystem,
    exampleMotorControlPreset,
    exampleLadderLogicEditor,
    exampleCompleteSystem
};

// ============================================================================
// USAGE NOTES
// ============================================================================

/*
These examples show how to integrate the new professional features:

1. MotorCalculations: Provides comprehensive motor performance data
   - Use when displaying motor properties
   - Use for motor selection and sizing
   - Use for performance analysis

2. VFDControlPanel: Full VFD parameter management and control
   - Double-click VFD component to open
   - Configure all 200+ VFD parameters
   - Monitor real-time VFD status
   - Control motor through VFD

3. PLCIOSystem: Professional I/O module management
   - Create various I/O module types
   - Assign symbolic names to I/O points
   - Use presets for common applications
   - Export configuration and wiring diagrams

4. LadderLogicEditor: Full-screen ladder programming
   - Full IEC 61131-3 compliant
   - Drag-drop programming
   - Use I/O symbolic names
   - Compile and download to PLC

To integrate into your app:
- Import the modules in your app.js
- Initialize on DOMContentLoaded
- Add UI buttons to trigger features
- Connect to your existing component system
*/
