/**
 * Hydraulic Calculator Panel
 * Flow rate, pressure, displacement calculations
 */

export class CalculatorPanel {
    constructor(state) {
        this.state = state;
        this.panel = null;
        this.engineer = null;
        this.init();
    }

    async init() {
        try {
            // Hydraulic engineering calculations - not electrical
        } catch (error) {
            console.warn('Calculator initialization error:', error);
        }
    }

    show() {
        if (!this.panel) {
            this.createPanel();
        }
        this.panel.style.display = 'block';
    }

    hide() {
        if (this.panel) {
            this.panel.style.display = 'none';
        }
    }

    toggle() {
        if (this.panel && this.panel.style.display === 'block') {
            this.hide();
        } else {
            this.show();
        }
    }

    createPanel() {
        this.panel = document.createElement('div');
        this.panel.className = 'calculator-panel floating-panel';
        this.panel.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            width: 400px;
            background: var(--panel-bg, #fff);
            border: 1px solid var(--border-color, #ddd);
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            display: none;
        `;

        this.panel.innerHTML = `
            <div class="panel-header" style="padding: 15px; border-bottom: 1px solid var(--border-color, #ddd); background: var(--header-bg, #f5f5f5); border-radius: 8px 8px 0 0; display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; font-size: 16px;">⚙️ Hydraulic Calculator</h3>
                <button class="close-btn" onclick="window.calculatorPanel?.hide()" style="background: none; border: none; font-size: 20px; cursor: pointer; padding: 0; width: 24px; height: 24px;">✕</button>
            </div>
            <div class="panel-content" style="padding: 15px; max-height: 600px; overflow-y: auto;">
                
                <div class="calculator-section" style="margin-bottom: 20px; padding: 15px; background: var(--section-bg, #f9f9f9); border-radius: 6px;">
                    <h4 style="margin: 0 0 10px 0; font-size: 14px; color: #333;">Wire Sizing Calculator</h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label style="font-size: 13px;">
                            Current (A): 
                            <input type="number" id="calc-current" value="20" style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; margin-top: 4px;">
                        </label>
                        <label style="font-size: 13px;">
                            Length (m): 
                            <input type="number" id="calc-length" value="50" style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; margin-top: 4px;">
                        </label>
                        <button onclick="window.calculatorPanel?.calculateWireSize()" style="margin-top: 8px; padding: 8px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">Calculate Wire Size</button>
                    </div>
                    <div id="calc-wire-result" style="margin-top: 10px; padding: 10px; background: white; border-radius: 4px; display: none;"></div>
                </div>

                <div class="calculator-section" style="margin-bottom: 20px; padding: 15px; background: var(--section-bg, #f9f9f9); border-radius: 6px;">
                    <h4 style="margin: 0 0 10px 0; font-size: 14px; color: #333;">Motor Starter Sizing</h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label style="font-size: 13px;">
                            Motor Power (kW): 
                            <input type="number" id="calc-motor-power" value="5.5" step="0.1" style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; margin-top: 4px;">
                        </label>
                        <button onclick="window.calculatorPanel?.calculateMotorStarter()" style="margin-top: 8px; padding: 8px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">Calculate Starter</button>
                    </div>
                    <div id="calc-starter-result" style="margin-top: 10px; padding: 10px; background: white; border-radius: 4px; display: none;"></div>
                </div>

                <div class="calculator-section" style="margin-bottom: 0; padding: 15px; background: var(--section-bg, #f9f9f9); border-radius: 6px;">
                    <h4 style="margin: 0 0 10px 0; font-size: 14px; color: #333;">Voltage Drop Calculator</h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <label style="font-size: 13px;">
                            Current (A): 
                            <input type="number" id="calc-vd-current" value="20" style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; margin-top: 4px;">
                        </label>
                        <label style="font-size: 13px;">
                            Length (m): 
                            <input type="number" id="calc-vd-length" value="50" style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; margin-top: 4px;">
                        </label>
                        <label style="font-size: 13px;">
                            Wire AWG: 
                            <input type="number" id="calc-vd-awg" value="12" style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; margin-top: 4px;">
                        </label>
                        <button onclick="window.calculatorPanel?.calculateVoltageDrop()" style="margin-top: 8px; padding: 8px; background: #ffc107; color: #333; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">Calculate Drop</button>
                    </div>
                    <div id="calc-vd-result" style="margin-top: 10px; padding: 10px; background: white; border-radius: 4px; display: none;"></div>
                </div>

            </div>
        `;
        document.body.appendChild(this.panel);
        this.makeDraggable();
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
            this.panel.style.right = 'auto';
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            this.panel.style.cursor = 'default';
        });
    }

    calculateWireSize() {
        const current = parseFloat(document.getElementById('calc-current').value);
        const length = parseFloat(document.getElementById('calc-length').value);
        const resultDiv = document.getElementById('calc-wire-result');
        
        if (!this.engineer) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = '<p style="color: red; margin: 0; font-size: 13px;">⚠️ Engineer module not loaded</p>';
            return;
        }

        try {
            const result = this.engineer.calculateWireGauge(current, length);
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `
                <div style="font-size: 13px; line-height: 1.6;">
                    <p style="margin: 0 0 8px 0; font-weight: bold; color: #28a745; font-size: 14px;">✓ Recommended: AWG ${result.gauge}</p>
                    <p style="margin: 0 0 4px 0;">Current Capacity: <strong>${result.capacity}A</strong></p>
                    <p style="margin: 0;">Voltage Drop: <strong>${result.voltageDrop.toFixed(2)}V</strong></p>
                </div>
            `;
        } catch (error) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `<p style="color: red; margin: 0; font-size: 13px;">Error: ${error.message}</p>`;
        }
    }

    calculateMotorStarter() {
        const power = parseFloat(document.getElementById('calc-motor-power').value);
        const resultDiv = document.getElementById('calc-starter-result');
        
        if (!this.engineer) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = '<p style="color: red; margin: 0; font-size: 13px;">⚠️ Engineer module not loaded</p>';
            return;
        }

        try {
            const result = this.engineer.calculateMotorStarter(power);
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `
                <div style="font-size: 13px; line-height: 1.6;">
                    <p style="margin: 0 0 4px 0;">Contactor: <strong>${result.contactor}</strong></p>
                    <p style="margin: 0 0 4px 0;">Overload: <strong>${result.overload}</strong></p>
                    <p style="margin: 0 0 4px 0;">MCB: <strong>${result.mcb}</strong></p>
                    <p style="margin: 0 0 4px 0;">Full Load Current: <strong>${result.flc.toFixed(1)}A</strong></p>
                    <p style="margin: 0;">Starting Current: <strong>${result.startingCurrent.toFixed(1)}A</strong></p>
                </div>
            `;
        } catch (error) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `<p style="color: red; margin: 0; font-size: 13px;">Error: ${error.message}</p>`;
        }
    }

    calculateVoltageDrop() {
        const current = parseFloat(document.getElementById('calc-vd-current').value);
        const length = parseFloat(document.getElementById('calc-vd-length').value);
        const awg = parseFloat(document.getElementById('calc-vd-awg').value);
        const resultDiv = document.getElementById('calc-vd-result');
        
        if (!this.engineer) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = '<p style="color: red; margin: 0; font-size: 13px;">⚠️ Engineer module not loaded</p>';
            return;
        }

        try {
            const result = this.engineer.calculateVoltageDrop(awg, current, length);
            const statusColor = result.acceptable ? '#28a745' : '#dc3545';
            const statusIcon = result.acceptable ? '✓' : '⚠';
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `
                <div style="font-size: 13px; line-height: 1.6;">
                    <p style="margin: 0 0 4px 0;">Voltage Drop: <strong>${result.drop.toFixed(2)}V</strong></p>
                    <p style="margin: 0 0 8px 0;">Percentage: <strong>${result.percentage.toFixed(2)}%</strong></p>
                    <p style="margin: 0; color: ${statusColor}; font-weight: bold;">${statusIcon} ${result.acceptable ? 'Acceptable' : 'Too High - Use Larger Wire'}</p>
                </div>
            `;
        } catch (error) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `<p style="color: red; margin: 0; font-size: 13px;">Error: ${error.message}</p>`;
        }
    }
}
