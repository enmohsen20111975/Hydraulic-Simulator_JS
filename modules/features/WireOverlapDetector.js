/**
 * Wire Overlap & Short Circuit Detector
 * Electrical Engineering: Detects dangerous wire crossings and overlaps
 */

export class WireOverlapDetector {
    constructor(state) {
        this.state = state;
        this.overlaps = [];
        this.shortCircuits = [];
    }

    /**
     * Detect all wire overlaps and potential short circuits
     * @returns {Object} Detection results with overlaps and short circuits
     */
    detectOverlaps() {
        this.overlaps = [];
        this.shortCircuits = [];

        const wires = this.state.wires;
        
        // Compare each pair of wires
        for (let i = 0; i < wires.length; i++) {
            for (let j = i + 1; j < wires.length; j++) {
                const wire1 = wires[i];
                const wire2 = wires[j];

                // Check if wires cross or overlap
                const intersections = this.findWireIntersections(wire1, wire2);
                
                if (intersections.length > 0) {
                    // Determine if this is just a crossing or an actual short circuit
                    const isShortCircuit = this.isShortCircuit(wire1, wire2, intersections);
                    
                    const overlapData = {
                        wire1Id: wire1.id,
                        wire2Id: wire2.id,
                        intersections: intersections,
                        isShortCircuit: isShortCircuit,
                        severity: isShortCircuit ? 'critical' : 'warning',
                        message: isShortCircuit 
                            ? `⚡ SHORT CIRCUIT: Wires ${this.getWireLabel(wire1)} and ${this.getWireLabel(wire2)} are overlapping!`
                            : `⚠️ Wire crossing: ${this.getWireLabel(wire1)} crosses ${this.getWireLabel(wire2)}`
                    };

                    this.overlaps.push(overlapData);

                    if (isShortCircuit) {
                        this.shortCircuits.push(overlapData);
                    }
                }
            }
        }

        return {
            overlaps: this.overlaps,
            shortCircuits: this.shortCircuits,
            hasIssues: this.overlaps.length > 0,
            hasCriticalIssues: this.shortCircuits.length > 0
        };
    }

    /**
     * Find intersection points between two wire routes
     */
    findWireIntersections(wire1, wire2) {
        const intersections = [];

        if (!wire1.route || !wire2.route) return intersections;

        // Check each segment of wire1 against each segment of wire2
        for (let i = 0; i < wire1.route.length - 1; i++) {
            const seg1Start = wire1.route[i];
            const seg1End = wire1.route[i + 1];

            for (let j = 0; j < wire2.route.length - 1; j++) {
                const seg2Start = wire2.route[j];
                const seg2End = wire2.route[j + 1];

                const intersection = this.lineSegmentIntersection(
                    seg1Start, seg1End,
                    seg2Start, seg2End
                );

                if (intersection) {
                    intersections.push({
                        point: intersection,
                        wire1Segment: { start: seg1Start, end: seg1End },
                        wire2Segment: { start: seg2Start, end: seg2End }
                    });
                }
            }
        }

        return intersections;
    }

    /**
     * Calculate intersection point of two line segments
     * Returns null if lines don't intersect
     */
    lineSegmentIntersection(p1, p2, p3, p4) {
        const x1 = p1.x, y1 = p1.y;
        const x2 = p2.x, y2 = p2.y;
        const x3 = p3.x, y3 = p3.y;
        const x4 = p4.x, y4 = p4.y;

        const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
        
        if (Math.abs(denom) < 0.01) {
            // Lines are parallel or coincident
            return this.checkParallelOverlap(p1, p2, p3, p4);
        }

        const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
        const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denom;

        // Check if intersection occurs within both line segments
        if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
            return {
                x: x1 + t * (x2 - x1),
                y: y1 + t * (y2 - y1)
            };
        }

        return null;
    }

    /**
     * Check if parallel/coincident lines overlap
     */
    checkParallelOverlap(p1, p2, p3, p4) {
        // Check if lines are on top of each other
        const distanceThreshold = 5; // pixels

        // Calculate distance from p3 to line p1-p2
        const dist1 = this.pointToLineDistance(p3, p1, p2);
        const dist2 = this.pointToLineDistance(p4, p1, p2);

        if (dist1 < distanceThreshold || dist2 < distanceThreshold) {
            // Lines are very close - check if they overlap along length
            const overlap = this.checkLengthwiseOverlap(p1, p2, p3, p4);
            if (overlap) {
                return { x: (p1.x + p3.x) / 2, y: (p1.y + p3.y) / 2, isParallel: true };
            }
        }

        return null;
    }

    /**
     * Calculate distance from point to line segment
     */
    pointToLineDistance(point, lineStart, lineEnd) {
        const A = point.x - lineStart.x;
        const B = point.y - lineStart.y;
        const C = lineEnd.x - lineStart.x;
        const D = lineEnd.y - lineStart.y;

        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        let param = -1;

        if (lenSq !== 0) param = dot / lenSq;

        let xx, yy;

        if (param < 0) {
            xx = lineStart.x;
            yy = lineStart.y;
        } else if (param > 1) {
            xx = lineEnd.x;
            yy = lineEnd.y;
        } else {
            xx = lineStart.x + param * C;
            yy = lineStart.y + param * D;
        }

        const dx = point.x - xx;
        const dy = point.y - yy;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Check if line segments overlap lengthwise
     */
    checkLengthwiseOverlap(p1, p2, p3, p4) {
        // Project all points onto a common axis
        const axis = this.normalizeVector({ x: p2.x - p1.x, y: p2.y - p1.y });
        
        const proj1 = this.projectPoint(p1, p1, axis);
        const proj2 = this.projectPoint(p2, p1, axis);
        const proj3 = this.projectPoint(p3, p1, axis);
        const proj4 = this.projectPoint(p4, p1, axis);

        const min1 = Math.min(proj1, proj2);
        const max1 = Math.max(proj1, proj2);
        const min2 = Math.min(proj3, proj4);
        const max2 = Math.max(proj3, proj4);

        // Check if ranges overlap
        return max1 >= min2 && max2 >= min1;
    }

    normalizeVector(v) {
        const len = Math.sqrt(v.x * v.x + v.y * v.y);
        return len > 0 ? { x: v.x / len, y: v.y / len } : { x: 0, y: 0 };
    }

    projectPoint(point, origin, axis) {
        const dx = point.x - origin.x;
        const dy = point.y - origin.y;
        return dx * axis.x + dy * axis.y;
    }

    /**
     * Determine if wire crossing is a short circuit
     * Criteria:
     * - Wires at different voltages crossing
     * - Parallel wires running together for significant distance
     */
    isShortCircuit(wire1, wire2, intersections) {
        // If wires have different voltages and cross, it's a short circuit
        if (wire1.voltage !== null && wire2.voltage !== null && 
            Math.abs(wire1.voltage - wire2.voltage) > 0.1) {
            return true;
        }

        // If intersections include parallel overlaps, it's likely a short
        for (const intersection of intersections) {
            if (intersection.point.isParallel) {
                return true;
            }
        }

        // Multiple crossings indicate wires running too close
        if (intersections.length > 2) {
            return true;
        }

        return false;
    }

    /**
     * Get readable label for wire
     */
    getWireLabel(wire) {
        const fromComp = this.state.getComponent(wire.from.componentId);
        const toComp = this.state.getComponent(wire.to.componentId);
        
        const fromLabel = fromComp ? fromComp.label || fromComp.type : 'Unknown';
        const toLabel = toComp ? toComp.label || toComp.type : 'Unknown';
        
        return `${fromLabel} → ${toLabel}`;
    }

    /**
     * Highlight overlapping wires on canvas
     */
    highlightOverlaps(ctx) {
        if (this.overlaps.length === 0) return;

        ctx.save();

        this.overlaps.forEach(overlap => {
            overlap.intersections.forEach(intersection => {
                // Draw red circle at intersection point
                ctx.beginPath();
                ctx.arc(intersection.point.x, intersection.point.y, 8, 0, Math.PI * 2);
                ctx.fillStyle = overlap.isShortCircuit ? 'rgba(255, 0, 0, 0.7)' : 'rgba(255, 165, 0, 0.5)';
                ctx.fill();
                ctx.strokeStyle = overlap.isShortCircuit ? '#ff0000' : '#ff8800';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Draw warning symbol
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 12px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(overlap.isShortCircuit ? '⚡' : '⚠', intersection.point.x, intersection.point.y);
            });
        });

        ctx.restore();
    }

    /**
     * Get diagnostic report of all wire issues
     */
    getDiagnosticReport() {
        const results = this.detectOverlaps();

        const report = {
            summary: {
                totalWires: this.state.wires.length,
                overlaps: results.overlaps.length,
                shortCircuits: results.shortCircuits.length,
                status: results.hasCriticalIssues ? 'CRITICAL' : 
                        results.hasIssues ? 'WARNING' : 'OK'
            },
            issues: [],
            recommendations: []
        };

        // Add issues to report
        results.overlaps.forEach(overlap => {
            report.issues.push({
                type: overlap.isShortCircuit ? 'short_circuit' : 'wire_crossing',
                severity: overlap.severity,
                message: overlap.message,
                location: overlap.intersections[0].point
            });
        });

        // Add recommendations
        if (results.hasCriticalIssues) {
            report.recommendations.push('⚠️ DANGER: Short circuits detected! Reroute wires to prevent electrical hazards.');
            report.recommendations.push('• Separate wires by at least 10mm');
            report.recommendations.push('• Use wire bridges or insulated crossings');
            report.recommendations.push('• Check voltage levels on crossed wires');
        } else if (results.hasIssues) {
            report.recommendations.push('Consider using wire bridges at crossing points');
            report.recommendations.push('Follow IEC 60204-1 wiring standards for safe routing');
        }

        return report;
    }
}
