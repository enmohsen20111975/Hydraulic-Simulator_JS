/**
 * Component Animator
 * Handles visual animations for all hydraulic components during simulation
 */

export class ComponentAnimator {
    constructor() {
        this.animationStates = new Map(); // componentId -> animation state
        this.lastUpdate = Date.now();
    }

    /**
     * Initialize animation state for a component
     */
    initComponent(componentId, componentType) {
        if (!this.animationStates.has(componentId)) {
            this.animationStates.set(componentId, {
                type: componentType,
                rotation: 0,           // For pumps, motors
                position: 0,           // For cylinders (0-1)
                flowPhase: 0,          // For flow visualization (0-2π)
                valvePosition: 0,      // For valve position (0-1)
                pressureWave: 0,       // For pressure visualization
                isActive: false,
                speed: 1.0,            // Animation speed multiplier
                direction: 1           // 1 or -1 for direction
            });
        }
    }

    /**
     * Update animation states based on simulation results
     */
    update(deltaTime, simulationResults) {
        const now = Date.now();
        const dt = (now - this.lastUpdate) / 1000; // Convert to seconds
        this.lastUpdate = now;

        for (const [componentId, state] of this.animationStates) {
            if (!state.isActive) continue;

            switch (state.type) {
                case 'PUMP':
                case 'PUMP_FIXED':
                case 'PUMP_VARIABLE':
                    // Rotate pump shaft
                    state.rotation += dt * state.speed * 4 * state.direction;
                    state.rotation %= (Math.PI * 2);
                    state.flowPhase += dt * state.speed * 6;
                    state.flowPhase %= (Math.PI * 2);
                    break;

                case 'MOTOR':
                case 'HYDRAULIC_MOTOR':
                case 'MOTOR_FIXED':
                case 'MOTOR_VARIABLE':
                    // Rotate motor shaft
                    state.rotation += dt * state.speed * 3 * state.direction;
                    state.rotation %= (Math.PI * 2);
                    break;

                case 'CYLINDER':
                case 'SINGLE_ACTING_CYLINDER':
                case 'DOUBLE_ACTING_CYLINDER':
                    // Extend/retract cylinder
                    state.position += dt * state.speed * 0.2 * state.direction;
                    state.position = Math.max(0, Math.min(1, state.position));
                    // Reverse direction at limits
                    if (state.position >= 1 && state.direction > 0) {
                        state.direction = -1;
                    } else if (state.position <= 0 && state.direction < 0) {
                        state.direction = 1;
                    }
                    break;

                case 'VALVE':
                case 'DIRECTIONAL_VALVE':
                case 'PRESSURE_RELIEF':
                case 'CHECK_VALVE':
                case 'THROTTLE_VALVE':
                case 'FLOW_CONTROL':
                    // Animate valve position
                    state.valvePosition += dt * state.speed * 0.5 * state.direction;
                    state.valvePosition = Math.max(0, Math.min(1, state.valvePosition));
                    break;

                case 'ACCUMULATOR':
                case 'ACCUMULATOR_PISTON':
                case 'ACCUMULATOR_BLADDER':
                    // Pulsating pressure indicator
                    state.pressureWave += dt * state.speed * 3;
                    state.pressureWave %= (Math.PI * 2);
                    break;
            }
        }
    }

    /**
     * Start animation for a component
     */
    start(componentId, speed = 1.0) {
        const state = this.animationStates.get(componentId);
        if (state) {
            state.isActive = true;
            state.speed = speed;
        }
    }

    /**
     * Stop animation for a component
     */
    stop(componentId) {
        const state = this.animationStates.get(componentId);
        if (state) {
            state.isActive = false;
        }
    }

    /**
     * Stop all animations
     */
    stopAll() {
        for (const state of this.animationStates.values()) {
            state.isActive = false;
        }
    }

    /**
     * Start all animations
     */
    startAll(speed = 1.0) {
        for (const state of this.animationStates.values()) {
            state.isActive = true;
            state.speed = speed;
        }
    }

    /**
     * Set component direction (for motors, pumps)
     */
    setDirection(componentId, direction) {
        const state = this.animationStates.get(componentId);
        if (state) {
            state.direction = direction;
        }
    }

    /**
     * Get animation state for a component
     */
    getState(componentId) {
        return this.animationStates.get(componentId);
    }

    /**
     * Render pump animation
     */
    renderPump(ctx, component, state) {
        const x = component.x + component.width / 2;
        const y = component.y + component.height / 2;
        const size = Math.min(component.width, component.height);

        ctx.save();
        ctx.translate(x, y);

        // Rotating shaft indicator
        ctx.rotate(state.rotation);
        ctx.strokeStyle = '#2196F3';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-size * 0.15, 0);
        ctx.lineTo(size * 0.15, 0);
        ctx.moveTo(0, -size * 0.15);
        ctx.lineTo(0, size * 0.15);
        ctx.stroke();

        ctx.restore();

        // Flow particles
        if (state.isActive) {
            this.renderFlowParticles(ctx, component, state);
        }
    }

    /**
     * Render motor animation
     */
    renderMotor(ctx, component, state) {
        const x = component.x + component.width / 2;
        const y = component.y + component.height / 2;
        const size = Math.min(component.width, component.height);

        ctx.save();
        ctx.translate(x, y);

        // Rotating shaft
        ctx.rotate(state.rotation);
        ctx.strokeStyle = '#FF9800';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-size * 0.2, 0);
        ctx.lineTo(size * 0.2, 0);
        ctx.stroke();

        // Draw rotation indicator arc
        ctx.strokeStyle = state.direction > 0 ? '#4CAF50' : '#F44336';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.25, -Math.PI / 4, Math.PI / 4);
        ctx.stroke();

        ctx.restore();
    }

    /**
     * Render cylinder animation
     */
    renderCylinder(ctx, component, state) {
        const x = component.x;
        const y = component.y + component.height / 2;
        const width = component.width;
        const height = component.height * 0.3;

        ctx.save();

        // Piston rod extending/retracting
        const rodExtension = state.position * width * 0.6;
        
        ctx.strokeStyle = '#607D8B';
        ctx.lineWidth = height * 0.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x + width * 0.7, y);
        ctx.lineTo(x + width * 0.7 + rodExtension, y);
        ctx.stroke();

        // Piston position indicator
        ctx.fillStyle = state.direction > 0 ? '#4CAF50' : '#F44336';
        ctx.beginPath();
        ctx.arc(x + width * 0.7, y, height * 0.6, 0, Math.PI * 2);
        ctx.fill();

        // Position text
        ctx.fillStyle = '#333';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${(state.position * 100).toFixed(0)}%`, x + width / 2, y + height + 8);

        ctx.restore();
    }

    /**
     * Render valve animation
     */
    renderValve(ctx, component, state) {
        const x = component.x + component.width / 2;
        const y = component.y + component.height / 2;
        const size = Math.min(component.width, component.height);

        ctx.save();
        ctx.translate(x, y);

        // Valve spool position indicator
        const spoolY = (state.valvePosition - 0.5) * size * 0.4;
        
        ctx.fillStyle = state.valvePosition > 0.5 ? '#4CAF50' : state.valvePosition < 0.5 ? '#F44336' : '#FFC107';
        ctx.beginPath();
        ctx.rect(-size * 0.15, spoolY - 3, size * 0.3, 6);
        ctx.fill();

        // Flow direction arrows
        if (state.isActive && Math.abs(state.valvePosition - 0.5) > 0.1) {
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 2;
            ctx.beginPath();
            if (state.valvePosition > 0.5) {
                ctx.moveTo(-size * 0.25, 0);
                ctx.lineTo(size * 0.25, 0);
                // Arrow head
                ctx.lineTo(size * 0.2, -5);
                ctx.moveTo(size * 0.25, 0);
                ctx.lineTo(size * 0.2, 5);
            } else {
                ctx.moveTo(size * 0.25, 0);
                ctx.lineTo(-size * 0.25, 0);
                // Arrow head
                ctx.lineTo(-size * 0.2, -5);
                ctx.moveTo(-size * 0.25, 0);
                ctx.lineTo(-size * 0.2, 5);
            }
            ctx.stroke();
        }

        ctx.restore();
    }

    /**
     * Render accumulator animation (pressure pulsing)
     */
    renderAccumulator(ctx, component, state) {
        const x = component.x + component.width / 2;
        const y = component.y + component.height / 2;
        const size = Math.min(component.width, component.height);

        ctx.save();
        ctx.translate(x, y);

        // Pulsating pressure indicator
        const pulseIntensity = (Math.sin(state.pressureWave) + 1) / 2; // 0 to 1
        const glowRadius = size * 0.3 * (0.8 + pulseIntensity * 0.2);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, glowRadius);
        gradient.addColorStop(0, `rgba(33, 150, 243, ${0.3 * pulseIntensity})`);
        gradient.addColorStop(1, 'rgba(33, 150, 243, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    /**
     * Render flow particles for active components
     */
    renderFlowParticles(ctx, component, state) {
        if (!state.isActive) return;

        const x = component.x + component.width;
        const y = component.y + component.height / 2;

        // Create flow particles
        const particleCount = 3;
        for (let i = 0; i < particleCount; i++) {
            const offset = (state.flowPhase + (i * Math.PI * 2) / particleCount) % (Math.PI * 2);
            const particleX = x + (offset / (Math.PI * 2)) * 30;
            const particleY = y + Math.sin(offset * 2) * 3;
            const alpha = 1 - (offset / (Math.PI * 2));

            ctx.fillStyle = `rgba(33, 150, 243, ${alpha * 0.6})`;
            ctx.beginPath();
            ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    /**
     * Render all component animations
     */
    render(ctx, components) {
        for (const component of components) {
            const state = this.animationStates.get(component.id);
            if (!state) continue;

            switch (state.type) {
                case 'PUMP':
                case 'PUMP_FIXED':
                case 'PUMP_VARIABLE':
                    this.renderPump(ctx, component, state);
                    break;

                case 'MOTOR':
                case 'HYDRAULIC_MOTOR':
                case 'MOTOR_FIXED':
                case 'MOTOR_VARIABLE':
                    this.renderMotor(ctx, component, state);
                    break;

                case 'CYLINDER':
                case 'SINGLE_ACTING_CYLINDER':
                case 'DOUBLE_ACTING_CYLINDER':
                    this.renderCylinder(ctx, component, state);
                    break;

                case 'VALVE':
                case 'DIRECTIONAL_VALVE':
                case 'PRESSURE_RELIEF':
                case 'CHECK_VALVE':
                case 'THROTTLE_VALVE':
                case 'FLOW_CONTROL':
                    this.renderValve(ctx, component, state);
                    break;

                case 'ACCUMULATOR':
                case 'ACCUMULATOR_PISTON':
                case 'ACCUMULATOR_BLADDER':
                    this.renderAccumulator(ctx, component, state);
                    break;
            }
        }
    }

    /**
     * Reset all animations
     */
    reset() {
        for (const state of this.animationStates.values()) {
            state.rotation = 0;
            state.position = 0;
            state.flowPhase = 0;
            state.valvePosition = 0;
            state.pressureWave = 0;
            state.isActive = false;
            state.direction = 1;
        }
    }

    /**
     * Update animation based on flow rate (for pumps and motors)
     */
    updateFromFlowRate(componentId, flowRate) {
        const state = this.animationStates.get(componentId);
        if (state && (state.type.includes('PUMP') || state.type.includes('MOTOR'))) {
            // Convert flow rate to animation speed
            state.speed = Math.max(0.1, Math.min(5, flowRate / 50)); // Normalized
        }
    }

    /**
     * Update cylinder position from pressure
     */
    updateCylinderFromPressure(componentId, pressure) {
        const state = this.animationStates.get(componentId);
        if (state && state.type.includes('CYLINDER')) {
            // Higher pressure = faster movement
            state.speed = Math.max(0.1, Math.min(3, pressure / 100));
        }
    }
}
