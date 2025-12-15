/**
 * Wire Editor Module
 * Provides interactive wire editing capabilities
 */

export class WireEditor {
    constructor(state, wireRouter) {
        this.state = state;
        this.wireRouter = wireRouter;
        this.selectedWire = null;
        this.selectedSegment = null;
        this.selectedWaypoint = null;
        this.isDragging = false;
        this.dragStart = null;
        this.waypointRadius = 6;
        this.segmentHitDistance = 8;
    }

    onMouseDown(e, pos) {
        const waypoint = this.getWaypointAtPoint(pos);
        if (waypoint) {
            this.selectedWaypoint = waypoint;
            this.isDragging = true;
            this.dragStart = pos;
            return true;
        }

        const segment = this.getSegmentAtPoint(pos);
        if (segment) {
            this.selectedSegment = segment;
            this.selectedWire = this.state.wires.find(w => w.id === segment.wireId);
            this.isDragging = true;
            this.dragStart = pos;
            return true;
        }

        return false;
    }

    onMouseMove(e, pos) {
        if (!this.isDragging) return false;

        const dx = pos.x - this.dragStart.x;
        const dy = pos.y - this.dragStart.y;

        if (this.selectedWaypoint) {
            this.dragWaypoint(this.selectedWaypoint, dx, dy);
        } else if (this.selectedSegment) {
            this.dragSegment(this.selectedSegment, dx, dy);
        }

        this.dragStart = pos;
        return true;
    }

    onMouseUp(e, pos) {
        if (!this.isDragging) return false;

        this.isDragging = false;
        this.dragStart = null;

        if (this.selectedWire) {
            this.finalizeWireEdit(this.selectedWire);
        }

        return true;
    }

    getWaypointAtPoint(pos) {
        for (const wire of this.state.wires) {
            if (!wire.route) continue;

            for (let i = 1; i < wire.route.length - 1; i++) {
                const waypoint = wire.route[i];
                const distance = Math.sqrt(
                    Math.pow(pos.x - waypoint.x, 2) + 
                    Math.pow(pos.y - waypoint.y, 2)
                );

                if (distance <= this.waypointRadius) {
                    return {
                        wireId: wire.id,
                        index: i,
                        point: waypoint
                    };
                }
            }
        }

        return null;
    }

    getSegmentAtPoint(pos) {
        for (const wire of this.state.wires) {
            if (!wire.route) continue;

            for (let i = 0; i < wire.route.length - 1; i++) {
                const start = wire.route[i];
                const end = wire.route[i + 1];

                const distance = this.pointToSegmentDistance(pos, start, end);

                if (distance <= this.segmentHitDistance) {
                    return {
                        wireId: wire.id,
                        index: i,
                        start: start,
                        end: end
                    };
                }
            }
        }

        return null;
    }

    pointToSegmentDistance(point, segStart, segEnd) {
        const A = point.x - segStart.x;
        const B = point.y - segStart.y;
        const C = segEnd.x - segStart.x;
        const D = segEnd.y - segStart.y;

        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        let param = -1;

        if (lenSq !== 0) {
            param = dot / lenSq;
        }

        let xx, yy;

        if (param < 0) {
            xx = segStart.x;
            yy = segStart.y;
        } else if (param > 1) {
            xx = segEnd.x;
            yy = segEnd.y;
        } else {
            xx = segStart.x + param * C;
            yy = segStart.y + param * D;
        }

        const dx = point.x - xx;
        const dy = point.y - yy;

        return Math.sqrt(dx * dx + dy * dy);
    }

    dragWaypoint(waypoint, dx, dy) {
        const wire = this.state.wires.find(w => w.id === waypoint.wireId);
        if (!wire || !wire.route) return;

        const point = wire.route[waypoint.index];
        const prevPoint = wire.route[waypoint.index - 1];
        const nextPoint = wire.route[waypoint.index + 1];

        const prevIsHorizontal = prevPoint.y === point.y;
        const nextIsHorizontal = point.y === nextPoint.y;

        if (prevIsHorizontal && !nextIsHorizontal) {
            point.y += dy;
            point.y = Math.round(point.y / this.wireRouter.settings.gridSize) * 
                      this.wireRouter.settings.gridSize;
        } else if (!prevIsHorizontal && nextIsHorizontal) {
            point.x += dx;
            point.x = Math.round(point.x / this.wireRouter.settings.gridSize) * 
                      this.wireRouter.settings.gridSize;
        } else {
            point.x += dx;
            point.y += dy;
            point.x = Math.round(point.x / this.wireRouter.settings.gridSize) * 
                      this.wireRouter.settings.gridSize;
            point.y = Math.round(point.y / this.wireRouter.settings.gridSize) * 
                      this.wireRouter.settings.gridSize;
        }

        wire.customRoute = true;
    }

    dragSegment(segment, dx, dy) {
        const wire = this.state.wires.find(w => w.id === segment.wireId);
        if (!wire || !wire.route) return;

        const isHorizontal = segment.start.y === segment.end.y;

        if (isHorizontal) {
            const newY = segment.start.y + dy;
            const gridY = Math.round(newY / this.wireRouter.settings.gridSize) * 
                          this.wireRouter.settings.gridSize;

            segment.start.y = gridY;
            segment.end.y = gridY;
        } else {
            const newX = segment.start.x + dx;
            const gridX = Math.round(newX / this.wireRouter.settings.gridSize) * 
                          this.wireRouter.settings.gridSize;

            segment.start.x = gridX;
            segment.end.x = gridX;
        }

        wire.customRoute = true;
    }

    finalizeWireEdit(wire) {
        if (!wire.route || wire.route.length < 2) return;

        wire.route = this.wireRouter.optimizeRoute(wire.route);
        this.validateRoute(wire);
    }

    validateRoute(wire) {
        if (!wire.route || wire.route.length < 2) return false;

        for (let i = 0; i < wire.route.length - 1; i++) {
            const start = wire.route[i];
            const end = wire.route[i + 1];

            const isOrthogonal = (start.x === end.x) || (start.y === end.y);
            
            if (!isOrthogonal) {
                console.warn(`Non-orthogonal segment in wire ${wire.id}`);
                return false;
            }
        }

        return true;
    }

    render(ctx) {
        if (this.selectedWire && this.selectedWire.route) {
            this.renderWaypoints(ctx, this.selectedWire);
        }

        if (this.selectedSegment && !this.isDragging) {
            this.renderSegmentHighlight(ctx, this.selectedSegment);
        }
    }

    renderWaypoints(ctx, wire) {
        ctx.save();

        wire.route.forEach((point, i) => {
            if (i === 0 || i === wire.route.length - 1) return;

            ctx.fillStyle = '#6366f1';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.arc(point.x, point.y, this.waypointRadius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            if (this.selectedWaypoint && 
                this.selectedWaypoint.wireId === wire.id && 
                this.selectedWaypoint.index === i) {
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.arc(point.x, point.y, this.waypointRadius + 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        ctx.restore();
    }

    renderSegmentHighlight(ctx, segment) {
        ctx.save();
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 5;
        ctx.globalAlpha = 0.3;

        ctx.beginPath();
        ctx.moveTo(segment.start.x, segment.start.y);
        ctx.lineTo(segment.end.x, segment.end.y);
        ctx.stroke();

        ctx.restore();
    }

    getCursor(pos) {
        if (this.getWaypointAtPoint(pos)) {
            return 'move';
        }

        if (this.getSegmentAtPoint(pos)) {
            return 'pointer';
        }

        return 'default';
    }
}
