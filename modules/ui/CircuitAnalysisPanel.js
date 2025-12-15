/**
 * Circuit Analysis Panel
 * Floating panel for displaying hydraulic circuit analysis results
 */

export class CircuitAnalysisPanel {
    constructor(state) {
        this.state = state;
        this.panel = null;
        this.results = null;
    }

    show(results) {
        if (!this.panel) {
            this.createPanel();
        }
        
        this.results = results;
        this.panel.style.display = 'block';
        this.updateDisplay();
    }

    updateResults(results) {
        this.results = results;
        if (this.panel && this.panel.style.display === 'block') {
            this.updateDisplay();
        }
    }

    open() {
        if (!this.panel) {
            this.createPanel();
        }
        this.panel.style.display = 'block';
        if (this.results) {
            this.updateDisplay();
        }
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
            if (this.results) {
                this.show(this.results);
            } else {
                this.show({ success: false, message: 'No analysis results yet. Run circuit analysis first.' });
            }
        }
    }

    createPanel() {
        this.panel = document.createElement('div');
        this.panel.id = 'circuitAnalysisPanel';
        this.panel.className = 'circuit-analysis-panel';
        this.panel.innerHTML = `
            <div class="panel-header" style="cursor: move; user-select: none;">
                <h3><i class="fas fa-chart-line"></i> Circuit Analysis</h3>
                <button class="close-btn" onclick="window.circuitAnalysisPanel.hide()">✕</button>
            </div>
            
            <div class="panel-tabs">
                <button class="tab-btn active" data-tab="results">Results</button>
                <button class="tab-btn" data-tab="nodes">Pressure Points</button>
                <button class="tab-btn" data-tab="branches">Flow Rates</button>
                <button class="tab-btn" data-tab="power">Hydraulic Power</button>
            </div>
            
            <div class="panel-content" style="max-height: 60vh; overflow-y: auto;">
                <div class="tab-content active" id="results-tab"></div>
                <div class="tab-content" id="nodes-tab"></div>
                <div class="tab-content" id="branches-tab"></div>
                <div class="tab-content" id="power-tab"></div>
            </div>
        `;

        document.body.appendChild(this.panel);
        this.makeDraggable();
        this.attachEventListeners();
    }

    makeDraggable() {
        const header = this.panel.querySelector('.panel-header');
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;

        header.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('close-btn')) return;
            
            isDragging = true;
            initialX = e.clientX - this.panel.offsetLeft;
            initialY = e.clientY - this.panel.offsetTop;
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            this.panel.style.left = currentX + 'px';
            this.panel.style.top = currentY + 'px';
            this.panel.style.right = 'auto';
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    attachEventListeners() {
        const tabButtons = this.panel.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });
    }

    switchTab(tabName) {
        this.panel.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        this.panel.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });

        this.updateDisplay();
    }

    updateDisplay() {
        if (!this.results) return;

        const activeTab = this.panel.querySelector('.tab-content.active');
        if (!activeTab) return;

        const tabId = activeTab.id;

        switch(tabId) {
            case 'results-tab':
                this.displayResultsTab();
                break;
            case 'nodes-tab':
                this.displayNodesTab();
                break;
            case 'branches-tab':
                this.displayBranchesTab();
                break;
            case 'power-tab':
                this.displayPowerTab();
                break;
        }
    }

    displayResultsTab() {
        const container = document.getElementById('results-tab');
        if (!container) return;

        if (!this.results.success) {
            container.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>${this.results.message || this.results.error || 'No analysis results'}</p>
                    <small>Run circuit analysis to see results</small>
                </div>
            `;
            return;
        }

        // Special handling for hydraulic results
        if (this.results.type === 'hydraulic') {
            let html = '<div class="analysis-summary">';
            html += `
                <div class="summary-card">
                    <div class="summary-icon"><i class="fas fa-check-circle" style="color: #2ecc71;"></i></div>
                    <div class="summary-info">
                        <h4>Hydraulic Analysis Complete</h4>
                        <p>${this.results.summary || 'Hydraulic system evaluated'}</p>
                    </div>
                </div>
            `;

            const flowRows = this.results.flows ? Object.entries(this.results.flows).map(([id, val]) => `<tr><td>${id}</td><td>${val}</td></tr>`).join('') : '';
            const pressureRows = this.results.pressures ? Object.entries(this.results.pressures).map(([id, val]) => `<tr><td>${id}</td><td>${val}</td></tr>`).join('') : '';
            const forceRows = this.results.forces ? Object.entries(this.results.forces).map(([id, val]) => `<tr><td>${id}</td><td>${val}</td></tr>`).join('') : '';
            const powerRows = this.results.powers ? Object.entries(this.results.powers).map(([id, val]) => `<tr><td>${id}</td><td>${val}</td></tr>`).join('') : '';

            if (flowRows) {
                html += `<h4>Flows</h4><table class="data-table"><thead><tr><th>Component</th><th>Flow</th></tr></thead><tbody>${flowRows}</tbody></table>`;
            }
            if (pressureRows) {
                html += `<h4>Pressures</h4><table class="data-table"><thead><tr><th>Location</th><th>Pressure</th></tr></thead><tbody>${pressureRows}</tbody></table>`;
            }
            if (forceRows) {
                html += `<h4>Forces / Torque</h4><table class="data-table"><thead><tr><th>Actuator</th><th>Result</th></tr></thead><tbody>${forceRows}</tbody></table>`;
            }
            if (powerRows) {
                html += `<h4>Power</h4><table class="data-table"><thead><tr><th>Metric</th><th>Value</th></tr></thead><tbody>${powerRows}</tbody></table>`;
            }

            if (this.results.warnings && this.results.warnings.length > 0) {
                html += `
                    <div class="warning-section">
                        <h4><i class="fas fa-exclamation-triangle"></i> Warnings</h4>
                        <ul>
                            ${this.results.warnings.map(w => `<li>${w}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }

            html += '</div>';
            container.innerHTML = html;
            return;
        }

        let html = '<div class="analysis-summary">';
        
        html += `
            <div class="summary-card">
                <div class="summary-icon"><i class="fas fa-check-circle" style="color: #2ecc71;"></i></div>
                <div class="summary-info">
                    <h4>Analysis Complete</h4>
                    <p>Circuit analyzed successfully</p>
                </div>
            </div>
        `;

        if (this.results.nodes) {
            html += `
                <div class="summary-card">
                    <div class="summary-icon"><i class="fas fa-project-diagram"></i></div>
                    <div class="summary-info">
                        <h4>${this.results.nodes.size || 0} Nodes</h4>
                        <p>Circuit node points</p>
                    </div>
                </div>
            `;
        }

        if (this.results.components) {
            html += `
                <div class="summary-card">
                    <div class="summary-icon"><i class="fas fa-microchip"></i></div>
                    <div class="summary-info">
                        <h4>${this.results.components.length || 0} Components</h4>
                        <p>Circuit elements</p>
                    </div>
                </div>
            `;
        }

        if (this.results.warnings && this.results.warnings.length > 0) {
            html += `
                <div class="warning-section">
                    <h4><i class="fas fa-exclamation-triangle"></i> Warnings</h4>
                    <ul>
                        ${this.results.warnings.map(w => `<li>${w}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        html += '</div>';
        container.innerHTML = html;
    }

    displayNodesTab() {
        const container = document.getElementById('nodes-tab');
        if (!container) return;

        // Check for pressure data from results
        if (!this.results || !this.results.pressures || Object.keys(this.results.pressures).length === 0) {
            container.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-tint"></i>
                    <p>Pressure point analysis</p>
                    <small>Hydraulic pressure distribution across system nodes</small>
                </div>
            `;
            return;
        }

        let html = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Location</th>
                        <th>Pressure</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;

        for (const [location, pressure] of Object.entries(this.results.pressures)) {
            const pressureValue = parseFloat(pressure);
            const status = pressureValue > 150 ? 'High' : pressureValue > 50 ? 'Normal' : 'Low';
            const statusColor = pressureValue > 150 ? '#F44336' : pressureValue > 50 ? '#4CAF50' : '#FFC107';
            
            html += `
                <tr>
                    <td><strong>${location}</strong></td>
                    <td style="font-weight: 600;">${pressure}</td>
                    <td><span style="color: ${statusColor}; font-weight: 600;">${status}</span></td>
                </tr>
            `;
        }

        html += `
                </tbody>
            </table>
        `;
        container.innerHTML = html;
    }

    displayBranchesTab() {
        const container = document.getElementById('branches-tab');
        if (!container) return;

        // Check for flow data from results
        if (!this.results || !this.results.flows || Object.keys(this.results.flows).length === 0) {
            container.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-water"></i>
                    <p>Flow rate analysis</p>
                    <small>Hydraulic fluid flow rates through system branches</small>
                </div>
            `;
            return;
        }

        // Display flow data
        let html = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Component</th>
                        <th>Flow Rate</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;

        for (const [componentId, flow] of Object.entries(this.results.flows)) {
            const flowValue = parseFloat(flow);
            const status = flowValue > 0 ? 'Active' : 'Idle';
            const statusColor = flowValue > 0 ? '#4CAF50' : '#95a5a6';
            
            html += `
                <tr>
                    <td><strong>${componentId}</strong></td>
                    <td>${flow}</td>
                    <td><span style="color: ${statusColor}; font-weight: 600;">${status}</span></td>
                </tr>
            `;
        }

        html += `
                </tbody>
            </table>
        `;

        container.innerHTML = html;
    }

    displayPowerTab() {
        const container = document.getElementById('power-tab');
        if (!container) return;
        
        // Check for force/power data from results
        if (!this.results || !this.results.forces || Object.keys(this.results.forces).length === 0) {
            container.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-bolt"></i>
                    <p>Hydraulic power analysis</p>
                    <small>Power calculations for pumps, motors, and actuators</small>
                </div>
            `;
            return;
        }

        // Display force/torque data
        let html = `
            <h4 style="padding: 15px; margin: 0; background: #f5f5f5; border-bottom: 2px solid #2196F3;">
                <i class="fas fa-cogs"></i> Actuator Forces & Torques
            </h4>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Actuator</th>
                        <th>Output</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
        `;

        for (const [actuatorId, force] of Object.entries(this.results.forces)) {
            const type = actuatorId.includes('torque') ? 'Rotary' : 
                        actuatorId.includes('extend') ? 'Linear (Extend)' : 
                        'Linear (Retract)';
            const icon = actuatorId.includes('torque') ? '↻' : 
                        actuatorId.includes('extend') ? '→' : '←';
            
            html += `
                <tr>
                    <td><strong>${actuatorId.split('_')[0]}</strong></td>
                    <td style="font-weight: 600; color: #2196F3;">${force}</td>
                    <td><span style="font-size: 18px;">${icon}</span> ${type}</td>
                </tr>
            `;
        }

        html += `
                </tbody>
            </table>
        `;

        // Add pressure info if available
        if (this.results.pressures && Object.keys(this.results.pressures).length > 0) {
            html += `
                <h4 style="padding: 15px; margin: 15px 0 0 0; background: #f5f5f5; border-bottom: 2px solid #FF9800;">
                    <i class="fas fa-tachometer-alt"></i> System Pressures
                </h4>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Location</th>
                            <th>Pressure</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            for (const [location, pressure] of Object.entries(this.results.pressures)) {
                html += `
                    <tr>
                        <td><strong>${location}</strong></td>
                        <td style="font-weight: 600; color: #FF9800;">${pressure}</td>
                    </tr>
                `;
            }

            html += `
                    </tbody>
                </table>
            `;
        }

        container.innerHTML = html;
    }
}
