/**
 * PROFESSIONAL VFD CONTROL PANEL
 * Full Variable Frequency Drive Parameter Management
 * Industry-standard controls and monitoring
 */

export class VFDControlPanel {
    constructor(state) {
        this.state = state;
        this.panel = null;
        this.selectedVFD = null;
        this.updateInterval = null;
        
        // VFD Control Parameters (industry-standard)
        this.vfdParameters = new Map(); // vfdId -> parameters
    }

    /**
     * Show VFD control panel for a specific VFD
     */
    show(vfdComponent) {
        this.selectedVFD = vfdComponent;
        
        if (!this.vfdParameters.has(vfdComponent.id)) {
            this.initializeVFDParameters(vfdComponent);
        }
        
        if (!this.panel) {
            this.createPanel();
        }
        
        this.panel.style.display = 'block';
        this.updateDisplay();
        this.startMonitoring();
    }

    /**
     * Initialize VFD parameters with industry defaults
     */
    initializeVFDParameters(vfdComponent) {
        const props = vfdComponent.properties || {};
        
        const parameters = {
            // Basic Information
            id: vfdComponent.id,
            name: props.name || `VFD-${vfdComponent.id}`,
            manufacturer: props.manufacturer || 'Generic',
            model: props.model || 'Standard VFD',
            
            // Ratings
            ratedPower: props.power || '2.2kW',
            inputVoltage: props.inputVoltage || '400V 3Ph',
            outputVoltage: props.outputVoltage || '0-400V',
            outputCurrent: parseFloat(props.outputCurrent) || 5.0,
            
            // Control Mode
            controlMode: props.controlMode || 'V/f',
            
            // Basic Parameters (P01-P10)
            P01_frequencySource: 'Keypad',      // Keypad, AI1, AI2, Modbus, PLC
            P02_runCommand: 'Keypad',            // Keypad, Terminal, Modbus
            P03_setFrequency: 50.0,              // Hz
            P04_baseFrequency: 50.0,             // Hz
            P05_maxFrequency: 400.0,             // Hz
            P06_minFrequency: 0.0,               // Hz
            P07_accelTime1: 10.0,                // seconds
            P08_decelTime1: 10.0,                // seconds
            P09_directionMode: 'Forward',        // Forward, Reverse, Both
            P10_carrierFreq: 4.0,                // kHz
            
            // Motor Parameters (P11-P20)
            P11_motorPower: parseFloat(props.power) || 2.2,  // kW
            P12_motorVoltage: 400,               // V
            P13_motorCurrent: 5.0,               // A
            P14_motorFrequency: 50.0,            // Hz
            P15_motorSpeed: 1450,                // rpm
            P16_motorPoles: 4,                   // poles
            P17_motorRs: 2.5,                    // Stator resistance (Ω)
            P18_motorRr: 2.3,                    // Rotor resistance (Ω)
            P19_motorLs: 0.15,                   // Stator inductance (H)
            P20_motorLr: 0.15,                   // Rotor inductance (H)
            
            // V/f Control (P21-P30)
            P21_vfCurveMode: 'Linear',           // Linear, Square, Custom
            P22_torqueBoost: 0.0,                // %
            P23_cutoffFreq: 5.0,                 // Hz
            P24_vfSeparation: 0.0,               // V
            
            // Vector Control (P31-P40)
            P31_autoTuning: 'No',                // No, Static, Rotational
            P32_speedLoopKp: 100,                // Proportional gain
            P33_speedLoopKi: 50,                 // Integral gain
            P34_currentLoopKp: 100,              // Current P gain
            P35_currentLoopKi: 50,               // Current I gain
            P36_slipCompensation: 100,           // %
            
            // Start/Stop Control (P41-P50)
            P41_startMode: 'Normal',             // Normal, DC Brake, Speed Search
            P42_dcBrakeTime: 0.0,                // seconds
            P43_dcBrakeVoltage: 0.0,             // %
            P44_startFrequency: 0.5,             // Hz
            P45_stopMode: 'Ramp',                // Ramp, Coast, DC Brake
            P46_brakingResistor: 'No',           // No, Yes
            P47_brakeUseRate: 0,                 // %
            P48_brakeThreshold: 700,             // V
            
            // Multi-Speed (P51-P60)
            P51_speed1: 10.0,                    // Hz
            P52_speed2: 20.0,                    // Hz
            P53_speed3: 30.0,                    // Hz
            P54_speed4: 40.0,                    // Hz
            P55_speed5: 50.0,                    // Hz
            P56_jogFrequency: 10.0,              // Hz
            P57_jogAccelTime: 5.0,               // seconds
            P58_jogDecelTime: 5.0,               // seconds
            
            // Analog Input (P61-P70)
            P61_AI1_function: 'Frequency',       // Frequency, Voltage, Current, PID
            P62_AI1_min: 0.0,                    // V or mA
            P63_AI1_max: 10.0,                   // V or mA
            P64_AI1_filterTime: 0.1,             // seconds
            P65_AI2_function: 'Disabled',
            P66_AI2_min: 0.0,
            P67_AI2_max: 10.0,
            P68_AI2_filterTime: 0.1,
            
            // Digital Input (P71-P90)
            P71_DI1_function: 'Run',             // Run, Stop, Jog, Reset, Multi-speed, etc.
            P72_DI2_function: 'FWD/REV',
            P73_DI3_function: 'Multi-speed 1',
            P74_DI4_function: 'Multi-speed 2',
            P75_DI5_function: 'Reset',
            P76_DI6_function: 'External Fault',
            P77_DI7_function: 'Free Run Stop',
            P78_DI8_function: 'Jog',
            
            // Digital Output (P91-P100)
            P91_DO1_function: 'Running',         // Running, Fault, At Freq, Ready, etc.
            P92_DO1_mode: 'Normal Open',
            P93_DO2_function: 'Fault Output',
            P94_DO2_mode: 'Normal Open',
            P95_relay1_function: 'At Frequency',
            P96_relay2_function: 'Alarm',
            
            // Protection (P101-P120)
            P101_overVoltage: 800,               // V
            P102_underVoltage: 350,              // V
            P103_overCurrent: 200,               // % of rated
            P104_overLoad: 120,                  // % of rated
            P105_motorOverheat: 'PTC',           // PTC, Thermal Model, External
            P106_stallProtection: 'Yes',
            P107_outputPhase: 'Yes',             // Phase loss detection
            P108_inputPhase: 'Yes',
            P109_groundFault: 'Yes',
            P110_externalFault: 'Alarm Only',   // Disabled, Alarm, Trip
            
            // Communication (P121-P140)
            P121_commsProtocol: props.communication || 'Modbus RTU',
            P122_baudRate: 9600,
            P123_slaveAddress: 1,
            P124_parity: 'None',                 // None, Even, Odd
            P125_stopBits: 1,
            P126_commsTimeout: 0,                // 0=disabled, seconds
            
            // PID Control (P141-P160)
            P141_PID_source: 'AI1',
            P142_PID_feedback: 'AI2',
            P143_PID_Kp: 100,
            P144_PID_Ki: 50,
            P145_PID_Kd: 0,
            P146_PID_setpoint: 50.0,
            
            // Advanced (P161-P200)
            P161_energySaving: 'No',             // No, Yes (Optimize for efficiency)
            P162_autoVoltageReg: 'Yes',          // AVR
            P163_overModulation: 'No',
            P164_deadTimeCompensation: 'Yes',
            P165_carriageFreqMode: 'Fixed',      // Fixed, Random PWM
            
            // === RUNTIME VALUES ===
            runtime: {
                running: false,
                frequency: 0.0,                  // Current output frequency Hz
                outputVoltage: 0.0,              // Current output voltage V
                outputCurrent: 0.0,              // Current output current A
                motorSpeed: 0,                   // rpm
                dcBusVoltage: 0,                 // DC link voltage V
                outputPower: 0.0,                // kW
                powerFactor: 0.0,
                torque: 0.0,                     // % or Nm
                temperature: 25,                 // °C
                runTime: 0,                      // hours
                energyConsumed: 0,               // kWh
                
                // Status
                direction: 'Forward',            // Forward, Reverse, Stopped
                atSetFrequency: false,
                commandSource: 'Keypad',         // Keypad, Terminal, Comm
                faultCode: 0,                    // 0=no fault
                warningCode: 0,
                
                // Digital I/O States
                digitalInputs: [false, false, false, false, false, false, false, false],
                digitalOutputs: [false, false],
                relayOutputs: [false, false],
                
                // Analog I/O
                analogInput1: 0.0,               // V or mA
                analogInput2: 0.0,
                analogOutput: 0.0
            }
        };
        
        this.vfdParameters.set(vfdComponent.id, parameters);
    }

    /**
     * Create VFD control panel UI
     */
    createPanel() {
        this.panel = document.createElement('div');
        this.panel.id = 'vfdControlPanel';
        this.panel.className = 'vfd-control-panel';
        
        this.panel.innerHTML = `
            <div class="panel-header">
                <h3>⚡ VFD Control Panel</h3>
                <button class="close-btn" onclick="window.vfdPanel?.hide()">✕</button>
            </div>
            
            <div class="vfd-info-bar">
                <span id="vfdName">VFD-001</span>
                <span id="vfdStatus" class="status-stopped">STOPPED</span>
            </div>
            
            <div class="vfd-tabs">
                <button class="vfd-tab-btn active" data-tab="monitor">Monitor</button>
                <button class="vfd-tab-btn" data-tab="control">Control</button>
                <button class="vfd-tab-btn" data-tab="parameters">Parameters</button>
                <button class="vfd-tab-btn" data-tab="io">I/O Config</button>
                <button class="vfd-tab-btn" data-tab="protection">Protection</button>
                <button class="vfd-tab-btn" data-tab="comm">Communication</button>
            </div>
            
            <div class="vfd-content">
                <div class="vfd-tab-content active" id="vfd-monitor-tab"></div>
                <div class="vfd-tab-content" id="vfd-control-tab"></div>
                <div class="vfd-tab-content" id="vfd-parameters-tab"></div>
                <div class="vfd-tab-content" id="vfd-io-tab"></div>
                <div class="vfd-tab-content" id="vfd-protection-tab"></div>
                <div class="vfd-tab-content" id="vfd-comm-tab"></div>
            </div>
            
            <div class="vfd-control-buttons">
                <button id="vfdStart" class="vfd-btn vfd-start-btn">
                    <i class="fas fa-play"></i> START
                </button>
                <button id="vfdStop" class="vfd-btn vfd-stop-btn">
                    <i class="fas fa-stop"></i> STOP
                </button>
                <button id="vfdJog" class="vfd-btn vfd-jog-btn">
                    <i class="fas fa-forward"></i> JOG
                </button>
                <button id="vfdReset" class="vfd-btn vfd-reset-btn">
                    <i class="fas fa-redo"></i> RESET
                </button>
                <button id="vfdReverse" class="vfd-btn vfd-rev-btn">
                    <i class="fas fa-exchange-alt"></i> FWD/REV
                </button>
            </div>
        `;
        
        document.body.appendChild(this.panel);
        this.makeDraggable();
        this.attachEventListeners();
        this.addStyles();
    }

    makeDraggable() {
        const header = this.panel.querySelector('.panel-header');
        if (!header) return;
        
        let isDragging = false;
        let currentX, currentY, initialX, initialY;

        header.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('close-btn')) return;
            
            isDragging = true;
            initialX = e.clientX - this.panel.offsetLeft;
            initialY = e.clientY - this.panel.offsetTop;
            this.panel.style.cursor = 'move';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
            
            currentX = Math.max(0, Math.min(currentX, window.innerWidth - this.panel.offsetWidth));
            currentY = Math.max(0, Math.min(currentY, window.innerHeight - this.panel.offsetHeight));
            
            this.panel.style.left = currentX + 'px';
            this.panel.style.top = currentY + 'px';
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            this.panel.style.cursor = 'default';
        });
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Tab switching
        this.panel.querySelectorAll('.vfd-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });
        
        // Control buttons
        document.getElementById('vfdStart')?.addEventListener('click', () => this.startVFD());
        document.getElementById('vfdStop')?.addEventListener('click', () => this.stopVFD());
        document.getElementById('vfdJog')?.addEventListener('click', () => this.jogVFD());
        document.getElementById('vfdReset')?.addEventListener('click', () => this.resetVFD());
        document.getElementById('vfdReverse')?.addEventListener('click', () => this.toggleDirection());
    }

    /**
     * Switch tab
     */
    switchTab(tabName) {
        // Update tab buttons
        this.panel.querySelectorAll('.vfd-tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Update tab content
        this.panel.querySelectorAll('.vfd-tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `vfd-${tabName}-tab`);
        });
        
        this.updateDisplay();
    }

    /**
     * Update display based on current tab
     */
    updateDisplay() {
        if (!this.selectedVFD) return;
        
        const params = this.vfdParameters.get(this.selectedVFD.id);
        if (!params) return;
        
        // Update info bar
        document.getElementById('vfdName').textContent = params.name;
        const statusEl = document.getElementById('vfdStatus');
        statusEl.textContent = params.runtime.running ? 'RUNNING' : 'STOPPED';
        statusEl.className = params.runtime.running ? 'status-running' : 'status-stopped';
        
        // Update active tab
        const activeTab = this.panel.querySelector('.vfd-tab-content.active');
        if (!activeTab) return;
        
        if (activeTab.id === 'vfd-monitor-tab') {
            this.updateMonitorTab(params);
        } else if (activeTab.id === 'vfd-control-tab') {
            this.updateControlTab(params);
        } else if (activeTab.id === 'vfd-parameters-tab') {
            this.updateParametersTab(params);
        } else if (activeTab.id === 'vfd-io-tab') {
            this.updateIOTab(params);
        } else if (activeTab.id === 'vfd-protection-tab') {
            this.updateProtectionTab(params);
        } else if (activeTab.id === 'vfd-comm-tab') {
            this.updateCommTab(params);
        }
    }

    /**
     * Update monitor tab - Real-time values
     */
    updateMonitorTab(params) {
        const tab = document.getElementById('vfd-monitor-tab');
        const rt = params.runtime;
        
        tab.innerHTML = `
            <div class="vfd-monitor-grid">
                <div class="monitor-card">
                    <h4>Output Frequency</h4>
                    <div class="monitor-value">${rt.frequency.toFixed(2)} Hz</div>
                    <div class="monitor-bar">
                        <div class="monitor-bar-fill" style="width: ${(rt.frequency / params.P05_maxFrequency * 100)}%"></div>
                    </div>
                </div>
                
                <div class="monitor-card">
                    <h4>Output Voltage</h4>
                    <div class="monitor-value">${rt.outputVoltage.toFixed(1)} V</div>
                </div>
                
                <div class="monitor-card">
                    <h4>Output Current</h4>
                    <div class="monitor-value">${rt.outputCurrent.toFixed(2)} A</div>
                    <div class="monitor-bar">
                        <div class="monitor-bar-fill" style="width: ${(rt.outputCurrent / params.outputCurrent * 100)}%"></div>
                    </div>
                </div>
                
                <div class="monitor-card">
                    <h4>Motor Speed</h4>
                    <div class="monitor-value">${rt.motorSpeed} rpm</div>
                </div>
                
                <div class="monitor-card">
                    <h4>DC Bus Voltage</h4>
                    <div class="monitor-value">${rt.dcBusVoltage} V</div>
                </div>
                
                <div class="monitor-card">
                    <h4>Output Power</h4>
                    <div class="monitor-value">${rt.outputPower.toFixed(2)} kW</div>
                </div>
                
                <div class="monitor-card">
                    <h4>Torque</h4>
                    <div class="monitor-value">${rt.torque.toFixed(1)} %</div>
                </div>
                
                <div class="monitor-card">
                    <h4>Power Factor</h4>
                    <div class="monitor-value">${rt.powerFactor.toFixed(3)}</div>
                </div>
                
                <div class="monitor-card">
                    <h4>Drive Temperature</h4>
                    <div class="monitor-value">${rt.temperature}°C</div>
                </div>
                
                <div class="monitor-card full-width">
                    <h4>Status</h4>
                    <div class="status-grid">
                        <span class="${rt.running ? 'status-active' : ''}">Running: ${rt.running ? 'YES' : 'NO'}</span>
                        <span class="${rt.atSetFrequency ? 'status-active' : ''}">At Set Freq: ${rt.atSetFrequency ? 'YES' : 'NO'}</span>
                        <span>Direction: ${rt.direction}</span>
                        <span>Command: ${rt.commandSource}</span>
                    </div>
                </div>
                
                <div class="monitor-card full-width">
                    <h4>Runtime Info</h4>
                    <div class="runtime-grid">
                        <span>Run Time: ${rt.runTime.toFixed(1)} hrs</span>
                        <span>Energy: ${rt.energyConsumed.toFixed(2)} kWh</span>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Update control tab - Frequency and speed control
     */
    updateControlTab(params) {
        const tab = document.getElementById('vfd-control-tab');
        
        tab.innerHTML = `
            <div class="control-section">
                <h4>Frequency Control</h4>
                <div class="control-group">
                    <label>Set Frequency (P03)</label>
                    <input type="number" id="setFreq" value="${params.P03_setFrequency}" 
                           min="${params.P06_minFrequency}" max="${params.P05_maxFrequency}" step="0.1">
                    <span class="unit">Hz</span>
                    <input type="range" id="setFreqSlider" value="${params.P03_setFrequency}" 
                           min="${params.P06_minFrequency}" max="${params.P05_maxFrequency}" step="0.1">
                </div>
                
                <div class="control-group">
                    <label>Acceleration Time (P07)</label>
                    <input type="number" id="accelTime" value="${params.P07_accelTime1}" min="0.1" max="3600" step="0.1">
                    <span class="unit">seconds</span>
                </div>
                
                <div class="control-group">
                    <label>Deceleration Time (P08)</label>
                    <input type="number" id="decelTime" value="${params.P08_decelTime1}" min="0.1" max="3600" step="0.1">
                    <span class="unit">seconds</span>
                </div>
                
                <div class="control-group">
                    <label>Direction Mode (P09)</label>
                    <select id="dirMode">
                        <option ${params.P09_directionMode === 'Forward' ? 'selected' : ''}>Forward</option>
                        <option ${params.P09_directionMode === 'Reverse' ? 'selected' : ''}>Reverse</option>
                        <option ${params.P09_directionMode === 'Both' ? 'selected' : ''}>Both</option>
                    </select>
                </div>
                
                <h4>Multi-Speed Settings</h4>
                <div class="multispeed-grid">
                    <div class="control-group">
                        <label>Speed 1 (P51)</label>
                        <input type="number" value="${params.P51_speed1}" min="0" max="${params.P05_maxFrequency}" step="0.1">
                        <button class="speed-btn">Set</button>
                    </div>
                    <div class="control-group">
                        <label>Speed 2 (P52)</label>
                        <input type="number" value="${params.P52_speed2}" min="0" max="${params.P05_maxFrequency}" step="0.1">
                        <button class="speed-btn">Set</button>
                    </div>
                    <div class="control-group">
                        <label>Speed 3 (P53)</label>
                        <input type="number" value="${params.P53_speed3}" min="0" max="${params.P05_maxFrequency}" step="0.1">
                        <button class="speed-btn">Set</button>
                    </div>
                    <div class="control-group">
                        <label>Speed 4 (P54)</label>
                        <input type="number" value="${params.P54_speed4}" min="0" max="${params.P05_maxFrequency}" step="0.1">
                        <button class="speed-btn">Set</button>
                    </div>
                </div>
                
                <h4>Jog Control</h4>
                <div class="control-group">
                    <label>Jog Frequency (P56)</label>
                    <input type="number" id="jogFreq" value="${params.P56_jogFrequency}" min="0" max="50" step="0.1">
                    <span class="unit">Hz</span>
                </div>
            </div>
        `;
        
        // Add event listeners for controls
        this.attachControlEventListeners(params);
    }

    /**
     * Update parameters tab - All VFD parameters
     */
    updateParametersTab(params) {
        const tab = document.getElementById('vfd-parameters-tab');
        
        tab.innerHTML = `
            <div class="params-section">
                <h4>Motor Parameters</h4>
                <table class="params-table">
                    <tr><td>P11 - Motor Power</td><td><input type="number" value="${params.P11_motorPower}" step="0.1"></td><td>kW</td></tr>
                    <tr><td>P12 - Motor Voltage</td><td><input type="number" value="${params.P12_motorVoltage}"></td><td>V</td></tr>
                    <tr><td>P13 - Motor Current</td><td><input type="number" value="${params.P13_motorCurrent}" step="0.1"></td><td>A</td></tr>
                    <tr><td>P14 - Motor Frequency</td><td><input type="number" value="${params.P14_motorFrequency}" step="0.1"></td><td>Hz</td></tr>
                    <tr><td>P15 - Motor Speed</td><td><input type="number" value="${params.P15_motorSpeed}"></td><td>rpm</td></tr>
                    <tr><td>P16 - Motor Poles</td><td><input type="number" value="${params.P16_motorPoles}" min="2" max="12" step="2"></td><td>poles</td></tr>
                </table>
                
                <h4>V/f Control (P21-P24)</h4>
                <table class="params-table">
                    <tr><td>P21 - V/f Curve</td><td>
                        <select><option>Linear</option><option>Square</option><option>Custom</option></select>
                    </td><td></td></tr>
                    <tr><td>P22 - Torque Boost</td><td><input type="number" value="${params.P22_torqueBoost}" min="0" max="30" step="0.1"></td><td>%</td></tr>
                    <tr><td>P23 - Cutoff Frequency</td><td><input type="number" value="${params.P23_cutoffFreq}" step="0.1"></td><td>Hz</td></tr>
                </table>
                
                <h4>Start/Stop (P41-P48)</h4>
                <table class="params-table">
                    <tr><td>P41 - Start Mode</td><td>
                        <select><option>Normal</option><option>DC Brake First</option><option>Speed Search</option></select>
                    </td><td></td></tr>
                    <tr><td>P42 - DC Brake Time</td><td><input type="number" value="${params.P42_dcBrakeTime}" step="0.1"></td><td>s</td></tr>
                    <tr><td>P43 - DC Brake Voltage</td><td><input type="number" value="${params.P43_dcBrakeVoltage}" min="0" max="100"></td><td>%</td></tr>
                    <tr><td>P44 - Start Frequency</td><td><input type="number" value="${params.P44_startFrequency}" step="0.1"></td><td>Hz</td></tr>
                    <tr><td>P45 - Stop Mode</td><td>
                        <select><option>Ramp</option><option>Coast</option><option>DC Brake</option></select>
                    </td><td></td></tr>
                </table>
            </div>
        `;
    }

    /**
     * Update I/O configuration tab
     */
    updateIOTab(params) {
        const tab = document.getElementById('vfd-io-tab');
        const rt = params.runtime;
        
        tab.innerHTML = `
            <div class="io-section">
                <h4>Digital Inputs Status & Configuration</h4>
                <table class="io-table">
                    <thead>
                        <tr><th>Terminal</th><th>Function</th><th>State</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>DI1</td><td>${params.P71_DI1_function}</td><td class="${rt.digitalInputs[0] ? 'io-active' : 'io-inactive'}">${rt.digitalInputs[0] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>DI2</td><td>${params.P72_DI2_function}</td><td class="${rt.digitalInputs[1] ? 'io-active' : 'io-inactive'}">${rt.digitalInputs[1] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>DI3</td><td>${params.P73_DI3_function}</td><td class="${rt.digitalInputs[2] ? 'io-active' : 'io-inactive'}">${rt.digitalInputs[2] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>DI4</td><td>${params.P74_DI4_function}</td><td class="${rt.digitalInputs[3] ? 'io-active' : 'io-inactive'}">${rt.digitalInputs[3] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>DI5</td><td>${params.P75_DI5_function}</td><td class="${rt.digitalInputs[4] ? 'io-active' : 'io-inactive'}">${rt.digitalInputs[4] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>DI6</td><td>${params.P76_DI6_function}</td><td class="${rt.digitalInputs[5] ? 'io-active' : 'io-inactive'}">${rt.digitalInputs[5] ? 'ON' : 'OFF'}</td></tr>
                    </tbody>
                </table>
                
                <h4>Digital Outputs Status & Configuration</h4>
                <table class="io-table">
                    <thead>
                        <tr><th>Terminal</th><th>Function</th><th>Mode</th><th>State</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>DO1</td><td>${params.P91_DO1_function}</td><td>${params.P92_DO1_mode}</td><td class="${rt.digitalOutputs[0] ? 'io-active' : 'io-inactive'}">${rt.digitalOutputs[0] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>DO2</td><td>${params.P93_DO2_function}</td><td>${params.P94_DO2_mode}</td><td class="${rt.digitalOutputs[1] ? 'io-active' : 'io-inactive'}">${rt.digitalOutputs[1] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>RLY1</td><td>${params.P95_relay1_function}</td><td>Relay</td><td class="${rt.relayOutputs[0] ? 'io-active' : 'io-inactive'}">${rt.relayOutputs[0] ? 'ON' : 'OFF'}</td></tr>
                        <tr><td>RLY2</td><td>${params.P96_relay2_function}</td><td>Relay</td><td class="${rt.relayOutputs[1] ? 'io-active' : 'io-inactive'}">${rt.relayOutputs[1] ? 'ON' : 'OFF'}</td></tr>
                    </tbody>
                </table>
                
                <h4>Analog I/O</h4>
                <table class="io-table">
                    <thead>
                        <tr><th>Terminal</th><th>Function</th><th>Value</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>AI1</td><td>${params.P61_AI1_function}</td><td>${rt.analogInput1.toFixed(2)} V</td></tr>
                        <tr><td>AI2</td><td>${params.P65_AI2_function}</td><td>${rt.analogInput2.toFixed(2)} V</td></tr>
                        <tr><td>AO</td><td>Output</td><td>${rt.analogOutput.toFixed(2)} V</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    /**
     * Update protection settings tab
     */
    updateProtectionTab(params) {
        const tab = document.getElementById('vfd-protection-tab');
        
        tab.innerHTML = `
            <div class="protection-section">
                <h4>Voltage Protection</h4>
                <table class="params-table">
                    <tr><td>P101 - Over Voltage Limit</td><td><input type="number" value="${params.P101_overVoltage}"></td><td>V</td></tr>
                    <tr><td>P102 - Under Voltage Limit</td><td><input type="number" value="${params.P102_underVoltage}"></td><td>V</td></tr>
                </table>
                
                <h4>Current Protection</h4>
                <table class="params-table">
                    <tr><td>P103 - Over Current Limit</td><td><input type="number" value="${params.P103_overCurrent}"></td><td>% rated</td></tr>
                    <tr><td>P104 - Overload Protection</td><td><input type="number" value="${params.P104_overLoad}"></td><td>% rated</td></tr>
                </table>
                
                <h4>Other Protection</h4>
                <table class="params-table">
                    <tr><td>P105 - Motor Overheat Protection</td><td>
                        <select><option>PTC</option><option>Thermal Model</option><option>External</option><option>Disabled</option></select>
                    </td><td></td></tr>
                    <tr><td>P106 - Stall Protection</td><td>
                        <select><option>Yes</option><option>No</option></select>
                    </td><td></td></tr>
                    <tr><td>P107 - Output Phase Loss</td><td>
                        <select><option>Yes</option><option>No</option></select>
                    </td><td></td></tr>
                    <tr><td>P108 - Input Phase Loss</td><td>
                        <select><option>Yes</option><option>No</option></select>
                    </td><td></td></tr>
                    <tr><td>P109 - Ground Fault</td><td>
                        <select><option>Yes</option><option>No</option></select>
                    </td><td></td></tr>
                </table>
                
                <div class="fault-history">
                    <h4>Fault History</h4>
                    <div class="fault-list">
                        <p class="no-faults">No faults recorded</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Update communication settings tab
     */
    updateCommTab(params) {
        const tab = document.getElementById('vfd-comm-tab');
        
        tab.innerHTML = `
            <div class="comm-section">
                <h4>Communication Settings</h4>
                <table class="params-table">
                    <tr><td>P121 - Protocol</td><td>
                        <select><option>Modbus RTU</option><option>Modbus TCP</option><option>Profibus</option><option>EtherCAT</option><option>PROFINET</option></select>
                    </td><td></td></tr>
                    <tr><td>P122 - Baud Rate</td><td>
                        <select><option>9600</option><option>19200</option><option>38400</option><option>57600</option><option>115200</option></select>
                    </td><td>bps</td></tr>
                    <tr><td>P123 - Slave Address</td><td><input type="number" value="${params.P123_slaveAddress}" min="1" max="247"></td><td></td></tr>
                    <tr><td>P124 - Parity</td><td>
                        <select><option>None</option><option>Even</option><option>Odd</option></select>
                    </td><td></td></tr>
                    <tr><td>P125 - Stop Bits</td><td>
                        <select><option>1</option><option>2</option></select>
                    </td><td></td></tr>
                    <tr><td>P126 - Comm Timeout</td><td><input type="number" value="${params.P126_commsTimeout}" min="0" max="60"></td><td>seconds (0=disabled)</td></tr>
                </table>
                
                <h4>Modbus Register Map</h4>
                <table class="register-table">
                    <thead>
                        <tr><th>Address</th><th>Description</th><th>Type</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>40001</td><td>Output Frequency</td><td>Read</td></tr>
                        <tr><td>40002</td><td>Output Current</td><td>Read</td></tr>
                        <tr><td>40003</td><td>Output Voltage</td><td>Read</td></tr>
                        <tr><td>40004</td><td>DC Bus Voltage</td><td>Read</td></tr>
                        <tr><td>40005</td><td>Output Power</td><td>Read</td></tr>
                        <tr><td>40006</td><td>Motor Speed</td><td>Read</td></tr>
                        <tr><td>40100</td><td>Set Frequency</td><td>Read/Write</td></tr>
                        <tr><td>40101</td><td>Run Command</td><td>Write</td></tr>
                        <tr><td>40102</td><td>Stop Command</td><td>Write</td></tr>
                        <tr><td>40103</td><td>Reset Fault</td><td>Write</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    // Control button actions
    startVFD() {
        if (!this.selectedVFD) return;
        const params = this.vfdParameters.get(this.selectedVFD.id);
        if (!params) return;
        
        params.runtime.running = true;
        params.runtime.commandSource = 'Keypad';
        this.updateDisplay();
        console.log(`VFD ${params.name} started`);
    }

    stopVFD() {
        if (!this.selectedVFD) return;
        const params = this.vfdParameters.get(this.selectedVFD.id);
        if (!params) return;
        
        params.runtime.running = false;
        this.updateDisplay();
        console.log(`VFD ${params.name} stopped`);
    }

    jogVFD() {
        console.log('Jog function activated');
    }

    resetVFD() {
        if (!this.selectedVFD) return;
        const params = this.vfdParameters.get(this.selectedVFD.id);
        if (!params) return;
        
        params.runtime.faultCode = 0;
        params.runtime.warningCode = 0;
        console.log(`VFD ${params.name} reset`);
    }

    toggleDirection() {
        if (!this.selectedVFD) return;
        const params = this.vfdParameters.get(this.selectedVFD.id);
        if (!params) return;
        
        params.runtime.direction = params.runtime.direction === 'Forward' ? 'Reverse' : 'Forward';
        this.updateDisplay();
    }

    attachControlEventListeners(params) {
        // Frequency slider
        const freqSlider = document.getElementById('setFreqSlider');
        const freqInput = document.getElementById('setFreq');
        
        if (freqSlider && freqInput) {
            freqSlider.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                freqInput.value = value;
                params.P03_setFrequency = value;
            });
            
            freqInput.addEventListener('change', (e) => {
                const value = parseFloat(e.target.value);
                freqSlider.value = value;
                params.P03_setFrequency = value;
            });
        }
    }

    hide() {
        if (this.panel) {
            this.panel.style.display = 'none';
        }
        this.stopMonitoring();
    }

    startMonitoring() {
        if (this.updateInterval) return;
        this.updateInterval = setInterval(() => {
            this.simulateRuntime();
            this.updateDisplay();
        }, 500);
    }

    stopMonitoring() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    /**
     * Simulate VFD runtime values
     */
    simulateRuntime() {
        if (!this.selectedVFD) return;
        const params = this.vfdParameters.get(this.selectedVFD.id);
        if (!params || !params.runtime.running) return;
        
        const rt = params.runtime;
        const setFreq = params.P03_setFrequency;
        
        // Ramp frequency towards set point
        if (rt.frequency < setFreq) {
            rt.frequency += 0.5; // Simulate acceleration
            if (rt.frequency > setFreq) rt.frequency = setFreq;
        }
        
        // Calculate other runtime values
        rt.outputVoltage = (rt.frequency / params.P04_baseFrequency) * params.P12_motorVoltage;
        rt.outputCurrent = (rt.frequency / params.P04_baseFrequency) * params.P13_motorCurrent * 0.8;
        rt.motorSpeed = (rt.frequency / params.P14_motorFrequency) * params.P15_motorSpeed;
        rt.dcBusVoltage = Math.round(params.P12_motorVoltage * Math.SQRT2);
        rt.outputPower = (rt.outputVoltage * rt.outputCurrent * Math.sqrt(3) * 0.85) / 1000;
        rt.powerFactor = 0.85;
        rt.torque = (rt.frequency / params.P04_baseFrequency) * 100;
        rt.temperature = 25 + (rt.outputCurrent / params.outputCurrent) * 30;
        rt.atSetFrequency = Math.abs(rt.frequency - setFreq) < 0.5;
        
        // Update digital outputs based on status
        rt.digitalOutputs[0] = rt.running; // DO1 = Running
        rt.relayOutputs[0] = rt.atSetFrequency; // RLY1 = At Frequency
    }

    /**
     * Add styles to the page
     */
    addStyles() {
        if (document.getElementById('vfd-panel-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'vfd-panel-styles';
        style.textContent = `
            .vfd-control-panel {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 900px;
                max-height: 85vh;
                background: white;
                border: 2px solid #2563eb;
                border-radius: 8px;
                box-shadow: 0 8px 32px rgba(0,0,0,0.3);
                z-index: 10000;
                display: none;
                overflow: hidden;
                font-family: Arial, sans-serif;
            }
            
            .panel-header {
                background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%);
                color: white;
                padding: 15px 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .panel-header h3 {
                margin: 0;
                font-size: 20px;
            }
            
            .close-btn {
                background: rgba(255,255,255,0.2);
                border: none;
                color: white;
                width: 30px;
                height: 30px;
                border-radius: 4px;
                cursor: pointer;
                font-size: 18px;
            }
            
            .close-btn:hover {
                background: rgba(255,255,255,0.3);
            }
            
            .vfd-info-bar {
                background: #f3f4f6;
                padding: 10px 20px;
                display: flex;
                justify-content: space-between;
                border-bottom: 1px solid #e5e7eb;
            }
            
            .status-running {
                background: #10b981;
                color: white;
                padding: 4px 12px;
                border-radius: 4px;
                font-weight: bold;
            }
            
            .status-stopped {
                background: #6b7280;
                color: white;
                padding: 4px 12px;
                border-radius: 4px;
                font-weight: bold;
            }
            
            .vfd-tabs {
                display: flex;
                background: #f9fafb;
                border-bottom: 2px solid #e5e7eb;
                overflow-x: auto;
            }
            
            .vfd-tab-btn {
                padding: 12px 20px;
                border: none;
                background: transparent;
                cursor: pointer;
                border-bottom: 3px solid transparent;
                font-weight: 500;
                transition: all 0.2s;
                white-space: nowrap;
            }
            
            .vfd-tab-btn:hover {
                background: #f3f4f6;
            }
            
            .vfd-tab-btn.active {
                border-bottom-color: #2563eb;
                color: #2563eb;
                background: white;
            }
            
            .vfd-content {
                padding: 20px;
                max-height: 50vh;
                overflow-y: auto;
            }
            
            .vfd-tab-content {
                display: none;
            }
            
            .vfd-tab-content.active {
                display: block;
            }
            
            .vfd-monitor-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 15px;
            }
            
            .monitor-card {
                background: #f9fafb;
                padding: 15px;
                border-radius: 6px;
                border: 1px solid #e5e7eb;
            }
            
            .monitor-card.full-width {
                grid-column: 1 / -1;
            }
            
            .monitor-card h4 {
                margin: 0 0 10px 0;
                font-size: 13px;
                color: #6b7280;
                font-weight: 600;
            }
            
            .monitor-value {
                font-size: 28px;
                font-weight: bold;
                color: #1f2937;
            }
            
            .monitor-bar {
                height: 8px;
                background: #e5e7eb;
                border-radius: 4px;
                margin-top: 10px;
                overflow: hidden;
            }
            
            .monitor-bar-fill {
                height: 100%;
                background: linear-gradient(90deg, #10b981, #059669);
                transition: width 0.3s;
            }
            
            .control-section, .params-section, .io-section, .protection-section, .comm-section {
                max-width: 100%;
            }
            
            .control-group {
                margin-bottom: 20px;
                display: grid;
                grid-template-columns: 200px 1fr auto;
                gap: 10px;
                align-items: center;
            }
            
            .control-group label {
                font-weight: 600;
                color: #374151;
            }
            
            .control-group input[type="number"],
            .control-group select {
                padding: 8px;
                border: 1px solid #d1d5db;
                border-radius: 4px;
                font-size: 14px;
            }
            
            .control-group input[type="range"] {
                grid-column: 2 / 4;
            }
            
            .params-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 20px;
            }
            
            .params-table td {
                padding: 8px;
                border-bottom: 1px solid #e5e7eb;
            }
            
            .params-table td:first-child {
                font-weight: 600;
                width: 40%;
            }
            
            .params-table input,
            .params-table select {
                width: 100%;
                padding: 6px;
                border: 1px solid #d1d5db;
                border-radius: 4px;
            }
            
            .io-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 20px;
            }
            
            .io-table th {
                background: #f3f4f6;
                padding: 10px;
                text-align: left;
                font-weight: 600;
                border-bottom: 2px solid #d1d5db;
            }
            
            .io-table td {
                padding: 8px;
                border-bottom: 1px solid #e5e7eb;
            }
            
            .io-active {
                color: #10b981;
                font-weight: bold;
            }
            
            .io-inactive {
                color: #6b7280;
            }
            
            .vfd-control-buttons {
                display: flex;
                gap: 10px;
                padding: 15px 20px;
                background: #f9fafb;
                border-top: 1px solid #e5e7eb;
            }
            
            .vfd-btn {
                flex: 1;
                padding: 12px;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
                font-size: 14px;
            }
            
            .vfd-start-btn {
                background: #10b981;
                color: white;
            }
            
            .vfd-start-btn:hover {
                background: #059669;
            }
            
            .vfd-stop-btn {
                background: #ef4444;
                color: white;
            }
            
            .vfd-stop-btn:hover {
                background: #dc2626;
            }
            
            .vfd-jog-btn {
                background: #f59e0b;
                color: white;
            }
            
            .vfd-jog-btn:hover {
                background: #d97706;
            }
            
            .vfd-reset-btn {
                background: #6b7280;
                color: white;
            }
            
            .vfd-reset-btn:hover {
                background: #4b5563;
            }
            
            .vfd-rev-btn {
                background: #8b5cf6;
                color: white;
            }
            
            .vfd-rev-btn:hover {
                background: #7c3aed;
            }
        `;
        document.head.appendChild(style);
    }
}
