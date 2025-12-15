/**
 * Selection Tool Module for Electrical Simulator
 * Handles component selection, multi-selection, dragging, rotation, and resizing
 * ENHANCED: Automatic wire connection from terminals while in select mode
 */

import { Utils } from '../core/Utils.js';
import { WireRouter } from '../core/WireRouter.js';

export class SelectionTool {
    constructor(canvas, state) {
        this.canvas = canvas;
        this.state = state;
        this.isDragging = false;
        this.isResizing = false;
        this.isRotating = false;
        this.dragStart = null;
        this.draggedComponents = [];
        this.selectionBox = null;
        this.activeHandle = null;
        this.handleSize = 8;
        this.wiresNeedUpdate = false;
        
        // 🔌 AUTOMATIC WIRE CONNECTION (no need to switch to wire tool!)
        this.isDrawingWire = false;
        this.wireStartTerminal = null;
        this.wirePreviewRoute = null;
        
        // Initialize wire router for automatic connections
        this.wireRouter = new WireRouter(state, {
            gridSize: state.settings?.gridSize || 10,
            enableOptimization: true,
            componentClearance: 15,
            minWireSpacing: 12,
            preferredDirection: 'horizontal-first',
            obstaclePenalty: 1000000
        });
    }

    onMouseDown(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);
        
        // 🔌 CHECK FOR TERMINAL FIRST (automatic wire connection)
        const terminal = this.getTerminalAtPoint(pos.x, pos.y);
        if (terminal) {
            // Start drawing wire automatically!
            this.isDrawingWire = true;
            this.wireStartTerminal = terminal;
            this.wirePreviewRoute = null;
            return; // Don't do anything else
        }
        
        // Check for resize handles first
        if (this.state.selectedComponents.length === 1) {
            const comp = this.state.getComponent(this.state.selectedComponents[0]);
            if (comp) {
                const handle = this.getHandleAtPoint(comp, pos.x, pos.y);
                
                if (handle === 'rotate') {
                    this.isRotating = true;
                    this.dragStart = pos;
                    this.rotationCenter = {
                        x: comp.x + comp.w / 2,
                        y: comp.y + comp.h / 2
                    };
                    this.originalRotation = comp.rotation || 0;
                    return;
                } else if (handle) {
                    this.isResizing = true;
                    this.activeHandle = handle;
                    this.dragStart = pos;
                    this.originalComponent = {
                        x: comp.x,
                        y: comp.y,
                        w: comp.w,
                        h: comp.h
                    };
                    return;
                }
            }
        }
        
        // Check if clicking on a component
        const clickedComp = this.getComponentAtPoint(pos.x, pos.y);
        
        if (clickedComp) {
            // Toggle switch state if clicked
            if (clickedComp.type === 'SWITCH') {
                clickedComp.state = !clickedComp.state;
                this.state.saveState();
                return;
            }
            
            // Start dragging
            if (!e.ctrlKey && !e.shiftKey && !this.state.selectedComponents.includes(clickedComp.id)) {
                this.state.clearSelection();
            }
            this.state.selectComponent(clickedComp.id, e.ctrlKey || e.shiftKey);
            
            // Update properties panel immediately after selection
            if (window.app?.ui?.updatePropertiesPanel) {
                setTimeout(() => window.app.ui.updatePropertiesPanel(), 50);
            }
            
            this.isDragging = true;
            this.dragStart = pos;
            this.draggedComponents = this.state.getSelectedComponents().map(c => ({
                id: c.id,
                startX: c.x,
                startY: c.y
            }));
        } else {
            // Check if clicking on a wire
            const clickedWire = this.getWireAtPoint(pos.x, pos.y);
            if (clickedWire) {
                if (!e.ctrlKey && !e.shiftKey) {
                    this.state.clearSelection();
                }
                this.state.selectWire(clickedWire.id, e.ctrlKey || e.shiftKey);
            } else {
                // Start selection box
                if (!e.ctrlKey && !e.shiftKey) {
                    this.state.clearSelection();
                }
                this.selectionBox = {
                    startX: pos.x,
                    startY: pos.y,
                    endX: pos.x,
                    endY: pos.y
                };
            }
        }
    }

    onMouseMove(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);
        
        // 🔌 WIRE DRAWING MODE (preview wire route)
        if (this.isDrawingWire && this.wireStartTerminal) {
            // Calculate preview route to mouse position
            try {
                this.wirePreviewRoute = this.wireRouter.calculateRoute(
                    { x: this.wireStartTerminal.x, y: this.wireStartTerminal.y },
                    pos,
                    { excludeComponentIds: [this.wireStartTerminal.componentId] }
                );
            } catch (error) {
                this.wirePreviewRoute = [
                    { x: this.wireStartTerminal.x, y: this.wireStartTerminal.y },
                    pos
                ];
            }
        }
        
        if (this.isRotating) {
            this.rotateComponent(pos);
        } else if (this.isResizing) {
            this.resizeComponent(pos);
        } else if (this.isDragging && this.dragStart) {
            // Drag selected components
            const dx = pos.x - this.dragStart.x;
            const dy = pos.y - this.dragStart.y;
            
            this.draggedComponents.forEach(item => {
                const comp = this.state.getComponent(item.id);
                if (comp) {
                    comp.x = this.canvas.snapToGrid(item.startX + dx);
                    comp.y = this.canvas.snapToGrid(item.startY + dy);
                }
            });
            
            // Mark that we need to update wire routes
            this.wiresNeedUpdate = true;
        } else if (this.selectionBox) {
            // Update selection box
            this.selectionBox.endX = pos.x;
            this.selectionBox.endY = pos.y;
            
            // Select components within box
            this.selectComponentsInBox();
        } else {
            // Update cursor based on what's under the mouse
            this.updateCursor(pos);
        }
    }

    onMouseUp(e) {
        const pos = this.canvas.screenToCanvas(e.clientX, e.clientY);
        
        // 🔌 WIRE DRAWING MODE - Complete wire connection
        if (this.isDrawingWire && this.wireStartTerminal) {
            const endTerminal = this.getTerminalAtPoint(pos.x, pos.y);
            
            if (endTerminal && endTerminal.componentId !== this.wireStartTerminal.componentId) {
                // Create wire connection!
                this.createWire(this.wireStartTerminal, endTerminal);
            }
            
            // Reset wire drawing state
            this.isDrawingWire = false;
            this.wireStartTerminal = null;
            this.wirePreviewRoute = null;
            return false;
        }
        
        if (this.isDragging || this.isResizing || this.isRotating) {
            this.state.saveState();
        }
        
        // Reset flags
        const wasDragging = this.isDragging;
        this.isDragging = false;
        this.isResizing = false;
        this.isRotating = false;
        this.dragStart = null;
        this.draggedComponents = [];
        this.selectionBox = null;
        this.activeHandle = null;
        this.originalComponent = null;
        this.rotationCenter = null;
        this.originalRotation = 0;
        
        // Return flag indicating if wires need update
        return wasDragging && this.wiresNeedUpdate;
    }

    rotateComponent(pos) {
        if (!this.rotationCenter || this.state.selectedComponents.length !== 1) return;
        
        const comp = this.state.getComponent(this.state.selectedComponents[0]);
        if (!comp) return;
        
        const angle = Math.atan2(
            pos.y - this.rotationCenter.y,
            pos.x - this.rotationCenter.x
        ) * 180 / Math.PI;
        
        // Snap to 90 degree increments
        comp.rotation = Math.round(angle / 90) * 90;
    }

    resizeComponent(pos) {
        if (!this.activeHandle || this.state.selectedComponents.length !== 1) return;
        
        const comp = this.state.getComponent(this.state.selectedComponents[0]);
        if (!comp || !this.originalComponent) return;
        
        const dx = pos.x - this.dragStart.x;
        const dy = pos.y - this.dragStart.y;
        
        // Calculate new dimensions based on handle
        switch (this.activeHandle) {
            case 'tl':
                comp.x = this.originalComponent.x + dx;
                comp.y = this.originalComponent.y + dy;
                comp.w = Math.max(40, this.originalComponent.w - dx);
                comp.h = Math.max(30, this.originalComponent.h - dy);
                break;
            case 'tr':
                comp.y = this.originalComponent.y + dy;
                comp.w = Math.max(40, this.originalComponent.w + dx);
                comp.h = Math.max(30, this.originalComponent.h - dy);
                break;
            case 'bl':
                comp.x = this.originalComponent.x + dx;
                comp.w = Math.max(40, this.originalComponent.w - dx);
                comp.h = Math.max(30, this.originalComponent.h + dy);
                break;
            case 'br':
                comp.w = Math.max(40, this.originalComponent.w + dx);
                comp.h = Math.max(30, this.originalComponent.h + dy);
                break;
        }
    }

    getHandleAtPoint(comp, x, y) {
        const hs = this.handleSize;
        const handles = {
            'tl': { x: comp.x - hs / 2, y: comp.y - hs / 2 },
            'tr': { x: comp.x + comp.w - hs / 2, y: comp.y - hs / 2 },
            'bl': { x: comp.x - hs / 2, y: comp.y + comp.h - hs / 2 },
            'br': { x: comp.x + comp.w - hs / 2, y: comp.y + comp.h - hs / 2 },
            'rotate': { x: comp.x + comp.w / 2 - hs / 2, y: comp.y - 25 - hs / 2 }
        };
        
        for (const [name, handle] of Object.entries(handles)) {
            if (Utils.isPointInRect(x, y, handle.x, handle.y, hs, hs)) {
                return name;
            }
        }
        return null;
    }

    getComponentAtPoint(x, y) {
        for (let i = this.state.components.length - 1; i >= 0; i--) {
            const comp = this.state.components[i];
            if (Utils.isPointInRect(x, y, comp.x, comp.y, comp.w, comp.h)) {
                return comp;
            }
        }
        return null;
    }

    getWireAtPoint(x, y) {
        for (let i = this.state.wires.length - 1; i >= 0; i--) {
            const wire = this.state.wires[i];
            
            // Get terminal positions dynamically
            const fromComp = this.state.components.find(c => c.id === wire.from.componentId);
            const toComp = this.state.components.find(c => c.id === wire.to.componentId);
            
            if (!fromComp || !toComp) continue;
            
            const fromTerminal = this.getTerminalPosition(fromComp, wire.from.terminalIndex);
            const toTerminal = this.getTerminalPosition(toComp, wire.to.terminalIndex);
            
            if (!fromTerminal || !toTerminal) continue;
            
            // Check route if available
            if (wire.route && wire.route.length > 0) {
                // Update terminal positions in route
                wire.route[0] = { x: fromTerminal.x, y: fromTerminal.y };
                wire.route[wire.route.length - 1] = { x: toTerminal.x, y: toTerminal.y };
                
                // Check each segment
                for (let j = 0; j < wire.route.length - 1; j++) {
                    const p1 = wire.route[j];
                    const p2 = wire.route[j + 1];
                    if (Utils.isPointNearLineSegment(x, y, p1.x, p1.y, p2.x, p2.y, 5)) {
                        return wire;
                    }
                }
            } else {
                // Simple straight wire
                if (Utils.isPointNearLineSegment(x, y, fromTerminal.x, fromTerminal.y, toTerminal.x, toTerminal.y, 5)) {
                    return wire;
                }
            }
        }
        return null;
    }

    getTerminalPosition(component, terminalIndex) {
        if (!component.terminals || !component.terminals[terminalIndex]) return null;
        
        const terminal = component.terminals[terminalIndex];
        return {
            x: component.x + terminal.x,
            y: component.y + terminal.y
        };
    }

    selectComponentsInBox() {
        if (!this.selectionBox) return;
        
        const minX = Math.min(this.selectionBox.startX, this.selectionBox.endX);
        const maxX = Math.max(this.selectionBox.startX, this.selectionBox.endX);
        const minY = Math.min(this.selectionBox.startY, this.selectionBox.endY);
        const maxY = Math.max(this.selectionBox.startY, this.selectionBox.endY);
        
        this.state.components.forEach(comp => {
            const inBox = comp.x + comp.w >= minX && comp.x <= maxX &&
                          comp.y + comp.h >= minY && comp.y <= maxY;
            
            if (inBox) {
                this.state.selectComponent(comp.id, true);
            }
        });
    }

    updateCursor(pos) {
        // 🔌 Check for terminal first - show crosshair cursor
        const terminal = this.getTerminalAtPoint(pos.x, pos.y);
        if (terminal) {
            this.canvas.canvas.style.cursor = 'crosshair';
            return;
        }
        
        if (this.state.selectedComponents.length === 1) {
            const comp = this.state.getComponent(this.state.selectedComponents[0]);
            if (comp) {
                const handle = this.getHandleAtPoint(comp, pos.x, pos.y);
                if (handle === 'rotate') {
                    this.canvas.canvas.style.cursor = 'crosshair';
                    return;
                } else if (handle) {
                    const cursors = {
                        'tl': 'nwse-resize',
                        'tr': 'nesw-resize',
                        'bl': 'nesw-resize',
                        'br': 'nwse-resize'
                    };
                    this.canvas.canvas.style.cursor = cursors[handle] || 'default';
                    return;
                }
            }
        }
        
        const comp = this.getComponentAtPoint(pos.x, pos.y);
        this.canvas.canvas.style.cursor = comp ? 'move' : 'default';
    }

    renderSelectionBox(ctx) {
        if (!this.selectionBox) return;
        
        const minX = Math.min(this.selectionBox.startX, this.selectionBox.endX);
        const maxX = Math.max(this.selectionBox.startX, this.selectionBox.endX);
        const minY = Math.min(this.selectionBox.startY, this.selectionBox.endY);
        const maxY = Math.max(this.selectionBox.startY, this.selectionBox.endY);
        
        ctx.save();
        ctx.strokeStyle = '#2196F3';
        ctx.fillStyle = 'rgba(33, 150, 243, 0.1)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.fillRect(minX, minY, maxX - minX, maxY - minY);
        ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
        ctx.restore();
    }
    
    // 🔌 Render wire preview while drawing
    renderWirePreview(ctx) {
        if (!this.isDrawingWire || !this.wirePreviewRoute) return;
        
        ctx.save();
        ctx.strokeStyle = '#FFC107';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        
        ctx.beginPath();
        for (let i = 0; i < this.wirePreviewRoute.length; i++) {
            const point = this.wirePreviewRoute[i];
            if (i === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        }
        ctx.stroke();
        
        // Draw start terminal indicator
        if (this.wireStartTerminal) {
            ctx.fillStyle = '#4CAF50';
            ctx.beginPath();
            ctx.arc(this.wireStartTerminal.x, this.wireStartTerminal.y, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }

    renderHandles(ctx) {
        if (this.state.selectedComponents.length !== 1) return;
        
        const comp = this.state.getComponent(this.state.selectedComponents[0]);
        if (!comp) return;
        
        const hs = this.handleSize;
        ctx.save();
        ctx.fillStyle = '#2196F3';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        
        // Corner handles
        const corners = [
            { x: comp.x, y: comp.y },
            { x: comp.x + comp.w, y: comp.y },
            { x: comp.x, y: comp.y + comp.h },
            { x: comp.x + comp.w, y: comp.y + comp.h }
        ];
        
        corners.forEach(corner => {
            ctx.fillRect(corner.x - hs / 2, corner.y - hs / 2, hs, hs);
            ctx.strokeRect(corner.x - hs / 2, corner.y - hs / 2, hs, hs);
        });
        
        // Rotation handle
        const rotateY = comp.y - 25;
        ctx.beginPath();
        ctx.arc(comp.x + comp.w / 2, rotateY, hs / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Line to rotation handle
        ctx.beginPath();
        ctx.setLineDash([2, 2]);
        ctx.strokeStyle = '#2196F3';
        ctx.lineWidth = 1;
        ctx.moveTo(comp.x + comp.w / 2, comp.y);
        ctx.lineTo(comp.x + comp.w / 2, rotateY);
        ctx.stroke();
        
        ctx.restore();
    }
    
    // 🔌 AUTOMATIC WIRE CONNECTION METHODS
    
    /**
     * Get terminal at specific point
     */
    getTerminalAtPoint(x, y) {
        const threshold = 10;
        
        for (const comp of this.state.components) {
            if (!comp.terminals) continue;
            
            for (let i = 0; i < comp.terminals.length; i++) {
                const terminal = comp.terminals[i];
                let termX, termY;
                
                // Handle rotation
                if (comp.rotation && comp.rotation !== 0) {
                    const angle = comp.rotation * Math.PI / 180;
                    const cx = comp.w / 2;
                    const cy = comp.h / 2;
                    const tx = terminal.x - cx;
                    const ty = terminal.y - cy;
                    termX = comp.x + (tx * Math.cos(angle) - ty * Math.sin(angle)) + cx;
                    termY = comp.y + (tx * Math.sin(angle) + ty * Math.cos(angle)) + cy;
                } else {
                    termX = comp.x + terminal.x;
                    termY = comp.y + terminal.y;
                }
                
                const dist = Math.sqrt((x - termX) ** 2 + (y - termY) ** 2);
                if (dist < threshold) {
                    return {
                        componentId: comp.id,
                        terminalIndex: i,
                        x: termX,
                        y: termY
                    };
                }
            }
        }
        
        return null;
    }
    
    /**
     * Create wire between two terminals
     */
    createWire(startTerminal, endTerminal) {
        const fromComp = this.state.getComponent(startTerminal.componentId);
        const toComp = this.state.getComponent(endTerminal.componentId);
        
        if (!fromComp || !toComp) {
            console.error('Component not found');
            return;
        }
        
        // Check if wire already exists
        const wireExists = this.state.wires.some(w => 
            (w.from.componentId === startTerminal.componentId && 
             w.from.terminalIndex === startTerminal.terminalIndex &&
             w.to.componentId === endTerminal.componentId && 
             w.to.terminalIndex === endTerminal.terminalIndex) ||
            (w.to.componentId === startTerminal.componentId && 
             w.to.terminalIndex === startTerminal.terminalIndex &&
             w.from.componentId === endTerminal.componentId && 
             w.from.terminalIndex === endTerminal.terminalIndex)
        );
        
        if (wireExists) {
            this.showFeedback('⚠️ Wire already exists');
            return;
        }
        
        // Rebuild obstacle map
        this.wireRouter.buildObstacleMap();
        
        // Calculate route - USE SIMPLE A* ONLY (no accessibility routing)
        const route = this.wireRouter.calculateRoute(
            { x: startTerminal.x, y: startTerminal.y },
            { x: endTerminal.x, y: endTerminal.y },
            { excludeComponentIds: [fromComp.id, toComp.id] }
        );
        
        // ⚡ VALIDATE ROUTE (professional standards)
        const validation = this.wireRouter.validateWireRoute(route, fromComp.id, toComp.id);
        
        if (!validation.valid) {
            // Log to debug window for detailed information
            console.warn('⚠️ Wire validation warning (SelectionTool):', validation.issues);
            if (window.simulationLog) {
                window.simulationLog.show();
                window.simulationLog.addLog('Wire Validation Warning (Click-to-Connect)', 'warning');
                validation.issues.forEach(issue => {
                    window.simulationLog.addLog('  • ' + issue, 'warning');
                });
                window.simulationLog.addLog('Connection allowed for testing - please review', 'info');
            }
            this.showFeedback('⚠️ Wire has validation issues - check debug log');
            // ALLOW connection but warn user
        }
        
        // Create wire
        const wire = {
            id: this.state.generateId('wire'),
            from: {
                componentId: startTerminal.componentId,
                terminalIndex: startTerminal.terminalIndex
            },
            to: {
                componentId: endTerminal.componentId,
                terminalIndex: endTerminal.terminalIndex
            },
            route: route,
            gauge: '14AWG',
            material: 'copper'
        };
        
        this.state.addWire(wire);
        this.state.saveState();
        this.showFeedback('✅ Wire connected successfully');
    }
    
    /**
     * Show user feedback
     */
    showFeedback(message) {
        // Create feedback element if it doesn't exist
        let feedback = document.getElementById('wire-feedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.id = 'wire-feedback';
            feedback.style.cssText = `
                position: fixed;
                top: 80px;
                right: 20px;
                padding: 12px 20px;
                border-radius: 8px;
                font-size: 14px;
                font-weight: 500;
                z-index: 10000;
                animation: slideDown 0.3s ease-out;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            `;
            document.body.appendChild(feedback);
        }
        
        // Set message and style based on content
        feedback.textContent = message;
        
        if (message.includes('✅')) {
            feedback.style.background = '#4CAF50';
            feedback.style.color = 'white';
        } else if (message.includes('⚠️')) {
            feedback.style.background = '#FF9800';
            feedback.style.color = 'white';
        } else if (message.includes('🚫')) {
            feedback.style.background = '#f44336';
            feedback.style.color = 'white';
        } else {
            feedback.style.background = '#2196F3';
            feedback.style.color = 'white';
        }
        
        feedback.style.display = 'block';
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            feedback.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => {
                feedback.style.display = 'none';
            }, 300);
        }, 3000);
    }
}

