/**
 * Component Properties Panel
 * Professional hydraulic component property editor with comprehensive engineering calculations
 */

import { MotorCalculations } from '../features/MotorCalculations.js';

export class ComponentPropertiesPanel {
    constructor(state) {
        this.state = state;
        this.selectedComponent = null;
        this.panel = null;
        this.motorCalc = new MotorCalculations();
    }

    show(componentId) {
        this.selectedComponent = this.state.getComponent(componentId);
        if (!this.selectedComponent) return;

        if (!this.panel) this.createPanel();
        
        this.panel.style.display = 'block';
        this.renderContent();
        this.attachEventListeners();
    }

    hide() {
        if (this.panel) this.panel.style.display = 'none';
    }

    createPanel() {
        this.panel = document.createElement('div');
        this.panel.id = 'componentPropertiesPanel';
        this.panel.className = 'component-properties-panel';
        this.panel.style.cssText = `
            position: fixed;
            right: 20px;
            top: 180px;
            width: 400px;
            max-height: 60vh;
            background: var(--bg-primary);
            border: 2px solid var(--primary-color);
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            z-index: 999;
            display: none;
            overflow-y: auto;
        `;
        document.body.appendChild(this.panel);
        this.makeDraggable();
    }

    makeDraggable() {
        const header = this.panel.querySelector('.panel-header, h3, div');
        if (!header) return;
        
        let isDragging = false;
        let currentX, currentY, initialX, initialY;

        const onMouseDown = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || 
                e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
            
            isDragging = true;
            initialX = e.clientX - this.panel.offsetLeft;
            initialY = e.clientY - this.panel.offsetTop;
            this.panel.style.cursor = 'move';
        };

        const onMouseMove = (e) => {
            if (!isDragging) return;
            e.preventDefault();
            
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
            
            currentX = Math.max(0, Math.min(currentX, window.innerWidth - this.panel.offsetWidth));
            currentY = Math.max(0, Math.min(currentY, window.innerHeight - this.panel.offsetHeight));
            
            this.panel.style.left = currentX + 'px';
            this.panel.style.top = currentY + 'px';
            this.panel.style.right = 'auto';
        };

        const onMouseUp = () => {
            isDragging = false;
            this.panel.style.cursor = 'default';
        };

        this.panel.addEventListener('mousedown', onMouseDown);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    renderContent() {
        const comp = this.selectedComponent;
        if (!comp) return;

        this.panel.innerHTML = `
            <div class="panel-header" style="background: var(--primary-color); color: white; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; font-size: 1.1em;">
                    <i class="fas fa-cog"></i> ${this.getComponentDisplayName(comp)}
                </h3>
                <button class="close-btn" onclick="window.componentPropsPanel.hide()" style="background: rgba(255,255,255,0.2); border: none; color: white; width: 30px; height: 30px; border-radius: 4px; cursor: pointer; font-size: 1.2em;">✕</button>
            </div>
            
            <div class="panel-body" style="padding: 15px;">
                ${this.renderComponentProperties(comp)}
            </div>
            
            <div class="panel-footer" style="padding: 12px 15px; background: var(--bg-secondary); border-top: 1px solid var(--border-color); display: flex; gap: 10px;">
                <button id="btnApplyProps" class="primary-btn" style="flex: 1; padding: 8px; border: none; background: var(--primary-color); color: white; border-radius: 4px; cursor: pointer; font-weight: 600;">Apply</button>
                <button id="btnCancelProps" style="flex: 1; padding: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary); color: var(--text-primary); border-radius: 4px; cursor: pointer;">Cancel</button>
            </div>
        `;
    }

    getComponentDisplayName(comp) {
        const typeNames = {
            'resistor': 'Resistor',
            'resistor_standard': 'Resistor',
            'capacitor': 'Capacitor',
            'capacitor_standard': 'Capacitor',
            'inductor': 'Inductor',
            'inductor_standard': 'Inductor',
            'voltage_dc': 'DC Voltage Source',
            'battery': 'Battery',
            'voltage_ac': 'AC Voltage Source',
            'current_source': 'Current Source',
            'ground': 'Ground',
            'gnd': 'Ground',
            'diode': 'Diode',
            'led': 'LED',
            'zener': 'Zener Diode'
        };
        return typeNames[comp.type] || comp.type;
    }

    renderComponentProperties(comp) {
        // Initialize properties if not exist
        if (!comp.properties) {
            comp.properties = {};
        }

        let html = '';
        
        // Add tabs for professional components with many properties
        if (this.hasExtendedProperties(comp.type)) {
            html += this.renderTabsBar();
        }
        
        html += '<div class="form-group" style="margin-bottom: 20px;">';
        html += '<h4 style="color: var(--primary-color); margin-bottom: 12px; font-size: 0.95em;">Basic Properties</h4>';

        // Component ID
        html += this.renderField('ID', comp.id, 'text', 'id', true);

        // Name
        html += this.renderField('Label', this.getValue(comp, 'label', comp.label || ''), 'text', 'label');

        // Type-specific editable properties
        html += this.renderEditableProperties(comp);
        
        html += '</div>';

        // Professional Calculated Properties (Read-only)
        if (this.hasExtendedProperties(comp.type)) {
            html += this.renderProfessionalProperties(comp);
        }

        // Additional Info
        html += '<div class="form-group">';
        html += '<h4 style="color: var(--primary-color); margin-bottom: 12px; font-size: 0.95em;">Additional Info</h4>';
        html += this.renderField('Manufacturer', this.getValue(comp, 'manufacturer', ''), 'text', 'manufacturer');
        html += this.renderField('Part Number', this.getValue(comp, 'partNumber', ''), 'text', 'partNumber');
        html += this.renderField('Notes', this.getValue(comp, 'notes', ''), 'textarea', 'notes');
        html += '</div>';

        return html;
    }
    
    hasExtendedProperties(type) {
        return ['MOTOR_3PHASE', 'MOTOR_1PHASE', 'MOTOR_DC', 'VFD', 'TRANSFORMER', 
                'MCB', 'MCCB', 'CONTACTOR', 'THREE_PHASE_SOURCE'].includes(type);
    }
    
    renderTabsBar() {
        return `
            <div class="properties-tabs" style="display: flex; gap: 5px; margin-bottom: 15px; border-bottom: 2px solid var(--border-color);">
                <button class="prop-tab active" data-tab="basic" style="padding: 8px 12px; border: none; background: var(--primary-color); color: white; cursor: pointer; border-radius: 4px 4px 0 0;">Basic</button>
                <button class="prop-tab" data-tab="calculated" style="padding: 8px 12px; border: none; background: var(--bg-secondary); color: var(--text-primary); cursor: pointer; border-radius: 4px 4px 0 0;">Calculated</button>
                <button class="prop-tab" data-tab="thermal" style="padding: 8px 12px; border: none; background: var(--bg-secondary); color: var(--text-primary); cursor: pointer; border-radius: 4px 4px 0 0;">Thermal</button>
            </div>
        `;
    }
    
    renderEditableProperties(comp) {
        let html = '';
        
        switch (comp.type) {
            case 'MOTOR_3PHASE':
            case 'MOTOR_1PHASE':
            case 'MOTOR_DC':
                html += this.renderField('Power', this.getValue(comp, 'power', '5kW'), 'text', 'power');
                html += this.renderField('Voltage', this.getValue(comp, 'voltage', '400'), 'text', 'voltage');
                html += this.renderField('Frequency (Hz)', this.getValue(comp, 'frequency', '50'), 'text', 'frequency');
                html += this.renderField('Poles', this.getValue(comp, 'poles', '4'), 'text', 'poles');
                html += this.renderField('Efficiency (%)', this.getValue(comp, 'efficiency', '89.5'), 'text', 'efficiency');
                html += this.renderField('Power Factor', this.getValue(comp, 'powerFactor', '0.85'), 'text', 'powerFactor');
                html += this.renderField('Connection', this.getValue(comp, 'connection', 'Delta/Star'), 'text', 'connection');
                break;

            case 'VFD':
                html += this.renderField('Rated Power', this.getValue(comp, 'power', '5.5kW'), 'text', 'power');
                html += this.renderField('Input Voltage', this.getValue(comp, 'inputVoltage', '400'), 'text', 'inputVoltage');
                html += this.renderField('Output Voltage', this.getValue(comp, 'outputVoltage', '0-400'), 'text', 'outputVoltage');
                html += this.renderField('Output Frequency', this.getValue(comp, 'outputFrequency', '0-50'), 'text', 'outputFrequency');
                html += this.renderField('Control Method', this.getValue(comp, 'controlMethod', 'V/F'), 'text', 'controlMethod');
                break;

            case 'resistor':
            case 'resistor_standard':
            case 'RESISTOR':
                html += this.renderField('Resistance', this.getValue(comp, 'resistance', this.getValue(comp, 'value', '1k')), 'text', 'resistance');
                html += this.renderField('Power Rating', this.getValue(comp, 'powerRating', '0.25W'), 'text', 'powerRating');
                html += this.renderField('Tolerance', this.getValue(comp, 'tolerance', '5%'), 'text', 'tolerance');
                html += this.renderField('Temperature Coeff.', this.getValue(comp, 'tempCoeff', '100 ppm/°C'), 'text', 'tempCoeff');
                break;

            case 'capacitor':
            case 'capacitor_standard':
            case 'CAPACITOR':
                html += this.renderField('Capacitance', this.getValue(comp, 'capacitance', this.getValue(comp, 'value', '100u')), 'text', 'capacitance');
                html += this.renderField('Voltage Rating', this.getValue(comp, 'voltageRating', '50V'), 'text', 'voltageRating');
                html += this.renderField('Tolerance', this.getValue(comp, 'tolerance', '10%'), 'text', 'tolerance');
                html += this.renderField('Type', this.getValue(comp, 'capacitorType', 'Electrolytic'), 'text', 'capacitorType');
                break;

            case 'inductor':
            case 'inductor_standard':
            case 'INDUCTOR':
                html += this.renderField('Inductance', this.getValue(comp, 'inductance', this.getValue(comp, 'value', '100u')), 'text', 'inductance');
                html += this.renderField('Current Rating', this.getValue(comp, 'currentRating', '1A'), 'text', 'currentRating');
                html += this.renderField('DC Resistance', this.getValue(comp, 'dcResistance', '0.1'), 'text', 'dcResistance');
                html += this.renderField('Core Material', this.getValue(comp, 'coreMaterial', 'Ferrite'), 'text', 'coreMaterial');
                break;

            case 'voltage_dc':
            case 'battery':
            case 'DC_SOURCE':
                html += this.renderField('Voltage', this.getValue(comp, 'voltage', this.getValue(comp, 'value', '12V')), 'text', 'voltage');
                html += this.renderField('Internal Resistance', this.getValue(comp, 'internalResistance', '0.01'), 'text', 'internalResistance');
                break;

            case 'voltage_ac':
            case 'AC_SOURCE':
                html += this.renderField('RMS Voltage', this.getValue(comp, 'voltage', this.getValue(comp, 'value', '230V')), 'text', 'voltage');
                html += this.renderField('Frequency', this.getValue(comp, 'frequency', '50Hz'), 'text', 'frequency');
                html += this.renderField('Phase', this.getValue(comp, 'phase', '0°'), 'text', 'phase');
                break;

            case 'THREE_PHASE_SOURCE':
                html += this.renderField('Line Voltage', this.getValue(comp, 'voltage', '400'), 'text', 'voltage');
                html += this.renderField('Frequency', this.getValue(comp, 'frequency', '50'), 'text', 'frequency');
                html += this.renderField('Power (kVA)', this.getValue(comp, 'power', '100'), 'text', 'power');
                html += this.renderField('Power Factor', this.getValue(comp, 'powerFactor', '0.85'), 'text', 'powerFactor');
                break;

            case 'current_source':
                html += this.renderField('Current', this.getValue(comp, 'current', '1A'), 'text', 'current');
                break;

            case 'diode':
            case 'led':
            case 'DIODE':
                html += this.renderField('Forward Voltage', this.getValue(comp, 'forwardVoltage', '0.7V'), 'text', 'forwardVoltage');
                html += this.renderField('Max Current', this.getValue(comp, 'maxCurrent', '1A'), 'text', 'maxCurrent');
                break;
                
            case 'MCB':
            case 'MCCB':
                html += this.renderField('Rating (A)', this.getValue(comp, 'rating', '32'), 'text', 'rating');
                html += this.renderField('Poles', this.getValue(comp, 'poles', '3'), 'text', 'poles');
                html += this.renderField('Breaking Capacity', this.getValue(comp, 'breakingCapacity', '10kA'), 'text', 'breakingCapacity');
                html += this.renderField('Trip Curve', this.getValue(comp, 'tripCurve', 'C'), 'text', 'tripCurve');
                break;
                
            case 'CONTACTOR':
                html += this.renderField('Rating (A)', this.getValue(comp, 'rating', '32'), 'text', 'rating');
                html += this.renderField('Coil Voltage', this.getValue(comp, 'coilVoltage', '230'), 'text', 'coilVoltage');
                html += this.renderField('Poles', this.getValue(comp, 'poles', '3'), 'text', 'poles');
                html += this.renderField('Category', this.getValue(comp, 'category', 'AC-3'), 'text', 'category');
                break;
                
            case 'TRANSFORMER':
                html += this.renderField('Power (kVA)', this.getValue(comp, 'power', '5'), 'text', 'power');
                html += this.renderField('Primary Voltage', this.getValue(comp, 'primaryVoltage', '400'), 'text', 'primaryVoltage');
                html += this.renderField('Secondary Voltage', this.getValue(comp, 'secondaryVoltage', '230'), 'text', 'secondaryVoltage');
                html += this.renderField('Frequency', this.getValue(comp, 'frequency', '50'), 'text', 'frequency');
                break;
                
            default:
                // Generic value field
                html += this.renderField('Value', this.getValue(comp, 'value', ''), 'text', 'value');
                break;
        }
        
        return html;
    }
    
    renderProfessionalProperties(comp) {
        let html = '<div class="form-group" style="margin-bottom: 20px; background: var(--bg-secondary); padding: 15px; border-radius: 8px;">';
        html += '<h4 style="color: var(--primary-color); margin-bottom: 12px; font-size: 0.95em;"><i class="fas fa-calculator"></i> Professional Calculations</h4>';
        
        switch (comp.type) {
            case 'MOTOR_3PHASE':
            case 'MOTOR_1PHASE':
                html += this.renderMotorProperties(comp);
                break;
            case 'VFD':
                html += this.renderVFDProperties(comp);
                break;
            case 'THREE_PHASE_SOURCE':
                html += this.render3PhaseSourceProperties(comp);
                break;
            case 'MCB':
            case 'MCCB':
                html += this.renderBreakerProperties(comp);
                break;
            case 'CONTACTOR':
                html += this.renderContactorProperties(comp);
                break;
            case 'TRANSFORMER':
                html += this.renderTransformerProperties(comp);
                break;
        }
        
        html += '</div>';
        return html;
    }
    
    renderMotorProperties(comp) {
        try {
            const motorProps = this.motorCalc.calculateMotorParameters({
                power: this.getValue(comp, 'power', '5kW'),
                voltage: parseFloat(this.getValue(comp, 'voltage', '400')),
                frequency: parseFloat(this.getValue(comp, 'frequency', '50')),
                poles: this.getValue(comp, 'poles', '4P'),
                efficiency: this.getValue(comp, 'efficiency', '89.5%'),
                powerFactor: parseFloat(this.getValue(comp, 'powerFactor', '0.85')),
                connection: this.getValue(comp, 'connection', 'Delta/Star'),
                insulationClass: this.getValue(comp, 'insulationClass', 'F')
            });
            
            let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85em;">';
            
            // Speed Parameters
            html += this.renderReadOnlyField('Sync Speed', motorProps.synchronousSpeed + ' rpm');
            html += this.renderReadOnlyField('Rated Speed', motorProps.ratedSpeed + ' rpm');
            html += this.renderReadOnlyField('Slip', motorProps.slip);
            html += this.renderReadOnlyField('Slip RPM', motorProps.slipRPM + ' rpm');
            
            // Torque Parameters
            html += this.renderReadOnlyField('Rated Torque', motorProps.ratedTorque + ' Nm');
            html += this.renderReadOnlyField('Starting Torque', motorProps.startingTorque + ' Nm');
            html += this.renderReadOnlyField('Breakdown Torque', motorProps.breakdownTorque + ' Nm');
            
            // Current Parameters
            html += this.renderReadOnlyField('Rated Current', motorProps.ratedCurrent + ' A');
            html += this.renderReadOnlyField('Starting Current', motorProps.startingCurrent + ' A');
            html += this.renderReadOnlyField('No-Load Current', motorProps.noLoadCurrent + ' A');
            
            // Power Parameters
            html += this.renderReadOnlyField('Input Power', motorProps.inputPower + ' kW');
            html += this.renderReadOnlyField('Apparent Power', motorProps.apparentPower + ' kVA');
            html += this.renderReadOnlyField('Reactive Power', motorProps.reactivePower + ' kVAR');
            
            // Efficiency
            html += this.renderReadOnlyField('Efficiency', motorProps.efficiency);
            html += this.renderReadOnlyField('Power Factor', motorProps.powerFactor);
            html += this.renderReadOnlyField('tan φ', motorProps.tanφ);
            
            // Losses
            html += this.renderReadOnlyField('Total Losses', motorProps.totalLosses + ' kW');
            html += this.renderReadOnlyField('Copper Losses', motorProps.copperLosses + ' kW');
            html += this.renderReadOnlyField('Iron Losses', motorProps.ironLosses + ' kW');
            
            // Thermal
            html += this.renderReadOnlyField('Heat Generation', motorProps.heatGeneration);
            html += this.renderReadOnlyField('Temp Rise', motorProps.temperatureRise);
            html += this.renderReadOnlyField('Thermal Constant', motorProps.thermalTimeConstant);
            
            // Starting
            html += this.renderReadOnlyField('Starting Method', motorProps.startingMethod);
            html += this.renderReadOnlyField('Starting Time', motorProps.startingTime);
            
            html += '</div>';
            
            return html;
        } catch (error) {
            console.error('Error calculating motor properties:', error);
            return '<p style="color: var(--error-color); font-size: 0.85em;">Error calculating motor properties</p>';
        }
    }
    
    renderVFDProperties(comp) {
        let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85em;">';
        
        const power = this.getValue(comp, 'power', '5.5kW');
        const inputVoltage = parseFloat(this.getValue(comp, 'inputVoltage', '400'));
        const outputVoltage = this.getValue(comp, 'outputVoltage', '0-400');
        const outputFrequency = this.getValue(comp, 'outputFrequency', '0-50');
        
        const ratedCurrent = (parseFloat(power) * 1000) / (Math.sqrt(3) * inputVoltage);
        const outputCurrent = ratedCurrent * 1.1;
        
        html += this.renderReadOnlyField('Rated Power', power);
        html += this.renderReadOnlyField('Input Current', ratedCurrent.toFixed(2) + ' A');
        html += this.renderReadOnlyField('Output Current', outputCurrent.toFixed(2) + ' A');
        html += this.renderReadOnlyField('Control Method', this.getValue(comp, 'controlMethod', 'V/F'));
        html += this.renderReadOnlyField('PWM Frequency', '2-16 kHz');
        html += this.renderReadOnlyField('Overload', '150% for 60s');
        html += this.renderReadOnlyField('Protection', 'OV, UV, OC, OL, SC');
        html += this.renderReadOnlyField('Efficiency', '> 97%');
        
        html += '</div>';
        return html;
    }
    
    render3PhaseSourceProperties(comp) {
        let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85em;">';
        
        const lineVoltage = parseFloat(this.getValue(comp, 'voltage', '400'));
        const power = parseFloat(this.getValue(comp, 'power', '100'));
        const powerFactor = parseFloat(this.getValue(comp, 'powerFactor', '0.85'));
        const frequency = parseFloat(this.getValue(comp, 'frequency', '50'));
        
        const phaseVoltage = lineVoltage / Math.sqrt(3);
        const lineCurrent = (power * 1000) / (Math.sqrt(3) * lineVoltage * powerFactor);
        const activePower = power * powerFactor;
        const reactivePower = Math.sqrt(power * power - activePower * activePower);
        
        html += this.renderReadOnlyField('Line Voltage', lineVoltage.toFixed(1) + ' V');
        html += this.renderReadOnlyField('Phase Voltage', phaseVoltage.toFixed(1) + ' V');
        html += this.renderReadOnlyField('Line Current', lineCurrent.toFixed(2) + ' A');
        html += this.renderReadOnlyField('Active Power', activePower.toFixed(2) + ' kW');
        html += this.renderReadOnlyField('Reactive Power', reactivePower.toFixed(2) + ' kVAR');
        html += this.renderReadOnlyField('Apparent Power', power.toFixed(2) + ' kVA');
        html += this.renderReadOnlyField('Power Factor', powerFactor.toFixed(3));
        html += this.renderReadOnlyField('Frequency', frequency + ' Hz');
        
        html += '</div>';
        return html;
    }
    
    renderBreakerProperties(comp) {
        let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85em;">';
        
        const rating = parseFloat(this.getValue(comp, 'rating', '32'));
        const tripCurve = this.getValue(comp, 'tripCurve', 'C');
        const breakingCapacity = this.getValue(comp, 'breakingCapacity', '10kA');
        
        let tripMin, tripMax;
        switch(tripCurve) {
            case 'B': tripMin = 3; tripMax = 5; break;
            case 'C': tripMin = 5; tripMax = 10; break;
            case 'D': tripMin = 10; tripMax = 20; break;
            default: tripMin = 5; tripMax = 10;
        }
        
        html += this.renderReadOnlyField('Nominal Current', rating + ' A');
        html += this.renderReadOnlyField('Trip Curve', tripCurve + ' curve');
        html += this.renderReadOnlyField('Inst. Trip Range', tripMin + '-' + tripMax + ' × In');
        html += this.renderReadOnlyField('Inst. Trip Min', (rating * tripMin).toFixed(0) + ' A');
        html += this.renderReadOnlyField('Inst. Trip Max', (rating * tripMax).toFixed(0) + ' A');
        html += this.renderReadOnlyField('Breaking Capacity', breakingCapacity);
        html += this.renderReadOnlyField('Thermal Trip', '< 60 min @ 1.45×In');
        html += this.renderReadOnlyField('Application', this.getBreakerApplication(tripCurve));
        
        html += '</div>';
        return html;
    }
    
    renderContactorProperties(comp) {
        let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85em;">';
        
        const rating = parseFloat(this.getValue(comp, 'rating', '32'));
        const voltage = parseFloat(this.getValue(comp, 'voltage', '400'));
        const category = this.getValue(comp, 'category', 'AC-3');
        
        let motorPower;
        if (voltage === 400) motorPower = rating * 0.47; // Approximate for AC-3
        else if (voltage === 230) motorPower = rating * 0.27;
        else motorPower = rating * 0.4;
        
        html += this.renderReadOnlyField('Rated Current', rating + ' A');
        html += this.renderReadOnlyField('Category', category);
        html += this.renderReadOnlyField('Motor Power', motorPower.toFixed(1) + ' kW');
        html += this.renderReadOnlyField('Making Capacity', (rating * 10).toFixed(0) + ' A');
        html += this.renderReadOnlyField('Coil Power', '8 VA / 6 W');
        html += this.renderReadOnlyField('Mech. Life', '800,000 ops');
        html += this.renderReadOnlyField('Elec. Life', '640,000 ops @ Ie');
        html += this.renderReadOnlyField('Fuse', Math.ceil(rating * 2) + 'A gM');
        
        html += '</div>';
        return html;
    }
    
    renderTransformerProperties(comp) {
        let html = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85em;">';
        
        const power = parseFloat(this.getValue(comp, 'power', '5'));
        const primaryVoltage = parseFloat(this.getValue(comp, 'primaryVoltage', '400'));
        const secondaryVoltage = parseFloat(this.getValue(comp, 'secondaryVoltage', '230'));
        
        const turnsRatio = primaryVoltage / secondaryVoltage;
        const primaryCurrent = (power * 1000) / primaryVoltage;
        const secondaryCurrent = (power * 1000) / secondaryVoltage;
        const efficiency = 96;
        
        html += this.renderReadOnlyField('Power Rating', power + ' kVA');
        html += this.renderReadOnlyField('Turns Ratio', turnsRatio.toFixed(3) + ':1');
        html += this.renderReadOnlyField('Primary Current', primaryCurrent.toFixed(2) + ' A');
        html += this.renderReadOnlyField('Secondary Current', secondaryCurrent.toFixed(2) + ' A');
        html += this.renderReadOnlyField('Efficiency', efficiency + '%');
        html += this.renderReadOnlyField('Voltage Reg.', '2% @ FL');
        html += this.renderReadOnlyField('Inrush Current', (primaryCurrent * 15).toFixed(0) + ' A');
        html += this.renderReadOnlyField('Insulation', 'Class F');
        
        html += '</div>';
        return html;
    }
    
    getBreakerApplication(curve) {
        switch(curve) {
            case 'B': return 'Resistive, lighting';
            case 'C': return 'General, inductive';
            case 'D': return 'Motors, transformers';
            default: return 'General purpose';
        }
    }
    
    renderReadOnlyField(label, value) {
        return `
            <div style="display: flex; justify-content: space-between; padding: 4px 8px; background: var(--bg-primary); border-radius: 4px;">
                <span style="color: var(--text-secondary); font-weight: 500;">${label}:</span>
                <span style="color: var(--text-primary); font-weight: 600;">${value}</span>
            </div>
        `;
    }

    getValue(comp, key, defaultValue) {
        if (comp.properties && comp.properties[key] !== undefined) {
            if (typeof comp.properties[key] === 'object' && comp.properties[key].value !== undefined) {
                return comp.properties[key].value;
            }
            return comp.properties[key];
        }
        return defaultValue;
    }

    renderField(label, value, type, id, readonly = false) {
        if (type === 'textarea') {
            return `
                <div class="form-field" style="margin-bottom: 12px;">
                    <label style="display: block; margin-bottom: 4px; color: var(--text-secondary); font-size: 0.85em;">${label}</label>
                    <textarea id="prop_${id}" class="form-control" style="width: 100%; padding: 8px; border: 1px solid var(--border-color); border-radius: 4px; background: var(--bg-primary); color: var(--text-primary); font-family: inherit; resize: vertical;" rows="3" ${readonly ? 'readonly' : ''}>${value}</textarea>
                </div>
            `;
        }
        return `
            <div class="form-field" style="margin-bottom: 12px;">
                <label style="display: block; margin-bottom: 4px; color: var(--text-secondary); font-size: 0.85em;">${label}</label>
                <input type="${type}" id="prop_${id}" class="form-control" value="${value}" ${readonly ? 'readonly' : ''} style="width: 100%; padding: 8px; border: 1px solid var(--border-color); border-radius: 4px; background: var(--bg-primary); color: var(--text-primary);"/>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('btnApplyProps')?.addEventListener('click', () => {
            this.applyChanges();
        });

        document.getElementById('btnCancelProps')?.addEventListener('click', () => {
            this.hide();
        });
    }

    applyChanges() {
        if (!this.selectedComponent) return;

        const comp = this.selectedComponent;
        
        // Update label
        const labelInput = document.getElementById('prop_label');
        if (labelInput) {
            comp.label = labelInput.value;
            comp.name = labelInput.value;
        }

        // Update type-specific properties
        switch (comp.type) {
            case 'MOTOR_3PHASE':
            case 'MOTOR_1PHASE':
            case 'MOTOR_DC':
                this.updateProperty(comp, 'power', 'power');
                this.updateProperty(comp, 'voltage', 'voltage');
                this.updateProperty(comp, 'frequency', 'frequency');
                this.updateProperty(comp, 'poles', 'poles');
                this.updateProperty(comp, 'efficiency', 'efficiency');
                this.updateProperty(comp, 'powerFactor', 'powerFactor');
                this.updateProperty(comp, 'connection', 'connection');
                // Also update value for display
                const powerInput = document.getElementById('prop_power');
                if (powerInput) comp.value = powerInput.value;
                break;

            case 'VFD':
                this.updateProperty(comp, 'power', 'power');
                this.updateProperty(comp, 'inputVoltage', 'inputVoltage');
                this.updateProperty(comp, 'outputVoltage', 'outputVoltage');
                this.updateProperty(comp, 'outputFrequency', 'outputFrequency');
                this.updateProperty(comp, 'controlMethod', 'controlMethod');
                break;

            case 'resistor':
            case 'resistor_standard':
            case 'RESISTOR':
                this.updateProperty(comp, 'resistance', 'resistance');
                this.updateProperty(comp, 'powerRating', 'powerRating');
                this.updateProperty(comp, 'tolerance', 'tolerance');
                this.updateProperty(comp, 'tempCoeff', 'tempCoeff');
                const resInput = document.getElementById('prop_resistance');
                if (resInput) comp.value = resInput.value;
                break;

            case 'capacitor':
            case 'capacitor_standard':
            case 'CAPACITOR':
                this.updateProperty(comp, 'capacitance', 'capacitance');
                this.updateProperty(comp, 'voltageRating', 'voltageRating');
                this.updateProperty(comp, 'tolerance', 'tolerance');
                this.updateProperty(comp, 'capacitorType', 'capacitorType');
                const capInput = document.getElementById('prop_capacitance');
                if (capInput) comp.value = capInput.value;
                break;

            case 'inductor':
            case 'inductor_standard':
            case 'INDUCTOR':
                this.updateProperty(comp, 'inductance', 'inductance');
                this.updateProperty(comp, 'currentRating', 'currentRating');
                this.updateProperty(comp, 'dcResistance', 'dcResistance');
                this.updateProperty(comp, 'coreMaterial', 'coreMaterial');
                const indInput = document.getElementById('prop_inductance');
                if (indInput) comp.value = indInput.value;
                break;

            case 'voltage_dc':
            case 'battery':
            case 'DC_SOURCE':
                this.updateProperty(comp, 'voltage', 'voltage');
                this.updateProperty(comp, 'internalResistance', 'internalResistance');
                const dcInput = document.getElementById('prop_voltage');
                if (dcInput) comp.value = dcInput.value;
                break;

            case 'voltage_ac':
            case 'AC_SOURCE':
                this.updateProperty(comp, 'voltage', 'voltage');
                this.updateProperty(comp, 'frequency', 'frequency');
                this.updateProperty(comp, 'phase', 'phase');
                const acInput = document.getElementById('prop_voltage');
                if (acInput) comp.value = acInput.value;
                break;

            case 'THREE_PHASE_SOURCE':
                this.updateProperty(comp, 'voltage', 'voltage');
                this.updateProperty(comp, 'frequency', 'frequency');
                this.updateProperty(comp, 'power', 'power');
                this.updateProperty(comp, 'powerFactor', 'powerFactor');
                break;

            case 'current_source':
                this.updateProperty(comp, 'current', 'current');
                break;

            case 'diode':
            case 'led':
            case 'DIODE':
                this.updateProperty(comp, 'forwardVoltage', 'forwardVoltage');
                this.updateProperty(comp, 'maxCurrent', 'maxCurrent');
                break;
                
            case 'MCB':
            case 'MCCB':
                this.updateProperty(comp, 'rating', 'rating');
                this.updateProperty(comp, 'poles', 'poles');
                this.updateProperty(comp, 'breakingCapacity', 'breakingCapacity');
                this.updateProperty(comp, 'tripCurve', 'tripCurve');
                break;
                
            case 'CONTACTOR':
                this.updateProperty(comp, 'rating', 'rating');
                this.updateProperty(comp, 'coilVoltage', 'coilVoltage');
                this.updateProperty(comp, 'poles', 'poles');
                this.updateProperty(comp, 'category', 'category');
                break;
                
            case 'TRANSFORMER':
                this.updateProperty(comp, 'power', 'power');
                this.updateProperty(comp, 'primaryVoltage', 'primaryVoltage');
                this.updateProperty(comp, 'secondaryVoltage', 'secondaryVoltage');
                this.updateProperty(comp, 'frequency', 'frequency');
                break;
                
            default:
                // Generic value field
                this.updateProperty(comp, 'value', 'value');
                break;
        }

        // Update additional info
        this.updateProperty(comp, 'manufacturer', 'manufacturer');
        this.updateProperty(comp, 'partNumber', 'partNumber');
        this.updateProperty(comp, 'notes', 'notes');

        console.log('✅ Component properties updated:', comp);
        
        // Trigger re-render
        if (window.app) {
            window.app.render();
        }

        this.hide();
    }

    updateProperty(comp, propName, inputId) {
        const input = document.getElementById('prop_' + inputId);
        if (!input) return;

        if (!comp.properties) comp.properties = {};

        const value = input.value;
        // Store as object with value for consistency
        comp.properties[propName] = { value: value };
    }
}
