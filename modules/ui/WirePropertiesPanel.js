/**
 * Line Properties Panel - Professional Hydraulic Line Configuration
 * Hydraulic line property management for ISO 1219-1 compliant circuits
 */

export class WirePropertiesPanel {
    constructor(state) {
        this.state = state;
        this.selectedWire = null;
        this.panel = null;
        window.wirePropsPanel = this;
    }

    show(wireId) {
        this.selectedWire = this.state.wires.find(w => w.id === wireId);
        if (!this.selectedWire) return;

        this.ensureWireStructure();

        if (!this.panel) this.createPanel();
        
        this.panel.style.display = 'block';
        this.renderContent();
        this.attachEventListeners();
        this.updateCalculations();
    }

    hide() {
        if (this.panel) this.panel.style.display = 'none';
    }

    createPanel() {
        this.panel = document.createElement('div');
        this.panel.id = 'wirePropertiesPanel';
        this.panel.className = 'wire-properties-panel';
        document.body.appendChild(this.panel);
        this.makeDraggable();
        this.addStyles();
    }

    makeDraggable() {
        let isDragging = false;
        let currentX, currentY, initialX, initialY;

        const onMouseDown = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || 
                e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA' ||
                e.target.classList.contains('tab-btn')) return;
            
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
        };

        const onMouseUp = () => {
            isDragging = false;
            this.panel.style.cursor = 'default';
        };

        this.panel.addEventListener('mousedown', onMouseDown);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    ensureWireStructure() {
        const w = this.selectedWire;
        
        if (!w.line) w.line = {};
        if (!w.fluid) w.fluid = {};
        if (!w.pressureDrop) w.pressureDrop = {};
        if (!w.display) w.display = {};
        if (!w.labeling) w.labeling = {};

        // Line properties
        w.line.diameter = w.line.diameter || w.diameter || '1/4"';
        w.line.material = w.line.material || w.material || 'steel';
        w.line.wallThickness = w.line.wallThickness || w.wallThickness || 'standard';
        w.line.workingPressure = w.line.workingPressure || w.workingPressure || 210; // bar

        // Fluid properties
        w.fluid.type = w.fluid.type || w.fluid || 'ISO VG 46';
        w.fluid.viscosity = w.fluid.viscosity || 46; // cSt
        w.fluid.temperature = w.fluid.temperature || 50; // °C

        // Pressure drop calculation basis
        w.pressureDrop.flowRate = w.pressureDrop.flowRate || 15; // L/min
        w.pressureDrop.calculatedDrop = w.pressureDrop.calculatedDrop || 0; // bar

        // Display properties
        w.display.color = w.display.color || '#0066FF';
        w.display.thickness = w.display.thickness || 2;
        w.display.style = w.display.style || 'solid';

        // Line identification
        w.name = w.name || `Line_${w.id}`;
        w.labeling.function = w.labeling.function || 'supply'; // supply, return, drain, work
        w.labeling.circuit = w.labeling.circuit || '';
        w.labeling.annotation = w.labeling.annotation || '';
    }

    renderContent() {
        const w = this.selectedWire;
        
        this.panel.innerHTML = `
            <div class="panel-header">
                <h3><i class="fas fa-pipe"></i> Line: ${w.name}</h3>
                <button class="close-btn" onclick="window.wirePropsPanel.hide()">✕</button>
            </div>

            <div class="panel-tabs">
                <button class="tab-btn active" data-tab="line">Line</button>
                <button class="tab-btn" data-tab="fluid">Fluid</button>
                <button class="tab-btn" data-tab="performance">Performance</button>
                <button class="tab-btn" data-tab="identification">ID</button>
            </div>

            <div class="panel-body">
                <!-- Line Tab -->
                <div class="tab-content active" data-tab="line">
                    <div class="form-group">
                        <label>Diameter</label>
                        <select id="lineDiameter" class="form-control">
                            <option value="1/8&quot;" ${w.line.diameter === '1/8"' ? 'selected' : ''}>1/8"</option>
                            <option value="1/4&quot;" ${w.line.diameter === '1/4"' ? 'selected' : ''}>1/4"</option>
                            <option value="3/8&quot;" ${w.line.diameter === '3/8"' ? 'selected' : ''}>3/8"</option>
                            <option value="1/2&quot;" ${w.line.diameter === '1/2"' ? 'selected' : ''}>1/2"</option>
                            <option value="5/8&quot;" ${w.line.diameter === '5/8"' ? 'selected' : ''}>5/8"</option>
                            <option value="3/4&quot;" ${w.line.diameter === '3/4"' ? 'selected' : ''}>3/4"</option>
                            <option value="1&quot;" ${w.line.diameter === '1"' ? 'selected' : ''}>1"</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Material</label>
                        <select id="lineMaterial" class="form-control">
                            <option value="steel" ${w.line.material === 'steel' ? 'selected' : ''}>Carbon Steel</option>
                            <option value="stainless" ${w.line.material === 'stainless' ? 'selected' : ''}>Stainless Steel</option>
                            <option value="hose" ${w.line.material === 'hose' ? 'selected' : ''}>Hose</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Working Pressure (bar)</label>
                        <input type="number" id="lineWorkingPressure" class="form-control" 
                               value="${w.line.workingPressure}" min="50" max="700">
                    </div>

                    <div class="specs-display">
                        <div class="spec-item"><label>Burst Pressure:</label><span id="burstPressure">-</span></div>
                        <div class="spec-item"><label>Safety Factor:</label><span id="safetyFactor">-</span></div>
                    </div>
                </div>

                <!-- Fluid Tab -->
                <div class="tab-content" data-tab="fluid">
                    <div class="form-group">
                        <label>Fluid Type</label>
                        <select id="fluidType" class="form-control">
                            <option value="ISO VG 10" ${w.fluid.type === 'ISO VG 10' ? 'selected' : ''}>ISO VG 10 (Light)</option>
                            <option value="ISO VG 32" ${w.fluid.type === 'ISO VG 32' ? 'selected' : ''}>ISO VG 32</option>
                            <option value="ISO VG 46" ${w.fluid.type === 'ISO VG 46' ? 'selected' : ''}>ISO VG 46 (Standard)</option>
                            <option value="ISO VG 68" ${w.fluid.type === 'ISO VG 68' ? 'selected' : ''}>ISO VG 68</option>
                            <option value="ISO VG 100" ${w.fluid.type === 'ISO VG 100' ? 'selected' : ''}>ISO VG 100</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Temperature (°C)</label>
                        <input type="number" id="fluidTemperature" class="form-control" 
                               value="${w.fluid.temperature}" min="0" max="80">
                    </div>

                    <div class="specs-display">
                        <div class="spec-item"><label>Viscosity @ 40°C:</label><span id="viscosity">-</span></div>
                        <div class="spec-item"><label>Density:</label><span id="density">-</span></div>
                    </div>
                </div>

                <!-- Performance Tab -->
                <div class="tab-content" data-tab="performance">
                    <div class="form-group">
                        <label>Flow Rate (L/min)</label>
                        <input type="number" id="flowRate" class="form-control" 
                               value="${w.pressureDrop.flowRate}" min="1" max="200">
                    </div>

                    <div class="form-group">
                        <label>Display Thickness (pixels)</label>
                        <input type="number" id="lineThickness" class="form-control" 
                               value="${w.display.thickness}" min="1" max="10">
                    </div>

                    <div class="specs-display">
                        <h4>Calculated Values</h4>
                        <div class="spec-item"><label>Flow Velocity:</label><span id="flowVelocity">-</span></div>
                        <div class="spec-item highlight"><label>Pressure Drop:</label><span id="pressureDrop">-</span></div>
                        <div class="spec-item"><label>Friction Factor:</label><span id="frictionFactor">-</span></div>
                    </div>
                </div>

                <!-- ID Tab -->
                <div class="tab-content" data-tab="identification">
                    <div class="form-group">
                        <label>Line Name</label>
                        <input type="text" id="lineName" class="form-control" value="${w.name}">
                    </div>

                    <div class="form-group">
                        <label>Function</label>
                        <select id="lineFunction" class="form-control">
                            <option value="supply" ${w.labeling.function === 'supply' ? 'selected' : ''}>Supply</option>
                            <option value="return" ${w.labeling.function === 'return' ? 'selected' : ''}>Return</option>
                            <option value="drain" ${w.labeling.function === 'drain' ? 'selected' : ''}>Drain</option>
                            <option value="work" ${w.labeling.function === 'work' ? 'selected' : ''}>Work</option>
                            <option value="pilot" ${w.labeling.function === 'pilot' ? 'selected' : ''}>Pilot</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Circuit Number</label>
                        <input type="text" id="circuitNumber" class="form-control" value="${w.labeling.circuit}">
                    </div>

                    <div class="form-group">
                        <label>Annotation</label>
                        <input type="text" id="annotation" class="form-control" value="${w.labeling.annotation}">
                    </div>
                </div>
            </div>

            <div class="panel-footer">
                <button class="btn btn-primary" onclick="window.wirePropsPanel.applyChanges()">Apply</button>
                <button class="btn btn-secondary" onclick="window.wirePropsPanel.hide()">Cancel</button>
            </div>
        `;
    }

    attachEventListeners() {
        this.panel.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.panel.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
                btn.classList.add('active');
                this.panel.querySelector(`.tab-content[data-tab="${btn.dataset.tab}"]`).classList.add('active');
            });
        });

        ['lineDiameter', 'lineWorkingPressure', 'fluidType', 'fluidTemperature', 'flowRate'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('change', () => this.updateCalculations());
        });
    }

    updateCalculations() {
        const w = this.selectedWire;
        const diameter = document.getElementById('lineDiameter')?.value || w.line.diameter;
        const pressure = parseInt(document.getElementById('lineWorkingPressure')?.value) || w.line.workingPressure;
        const fluidType = document.getElementById('fluidType')?.value || w.fluid.type;
        const flowRate = parseFloat(document.getElementById('flowRate')?.value) || w.pressureDrop.flowRate;

        // Line specs
        const diameterMM = this.parseDiameterToMM(diameter);
        const areaM2 = Math.PI * Math.pow(diameterMM / 2000, 2);
        const velocity = (flowRate / 60000) / areaM2; // m/s

        // Pressure drop calculation
        const roughness = 0.000045; // Steel roughness in m
        const length = 5; // Default 5m for estimation
        const density = 850; // kg/m³
        const viscosity = this.getViscosity(fluidType) / 1e6; // Convert cSt to m²/s
        
        const Re = (velocity * diameterMM / 1000) / viscosity;
        const fricFactor = this.calculateFrictionFactor(Re, roughness, diameterMM / 1000);
        const deltaPa = fricFactor * (length / (diameterMM / 1000)) * (density * velocity * velocity / 2);
        const deltaBar = deltaPa / 100000;

        // Burst pressure (4:1 safety factor minimum)
        const safetyFactor = 4;
        const burstPressure = pressure * safetyFactor;

        // Update display
        if (document.getElementById('burstPressure')) 
            document.getElementById('burstPressure').textContent = `${burstPressure} bar`;
        if (document.getElementById('safetyFactor')) 
            document.getElementById('safetyFactor').textContent = `${safetyFactor}:1`;
        if (document.getElementById('viscosity')) 
            document.getElementById('viscosity').textContent = `${this.getViscosity(fluidType)} cSt`;
        if (document.getElementById('density')) 
            document.getElementById('density').textContent = '850 kg/m³';
        if (document.getElementById('flowVelocity')) 
            document.getElementById('flowVelocity').textContent = `${velocity.toFixed(2)} m/s`;
        if (document.getElementById('pressureDrop')) 
            document.getElementById('pressureDrop').textContent = `${deltaBar.toFixed(2)} bar/5m`;
        if (document.getElementById('frictionFactor')) 
            document.getElementById('frictionFactor').textContent = `${fricFactor.toFixed(4)}`;
    }

    parseDiameterToMM(diamStr) {
        const parts = diamStr.split('/');
        if (parts.length === 2) {
            const num = parseFloat(parts[0]);
            const denom = parseFloat(parts[1].replace('"', ''));
            return (num / denom) * 25.4; // Convert inches to mm
        }
        return 6.35; // Default 1/4"
    }

    getViscosity(fluidType) {
        const map = {
            'ISO VG 10': 10, 'ISO VG 32': 32, 'ISO VG 46': 46,
            'ISO VG 68': 68, 'ISO VG 100': 100
        };
        return map[fluidType] || 46;
    }

    calculateFrictionFactor(Re, roughness, diameter) {
        if (Re < 2300) return 64 / Re;
        
        const relRoughness = roughness / diameter;
        let f = 0.02;
        for (let i = 0; i < 5; i++) {
            const left = 1 / Math.sqrt(f);
            const right = -2 * Math.log10(relRoughness / 3.7 + 5.74 / Math.pow(Re, 0.9));
            f = 1 / Math.pow(right, 2);
        }
        return Math.min(f, 0.08);
    }

    applyChanges() {
        const w = this.selectedWire;

        w.line.diameter = document.getElementById('lineDiameter')?.value || w.line.diameter;
        w.line.material = document.getElementById('lineMaterial')?.value || w.line.material;
        w.line.workingPressure = parseInt(document.getElementById('lineWorkingPressure')?.value) || w.line.workingPressure;

        w.fluid.type = document.getElementById('fluidType')?.value || w.fluid.type;
        w.fluid.viscosity = this.getViscosity(w.fluid.type);
        w.fluid.temperature = parseInt(document.getElementById('fluidTemperature')?.value) || w.fluid.temperature;

        w.pressureDrop.flowRate = parseFloat(document.getElementById('flowRate')?.value) || w.pressureDrop.flowRate;

        w.name = document.getElementById('lineName')?.value || w.name;
        w.labeling.function = document.getElementById('lineFunction')?.value || w.labeling.function;
        w.labeling.circuit = document.getElementById('circuitNumber')?.value || '';
        w.labeling.annotation = document.getElementById('annotation')?.value || '';

        w.display.thickness = parseInt(document.getElementById('lineThickness')?.value) || w.display.thickness;

        if (window.app && window.app.render) window.app.render();

        this.hide();
        console.log('Line updated:', w.name);
    }

    addStyles() {
        if (document.getElementById('wirePropertiesPanelStyles')) return;

        const style = document.createElement('style');
        style.id = 'wirePropertiesPanelStyles';
        style.textContent = `
            .wire-properties-panel { position: fixed; top: 80px; right: 20px; width: 400px; max-height: 85vh; background: white; border: 1px solid #ccc; border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.2); z-index: 2000; display: none; flex-direction: column; }
            .panel-header { padding: 15px 20px; background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; border-radius: 8px 8px 0 0; display: flex; justify-content: space-between; align-items: center; }
            .panel-header h3 { margin: 0; font-size: 16px; }
            .close-btn { background: none; border: none; color: white; font-size: 20px; cursor: pointer; }
            .panel-tabs { display: flex; background: #f5f5f5; border-bottom: 1px solid #ddd; }
            .tab-btn { flex: 1; padding: 10px; background: none; border: none; cursor: pointer; font-size: 12px; color: #666; border-bottom: 2px solid transparent; }
            .tab-btn.active { background: white; color: #2563eb; border-bottom-color: #2563eb; }
            .panel-body { flex: 1; overflow-y: auto; padding: 20px; }
            .tab-content { display: none; }
            .tab-content.active { display: block; }
            .form-group { margin-bottom: 15px; }
            .form-group label { display: block; margin-bottom: 5px; font-size: 13px; font-weight: 600; color: #333; }
            .form-control { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 13px; box-sizing: border-box; }
            .form-control:focus { outline: none; border-color: #2563eb; }
            .specs-display { background: #f8f9fa; padding: 12px; border-radius: 4px; margin-bottom: 15px; }
            .specs-display h4 { margin: 0 0 10px 0; font-size: 13px; }
            .spec-item { display: flex; justify-content: space-between; padding: 5px 0; font-size: 12px; border-bottom: 1px solid #e0e0e0; }
            .spec-item:last-child { border-bottom: none; }
            .spec-item.highlight { background: #2563eb; color: white; margin: -12px -12px 12px -12px; padding: 10px 12px; border-radius: 4px 4px 0 0; }
            .spec-item.highlight label, .spec-item.highlight span { color: white; font-weight: bold; }
            .panel-footer { padding: 12px 20px; background: #f8f9fa; border-top: 1px solid #ddd; display: flex; gap: 10px; }
            .btn { flex: 1; padding: 8px; border: none; border-radius: 4px; font-size: 13px; font-weight: 600; cursor: pointer; }
            .btn-primary { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; }
            .btn-secondary { background: #e0e0e0; color: #666; }
        `;
        document.head.appendChild(style);
    }
}
