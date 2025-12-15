/**
 * Motor Analysis Panel
 * Comprehensive motor calculations and performance analysis
 */

import { MotorCalculations } from '../features/MotorCalculations.js';

export class MotorAnalysisPanel {
    constructor(state) {
        this.state = state;
        this.panel = null;
        this.motorCalc = new MotorCalculations();
    }

    show(motorComponent = null) {
        if (!this.panel) {
            this.createPanel();
        }
        
        if (motorComponent) {
            this.analyzeMotor(motorComponent);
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

    analyzeMotor(motorComponent) {
        try {
            const results = this.motorCalc.calculateMotorParameters(motorComponent.properties);
            this.displayResults(results, motorComponent);
        } catch (error) {
            this.displayError(error.message);
        }
    }

    displayResults(results, motorComponent) {
        const resultsDiv = document.getElementById('motor-analysis-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div style="padding: 10px; background: #f0f8ff; border-radius: 6px; margin-bottom: 15px;">
                <h4 style="margin: 0 0 8px 0; color: #0066cc; font-size: 14px;">Motor: ${motorComponent?.properties?.name || 'Unknown'}</h4>
                <p style="margin: 0; font-size: 13px; color: #666;">Power: ${motorComponent?.properties?.power || 'N/A'} | Voltage: ${motorComponent?.properties?.voltage || 'N/A'}V</p>
            </div>

            <div class="motor-section" style="margin-bottom: 15px; padding: 12px; background: #f9f9f9; border-left: 3px solid #007bff; border-radius: 4px;">
                <h4 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 600; color: #333;">⚡ Speed Performance</h4>
                <div style="font-size: 12px; line-height: 1.8; color: #555;">
                    <p style="margin: 0 0 4px 0;">Synchronous Speed: <strong>${results.synchronousSpeed} rpm</strong></p>
                    <p style="margin: 0 0 4px 0;">Rated Speed: <strong>${results.ratedSpeed.toFixed(0)} rpm</strong></p>
                    <p style="margin: 0;">Slip: <strong>${(results.slip * 100).toFixed(2)}%</strong></p>
                </div>
            </div>

            <div class="motor-section" style="margin-bottom: 15px; padding: 12px; background: #f9f9f9; border-left: 3px solid #28a745; border-radius: 4px;">
                <h4 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 600; color: #333;">🔧 Torque Performance</h4>
                <div style="font-size: 12px; line-height: 1.8; color: #555;">
                    <p style="margin: 0 0 4px 0;">Rated Torque: <strong>${results.ratedTorque.toFixed(2)} Nm</strong></p>
                    <p style="margin: 0 0 4px 0;">Starting Torque: <strong>${results.startingTorque.toFixed(2)} Nm</strong></p>
                    <p style="margin: 0;">Breakdown Torque: <strong>${results.breakdownTorque.toFixed(2)} Nm</strong></p>
                </div>
            </div>

            <div class="motor-section" style="margin-bottom: 15px; padding: 12px; background: #f9f9f9; border-left: 3px solid #ffc107; border-radius: 4px;">
                <h4 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 600; color: #333;">⚡ Current Draw</h4>
                <div style="font-size: 12px; line-height: 1.8; color: #555;">
                    <p style="margin: 0 0 4px 0;">Rated Current: <strong>${results.ratedCurrent.toFixed(2)} A</strong></p>
                    <p style="margin: 0 0 4px 0;">Starting Current: <strong>${results.startingCurrent.toFixed(2)} A</strong></p>
                    <p style="margin: 0;">No-Load Current: <strong>${results.noLoadCurrent.toFixed(2)} A</strong></p>
                </div>
            </div>

            <div class="motor-section" style="margin-bottom: 15px; padding: 12px; background: #f9f9f9; border-left: 3px solid #17a2b8; border-radius: 4px;">
                <h4 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 600; color: #333;">📊 Efficiency & Power</h4>
                <div style="font-size: 12px; line-height: 1.8; color: #555;">
                    <p style="margin: 0 0 4px 0;">Efficiency: <strong>${(results.efficiency * 100).toFixed(1)}%</strong></p>
                    <p style="margin: 0 0 4px 0;">Power Factor: <strong>${results.powerFactor.toFixed(3)}</strong></p>
                    <p style="margin: 0 0 4px 0;">Input Power: <strong>${(results.inputPower / 1000).toFixed(2)} kW</strong></p>
                    <p style="margin: 0;">Output Power: <strong>${(results.outputPower / 1000).toFixed(2)} kW</strong></p>
                </div>
            </div>

            <div class="motor-section" style="margin-bottom: 15px; padding: 12px; background: #fff3cd; border-left: 3px solid #dc3545; border-radius: 4px;">
                <h4 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 600; color: #856404;">🔥 Losses & Thermal</h4>
                <div style="font-size: 12px; line-height: 1.8; color: #555;">
                    <p style="margin: 0 0 4px 0;">Copper Loss: <strong>${results.copperLoss.toFixed(2)} W</strong></p>
                    <p style="margin: 0 0 4px 0;">Iron Loss: <strong>${results.ironLoss.toFixed(2)} W</strong></p>
                    <p style="margin: 0 0 4px 0;">Mechanical Loss: <strong>${results.mechanicalLoss.toFixed(2)} W</strong></p>
                    <p style="margin: 0 0 8px 0;">Total Loss: <strong>${results.totalLoss.toFixed(2)} W</strong></p>
                    <p style="margin: 0 0 4px 0;">Heat Generation: <strong>${results.heatGeneration.toFixed(2)} W</strong></p>
                    <p style="margin: 0;">Temperature Rise: <strong>${results.temperatureRise.toFixed(1)}°C</strong></p>
                </div>
            </div>

            <div class="motor-section" style="margin-bottom: 0; padding: 12px; background: #d4edda; border-left: 3px solid #28a745; border-radius: 4px;">
                <h4 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 600; color: #155724;">💡 Starting Recommendation</h4>
                <p style="margin: 0; font-size: 12px; color: #155724;"><strong>${results.startingMethod}</strong></p>
            </div>
        `;
    }

    displayError(message) {
        const resultsDiv = document.getElementById('motor-analysis-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div style="padding: 15px; background: #f8d7da; border-left: 3px solid #dc3545; border-radius: 4px;">
                <p style="margin: 0; color: #721c24; font-size: 13px;"><strong>⚠️ Error:</strong> ${message}</p>
            </div>
        `;
    }

    createPanel() {
        this.panel = document.createElement('div');
        this.panel.className = 'motor-analysis-panel floating-panel';
        this.panel.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            width: 500px;
            max-width: 90vw;
            background: var(--panel-bg, #fff);
            border: 1px solid var(--border-color, #ddd);
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            display: none;
        `;

        this.panel.innerHTML = `
            <div class="panel-header" style="padding: 15px; border-bottom: 1px solid var(--border-color, #ddd); background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0; display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0; font-size: 16px; color: white;">🔧 Motor Analysis</h3>
                <button class="close-btn" onclick="window.motorAnalysisPanel?.hide()" style="background: rgba(255,255,255,0.2); border: none; font-size: 20px; cursor: pointer; padding: 0; width: 24px; height: 24px; color: white; border-radius: 4px;">✕</button>
            </div>
            <div class="panel-content" style="padding: 15px; max-height: 70vh; overflow-y: auto;">
                <p class="hint" style="font-size: 12px; color: #666; margin: 0 0 15px 0; padding: 10px; background: #e7f3ff; border-radius: 4px;">
                    <strong>Tip:</strong> Double-click a motor component on the canvas to analyze its performance, or select a motor and click the Motor Analysis toolbar button.
                </p>
                <div id="motor-analysis-results" style="font-size: 13px;"></div>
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
            this.panel.style.transform = 'none'; // Remove centering transform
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
}
