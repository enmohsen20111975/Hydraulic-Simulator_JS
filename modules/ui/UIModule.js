/**
 * Clean hydraulic-only UI module
 */
import { COMPONENT_CATEGORIES as HYDRAULIC_CATEGORIES, COMPONENT_DEFINITIONS as HYDRAULIC_DEFS, PNEUMATIC_COMPONENT_DEFINITIONS as PNEUMATIC_DEFS } from '../core/HydraulicComponentDefinitions.js';

export class UIModule {
    constructor(state, analyzer) {
        this.state = state;
        this.analyzer = analyzer;
        this.currentLibrary = 'hydraulic'; // 'hydraulic' or 'pneumatic'
        this.init();
    }

    init() {
        this.setupComponentPanel();
        this.setupToolbar();
        this.setupPropertiesPanel();
        this.setupAnalysisPanel();
        // Enable piping interactions (auto-connect on terminal hover/click)
        this.enableAutoConnectOnCanvas();

        // Hook selection to refresh properties panel if state exposes selectComponent
        if (this.state && typeof this.state.selectComponent === 'function') {
            const originalSelect = this.state.selectComponent.bind(this.state);
            this.state.selectComponent = (id) => {
                const res = originalSelect(id);
                this.updatePropertiesPanel && this.updatePropertiesPanel();
                return res;
            };
        }

        // Setup component library switcher
        this.setupLibrarySwitcher();
    }

    setupLibrarySwitcher() {
        const switcher = document.getElementById('componentLibrary');
        if (switcher) {
            switcher.addEventListener('change', (e) => {
                this.currentLibrary = e.target.value || 'hydraulic';
                this.setupComponentPanel();
            });
        }
    }

    setupComponentPanel(type = null) {
        if (type) this.currentLibrary = type;
        
        const panel = document.getElementById('componentPanel');
        if (!panel) return;

        let html = '<div class="panel-header">⚙️ Components Library (Tree View)</div>';
        html += '<div class="component-list tree-view">';
        html += '<ul class="tree-root">';

        if (this.currentLibrary === 'pneumatic') {
            // Pneumatic components
            const pneumaticCategories = {
                'Power Generation': { symbol: '💨', components: ['AIR_COMPRESSOR'] },
                'Control & Regulation': { symbol: '🔧', components: ['PRESSURE_REGULATOR', 'DIRECTIONAL_AIR_VALVE'] },
                'Actuation': { symbol: '⚙️', components: ['PNEUMATIC_CYLINDER', 'PNEUMATIC_MOTOR'] },
                'Energy Storage': { symbol: '🛢️', components: ['AIR_RESERVOIR'] }
            };

            Object.entries(pneumaticCategories).forEach(([categoryName, catData]) => {
                const components = catData.components;
                const symbol = catData.symbol || '💨';
                
                html += `<li class="tree-item tree-branch">
                            <div class="tree-branch-header" data-category="${categoryName}">
                                <span class="tree-toggle">▶</span>
                                <span class="tree-icon">${symbol}</span>
                                <span class="tree-label">${categoryName}</span>
                                <span class="tree-count">${components.length}</span>
                            </div>
                            <ul class="tree-children" data-category-content="${categoryName}" style="display: none;">`;

                components.forEach(type => {
                    const def = PNEUMATIC_DEFS[type] || { label: type };
                    html += `<li class="tree-item tree-leaf" data-type="${type}">
                                <div class="tree-leaf-content">
                                    <span class="tree-leaf-icon">●</span>
                                    <span class="tree-leaf-label">${def.label}</span>
                                </div>
                             </li>`;
                });
                
                html += '</ul></li>';
            });
        } else {
            // Hydraulic components (original)
            Object.entries(HYDRAULIC_CATEGORIES).forEach(([categoryName, catData]) => {
                const components = Object.keys(catData.components || {});
                const symbol = catData.symbol || '💧';
                
                html += `<li class="tree-item tree-branch">
                            <div class="tree-branch-header" data-category="${categoryName}">
                                <span class="tree-toggle">▶</span>
                                <span class="tree-icon">${symbol}</span>
                                <span class="tree-label">${categoryName}</span>
                                <span class="tree-count">${components.length}</span>
                            </div>
                            <ul class="tree-children" data-category-content="${categoryName}" style="display: none;">`;

                components.forEach(type => {
                    const def = HYDRAULIC_DEFS[type] || { label: type };
                    html += `<li class="tree-item tree-leaf" data-type="${type}">
                                <div class="tree-leaf-content">
                                    <span class="tree-leaf-icon">●</span>
                                    <span class="tree-leaf-label">${def.label}</span>
                                </div>
                             </li>`;
                });
                
                html += '</ul></li>';
            });
        }

        html += '</ul></div>';
        panel.innerHTML = html;

        // Tree branch toggle handlers
        panel.querySelectorAll('.tree-branch-header').forEach(header => {
            header.addEventListener('click', () => {
                const children = panel.querySelector(`[data-category-content="${header.dataset.category}"]`);
                const toggle = header.querySelector('.tree-toggle');
                const isOpen = children.style.display !== 'none';
                
                children.style.display = isOpen ? 'none' : 'block';
                toggle.textContent = isOpen ? '▶' : '▼';
                toggle.classList.toggle('open', !isOpen);
            });
        });

        // Component selection handlers
        panel.querySelectorAll('.tree-leaf').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const type = item.dataset.type;
                const defs = this.currentLibrary === 'pneumatic' ? PNEUMATIC_DEFS : HYDRAULIC_DEFS;
                const def = defs[type];
                if (!def) return;
                
                const { x, y } = this.getViewportCenter();
                const comp = {
                    id: `comp_${Date.now()}`,
                    type,
                    x: x - (def.w || 80) / 2,
                    y: y - (def.h || 60) / 2,
                    w: def.w || 80,
                    h: def.h || 60,
                    rotation: 0,
                    properties: JSON.parse(JSON.stringify(def.properties || {})),
                    propertiesValues: (() => {
                        const vals = {};
                        const props = def.properties || {};
                        Object.keys(props).forEach(k => {
                            const schema = props[k];
                            vals[k] = schema && 'default' in schema ? schema.default : '';
                        });
                        return vals;
                    })(),
                    terminals: JSON.parse(JSON.stringify(def.terminals || []))
                };
                this.state.addComponent(comp);
                this.state.selectComponent(comp.id);
                
                // Safe render call
                if (this.state.renderer && typeof this.state.renderer.render === 'function') {
                    this.state.renderer.render();
                }
                
                // Notify properties panel if app expects it
                this.updatePropertiesPanel && this.updatePropertiesPanel();
            });
        });
    }

    // Fallback viewport center calculation to avoid dependency on state API
    getViewportCenter() {
        try {
            if (this.state && typeof this.state.getViewportCenter === 'function') {
                return this.state.getViewportCenter();
            }
            const canvas = document.getElementById('canvas') || document.getElementById('mainCanvas');
            const rect = canvas ? canvas.getBoundingClientRect() : { width: 300, height: 300 };
            // If renderer has view transform, try to use it
            const r = this.state?.renderer;
            if (r && r.viewOffset && r.viewScale) {
                const cx = (rect.width / 2) / r.viewScale + r.viewOffset.x;
                const cy = (rect.height / 2) / r.viewScale + r.viewOffset.y;
                return { x: cx, y: cy };
            }
            return { x: rect.width / 2, y: rect.height / 2 };
        } catch {
            return { x: 150, y: 150 };
        }
    }

    setupToolbar() {}
    setupPropertiesPanel() {}
    setupAnalysisPanel() {}

    // Basic properties panel implementation for selected component
    setupPropertiesPanel() {
        const panel = document.getElementById('propertiesPanel');
        if (!panel) return;
        panel.innerHTML = `<div class="panel-header">Properties</div>
            <div class="properties-content" id="propertiesContent">
                <div class="no-selection">Select a component to edit its properties.</div>
            </div>`;

        // Listen for selection changes if state exposes events
        const refresh = () => this.updatePropertiesPanel();
        document.addEventListener('component-selection-changed', refresh);
    }

    updatePropertiesPanel() {
        const content = document.getElementById('propertiesContent');
        if (!content) return;

        // Get selected component (first in selection)
        const selectedList = this.state.getSelectedComponents ? this.state.getSelectedComponents() : [];
        const comp = selectedList && selectedList.length > 0
            ? selectedList[0]
            : (this.state.selectedComponents?.length ? this.state.getComponent(this.state.selectedComponents[0]) : null);

        if (!comp) {
            content.innerHTML = `<div class="no-selection">Select a component to edit its properties.</div>`;
            return;
        }

        const baseFields = `
            <div class="form-row"><label>Type</label><input value="${comp.type}" disabled /></div>
            <div class="form-row"><label>X</label><input type="number" value="${comp.x}" data-prop="x" /></div>
            <div class="form-row"><label>Y</label><input type="number" value="${comp.y}" data-prop="y" /></div>
            <div class="form-row"><label>Width</label><input type="number" value="${comp.w}" data-prop="w" /></div>
            <div class="form-row"><label>Height</label><input type="number" value="${comp.h}" data-prop="h" /></div>
            <div class="form-row"><label>Rotation</label><input type="number" value="${comp.rotation||0}" data-prop="rotation" /></div>
        `;

        // Schema-driven dynamic properties
        const schema = comp.properties || {};
        const values = comp.propertiesValues || {};
        const propFields = Object.keys(schema).map(key => {
            const s = schema[key] || {};
            const label = s.label || key;
            const unit = s.unit ? ` <span class="unit">${s.unit}</span>` : '';
            if (s.type === 'select') {
                const opts = (s.options || []).map(opt => {
                    const val = typeof opt === 'string' ? opt : opt.value;
                    const text = typeof opt === 'string' ? opt : opt.label || opt.value;
                    const selected = (values[key] || s.default) === val ? 'selected' : '';
                    return `<option value="${val}" ${selected}>${text}</option>`;
                }).join('');
                return `<div class="form-row"><label>${label}</label><select data-propkey="${key}">${opts}</select>${unit}</div>`;
            }
            const inputType = s.type === 'number' ? 'number' : 'text';
            const val = values[key] ?? s.default ?? '';
            return `<div class="form-row"><label>${label}</label><input type="${inputType}" value="${val}" data-propkey="${key}" />${unit}</div>`;
        }).join('');

        content.innerHTML = `
            <form class="properties-form">
                ${baseFields}
                <hr/>
                <div class="form-section">
                    <div class="section-title">Component Properties</div>
                    ${propFields || '<div class="no-selection">No custom properties.</div>'}
                </div>
                <div class="form-actions"><button type="button" id="applyPropsBtn">Apply</button></div>
            </form>`;

        // Wire up apply button
        const applyBtn = document.getElementById('applyPropsBtn');
        if (applyBtn) {
            applyBtn.onclick = () => {
                // Update base props
                content.querySelectorAll('input[data-prop]').forEach(inp => {
                    const k = inp.getAttribute('data-prop');
                    const v = Number(inp.value);
                    comp[k] = isNaN(v) ? inp.value : v;
                });
                // Update dynamic props using schema values bucket
                if (!comp.propertiesValues) comp.propertiesValues = {};
                content.querySelectorAll('[data-propkey]').forEach(inp => {
                    const k = inp.getAttribute('data-propkey');
                    const raw = inp.value;
                    const n = Number(raw);
                    comp.propertiesValues[k] = isNaN(n) ? raw : n;
                });
                this.state.updateComponent && this.state.updateComponent(comp.id, comp);
                
                // Update animations if animator is available
                if (window.app?.animator) {
                    // Re-initialize component animation with new properties
                    window.app.animator.initComponent(comp.id, comp.type);
                    
                    // If animation is running, update based on new flow rate/pressure
                    if (comp.type === 'PUMP' && comp.propertiesValues?.displacement && comp.propertiesValues?.speed) {
                        const flow = (parseFloat(comp.propertiesValues.displacement) * parseFloat(comp.propertiesValues.speed)) / 1000;
                        window.app.animator.updateFromFlowRate(comp.id, flow);
                    }
                }
                
                this.state.renderer?.render?.();
                // Re-run analysis so the Analysis Panel reflects new properties
                try {
                    const results = window.app?.analyzer?.analyzeCircuit?.();
                    if (results) {
                        window.app?.circuitAnalysisPanel?.updateResults?.(results);
                        // Keep panel open if it was already open
                        window.app?.circuitAnalysisPanel?.open?.();
                    }
                } catch (err) {
                    console.warn('Analysis refresh failed after properties apply:', err?.message || err);
                }

                this.showMessage('Properties applied and analysis refreshed.', 'success');
            };
        }
    }
    
    // Show message to user
    showMessage(message, type = 'info') {
        console.log(`[${type.toUpperCase()}] ${message}`);
        // Optional: Display in UI toast/notification if available
        if (window.simulationLog && typeof window.simulationLog.addLog === 'function') {
            window.simulationLog.addLog(message, type);
        }
    }

    // ===== Auto Connect (Pipe) on terminal hover/click =====
    enableAutoConnectOnCanvas() {
        const canvas = document.getElementById('canvas') || document.getElementById('mainCanvas');
        if (!canvas) {
            console.warn('[UIModule] Canvas not found');
            return;
        }

        this._pendingConn = null; // { compId, termIndex }

        // Use state.canvas transform to convert screen to world coordinates
        const getMousePos = (evt) => {
            if (!this.state?.canvas) {
                console.warn('[UIModule] state.canvas not available');
                return { x: 0, y: 0 };
            }
            
            // Get canvas bounding rect
            const rect = canvas.getBoundingClientRect();
            
            // Convert screen coords to canvas coords using transform
            const screenX = evt.clientX - rect.left;
            const screenY = evt.clientY - rect.top;
            
            // Inverse transform: (screen - offset) / zoom = world
            const worldX = (screenX - this.state.canvas.offset.x) / this.state.canvas.zoom;
            const worldY = (screenY - this.state.canvas.offset.y) / this.state.canvas.zoom;
            
            console.log(`[UIModule] Screen (${screenX.toFixed(0)},${screenY.toFixed(0)}) -> World (${worldX.toFixed(0)},${worldY.toFixed(0)})`);
            
            return { x: worldX, y: worldY };
        };

        const getTerminalWorldPos = (comp, termIndex) => {
            const term = comp.terminals?.[termIndex];
            if (!term) return null;
            return {
                x: comp.x + (term.x || 0),
                y: comp.y + (term.y || 0)
            };
        };

            const findNearestTerminal = (pt, threshold = 22) => {
            if (!this.state?.components) return null;
            let best = null;
            let bestDist = Infinity;
            this.state.components.forEach(comp => {
                const terms = comp.terminals || [];
                terms.forEach((t, idx) => {
                    const tx = comp.x + (t.x || 0);
                    const ty = comp.y + (t.y || 0);
                    const dx = pt.x - tx;
                    const dy = pt.y - ty;
                    const d = Math.sqrt(dx*dx + dy*dy);
                    if (d < bestDist && d <= threshold) {
                        bestDist = d;
                        best = { compId: comp.id, termIndex: idx, x: tx, y: ty };
                    }
                });
            });
            return best;
        };

        canvas.addEventListener('mousemove', (evt) => {
            const pt = getMousePos(evt);
            const near = findNearestTerminal(pt);
            canvas.style.cursor = near ? 'crosshair' : 'default';
        });

        canvas.addEventListener('mousedown', (evt) => {
            const pt = getMousePos(evt);
            const near = findNearestTerminal(pt);
            
            console.log(`[UIModule] Click at (${pt.x.toFixed(0)},${pt.y.toFixed(0)}), near terminal:`, near);
            
            if (!near) {
                console.log('[UIModule] No terminal found near click');
                return;
            }
            
            evt.preventDefault();
            evt.stopPropagation();

            // Start or finish a connection
            if (!this._pendingConn) {
                this._pendingConn = near;
                console.log('[UIModule] Connection start:', near);
                this.showMessage('Pipe start selected. Click another terminal.', 'info');
            } else {
                // Complete connection
                const from = this._pendingConn;
                const to = near;
                this._pendingConn = null;

                console.log('[UIModule] Completing connection from', from, 'to', to);

                // Prevent connecting a terminal to itself
                if (from.compId === to.compId && from.termIndex === to.termIndex) {
                    this.showMessage('Cannot connect a terminal to itself.', 'warning');
                    return;
                }

                // Store connection in state
                if (!this.state.connections) {
                    this.state.connections = [];
                    console.log('[UIModule] Initialized state.connections array');
                }

                // Create connection object with terminal world coordinates
                const fromComp = this.state.getComponent(from.compId);
                const toComp = this.state.getComponent(to.compId);

                if (!fromComp || !toComp) {
                    this.showMessage('Component not found.', 'error');
                    console.warn('[UIModule] Component not found:', { fromComp, toComp });
                    return;
                }

                const connection = {
                    id: `conn_${Date.now()}`,
                    from: {
                        compId: from.compId,
                        termIndex: from.termIndex,
                        x: getTerminalWorldPos(fromComp, from.termIndex)?.x || from.x,
                        y: getTerminalWorldPos(fromComp, from.termIndex)?.y || from.y
                    },
                    to: {
                        compId: to.compId,
                        termIndex: to.termIndex,
                        x: getTerminalWorldPos(toComp, to.termIndex)?.x || to.x,
                        y: getTerminalWorldPos(toComp, to.termIndex)?.y || to.y
                    },
                    type: 'PIPE'
                };

                console.log('[UIModule] Created connection object:', connection);
                this.state.connections.push(connection);
                console.log('[UIModule] Connection added. Total connections:', this.state.connections.length);
                
                this.state.renderer?.render?.();
                this.showMessage('Pipe connected: ' + from.compId + ' → ' + to.compId, 'success');
            }
        });

        // Right-click to cancel pending connection
        canvas.addEventListener('contextmenu', (evt) => {
            if (this._pendingConn) {
                this._pendingConn = null;
                this.showMessage('Pipe cancelled.', 'info');
                evt.preventDefault();
            }
        });
    }
}
