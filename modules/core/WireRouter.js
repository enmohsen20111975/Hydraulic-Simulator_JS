/**
 * Professional Wire Router Module for Electrical Circuit Simulator
 * Implements intelligent wire routing with A* pathfinding and obstacle avoidance
 */

export class WireRouter {
    constructor(state, settings = {}) {
        this.state = state;

        // Routing settings - PROFESSIONAL ELECTRICAL STANDARDS
        this.settings = {
            gridSize: settings.gridSize || 10,  // 10px grid for precise routing
            minSegmentLength: 20,                // Minimum wire segment length
            minWireSpacing: 15,                  // Minimum spacing between parallel wires
            componentClearance: 25,              // Reasonable clearance for components
            preferredDirection: 'horizontal-first', // Start horizontal, then vertical
            bendCost: 5,                         // Cost for 90° bends (prefer straight runs)
            wireCrossCost: 50,                  // High cost but allow if needed
            obstaclePenalty: 100,               // High cost for crossing components
            enableOptimization: true,            // Remove redundant waypoints
            maxIterations: 5000,                // Reasonable iteration limit
            // Signal integrity settings
            parallelRunLength: 50,              // Max length for parallel runs (prevent crosstalk)
            rightAngleOnly: true,               // Enforce 90° angles only
            avoidSharpBends: true,              // Prefer gradual routing over sharp corners
            ...settings
        };

        // Cache for routing results
        this.routeCache = new Map();
        this.gridBounds = { minX: -1000, minY: -1000, maxX: 5000, maxY: 5000 };
        this.obstacleMap = new Map(); // Spatial index for obstacles
        this.gridResolution = 10; // Resolution of the spatial grid

        // Track last direction for smooth routing
        this.lastDirection = null;
    }

    /**
     * Build the obstacle map for fast lookups
     * Includes components with clearance AND existing wires with spacing
     * Should be called when components or wires change
     */
    buildObstacleMap() {
        this.obstacleMap.clear();
        const compMargin = this.settings.componentClearance;
        const res = this.gridResolution;

        console.log(`[WireRouter] Building obstacle map for ${this.state.components.length} components`);

        // ONLY add components with clearance zones
        // Do NOT add existing wires - we'll use crossesWire() for wire-wire detection
        for (const comp of this.state.components) {
            // Get component dimensions - handle both 'w/h' and 'width/height'
            const compWidth = comp.w || comp.width || 80;
            const compHeight = comp.h || comp.height || 60;

            // Calculate grid cells covered by this component + clearance
            const startX = Math.floor((comp.x - compMargin) / res);
            const endX = Math.ceil((comp.x + compWidth + compMargin) / res);
            const startY = Math.floor((comp.y - compMargin) / res);
            const endY = Math.ceil((comp.y + compHeight + compMargin) / res);

            console.log(`[WireRouter] Component ${comp.id}: pos=(${comp.x},${comp.y}) size=(${compWidth}x${compHeight}) grid=(${startX},${startY})-(${endX},${endY})`);

            for (let x = startX; x <= endX; x++) {
                for (let y = startY; y <= endY; y++) {
                    const key = `${x},${y}`;
                    this.obstacleMap.set(key, true);
                }
            }
        }

        console.log(`[WireRouter] Obstacle map built with ${this.obstacleMap.size} grid cells`);
    }

    /**
     * Calculate optimal route between two terminals
     * SIMPLIFIED: Use smart orthogonal routing instead of broken A*
     */
    calculateRoute(startTerminal, endTerminal, options = {}) {
        const start = this.snapToGrid(startTerminal);
        const end = this.snapToGrid(endTerminal);

        // Set current route endpoints and excluded components for obstacle exclusion
        this.currentStart = start;
        this.currentEnd = end;
        this.excludedComponentIds = options.excludeComponentIds || [];

        // Rebuild obstacle map if needed
        if (this.obstacleMap.size === 0 && this.state.components.length > 0) {
            this.buildObstacleMap();
        }

        // Use smart orthogonal routing that actually works
        let route = this.smartOrthogonalRoute(start, end);

        // Only optimize if we have a valid route
        if (route && route.length > 2) {
            route = this.optimizeRoute(route);
        }

        return route;
    }

    /**
     * Smart orthogonal routing - Clean 90° angles avoiding obstacles
     * IMPROVED: Better path selection with obstacle avoidance
     */
    smartOrthogonalRoute(start, end) {
        // Snap to grid
        const sx = Math.round(start.x / this.settings.gridSize) * this.settings.gridSize;
        const sy = Math.round(start.y / this.settings.gridSize) * this.settings.gridSize;
        const ex = Math.round(end.x / this.settings.gridSize) * this.settings.gridSize;
        const ey = Math.round(end.y / this.settings.gridSize) * this.settings.gridSize;

        const dx = ex - sx;
        const dy = ey - sy;

        // Try multiple routing strategies and pick the best one
        const clearance = this.settings.componentClearance + 30;
        const candidates = [];

        // Strategy 1: Direct horizontal-first L-shape
        candidates.push([
            { x: sx, y: sy },
            { x: ex, y: sy },
            { x: ex, y: ey }
        ]);
        
        // Strategy 2: Direct vertical-first L-shape
        candidates.push([
            { x: sx, y: sy },
            { x: sx, y: ey },
            { x: ex, y: ey }
        ]);

        // Strategy 3: Horizontal Z-shape (offset routing)
        const midX = sx + dx / 2;
        candidates.push([
            { x: sx, y: sy },
            { x: midX, y: sy },
            { x: midX, y: ey },
            { x: ex, y: ey }
        ]);

        // Strategy 4: Vertical Z-shape (offset routing)
        const midY = sy + dy / 2;
        candidates.push([
            { x: sx, y: sy },
            { x: sx, y: midY },
            { x: ex, y: midY },
            { x: ex, y: ey }
        ]);

        // Strategy 5: Route above obstacles
        const aboveY = Math.min(sy, ey) - clearance;
        candidates.push([
            { x: sx, y: sy },
            { x: sx, y: aboveY },
            { x: ex, y: aboveY },
            { x: ex, y: ey }
        ]);

        // Strategy 6: Route below obstacles
        const belowY = Math.max(sy, ey) + clearance;
        candidates.push([
            { x: sx, y: sy },
            { x: sx, y: belowY },
            { x: ex, y: belowY },
            { x: ex, y: ey }
        ]);

        // Strategy 7: Route left of obstacles
        const leftX = Math.min(sx, ex) - clearance;
        candidates.push([
            { x: sx, y: sy },
            { x: leftX, y: sy },
            { x: leftX, y: ey },
            { x: ex, y: ey }
        ]);

        // Strategy 8: Route right of obstacles
        const rightX = Math.max(sx, ex) + clearance;
        candidates.push([
            { x: sx, y: sy },
            { x: rightX, y: sy },
            { x: rightX, y: ey },
            { x: ex, y: ey }
        ]);

        // Evaluate all candidates and pick the best one
        let bestRoute = null;
        let bestScore = Infinity;

        for (const route of candidates) {
            const crossesObstacle = this.pathCrossesObstacle(route);
            if (crossesObstacle) continue; // Skip paths that cross obstacles

            // Calculate route quality score (prefer shorter, simpler paths)
            let score = 0;
            
            // Add length penalty
            for (let i = 0; i < route.length - 1; i++) {
                score += Math.hypot(route[i+1].x - route[i].x, route[i+1].y - route[i].y);
            }
            
            // Add bend penalty (prefer fewer turns)
            score += (route.length - 2) * 50;
            
            // Prefer paths that stay within reasonable bounds
            for (const point of route) {
                if (point.x < 0 || point.x > 2000 || point.y < 0 || point.y > 1500) {
                    score += 1000; // Penalty for going out of bounds
                }
            }

            if (score < bestScore) {
                bestScore = score;
                bestRoute = route;
            }
        }

        // If we found a clear route, return it
        if (bestRoute) {
            return bestRoute;
        }

        // Fallback: simple direct path (last resort)
        return [
            { x: sx, y: sy },
            { x: ex, y: sy },
            { x: ex, y: ey }
        ];
    }

    /**
     * Check if a path crosses any obstacles
     */
    pathCrossesObstacle(path) {
        for (let i = 0; i < path.length - 1; i++) {
            const from = path[i];
            const to = path[i + 1];
            
            // Sample points along segment
            const steps = Math.max(
                Math.abs(to.x - from.x) / this.settings.gridSize,
                Math.abs(to.y - from.y) / this.settings.gridSize
            );
            
            for (let step = 0; step <= steps; step++) {
                const t = step / Math.max(steps, 1);
                const point = {
                    x: from.x + (to.x - from.x) * t,
                    y: from.y + (to.y - from.y) * t
                };
                
                // Skip checking near start/end points (allow terminals inside components)
                const distToStart = Math.hypot(point.x - path[0].x, point.y - path[0].y);
                const distToEnd = Math.hypot(point.x - path[path.length-1].x, point.y - path[path.length-1].y);
                if (distToStart < 20 || distToEnd < 20) continue;
                
                if (this.isObstacle(point)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * A* pathfinding for complex routing with obstacles
     */
    aStarRoute(start, end, options = {}) {
        console.log(`[WireRouter] A* routing from (${start.x},${start.y}) to (${end.x},${end.y})`);

        const openSet = [start];
        const closedSet = new Set();
        const cameFrom = new Map();
        const gScore = new Map();
        const fScore = new Map();

        // Store start and end points for obstacle exclusion
        this.currentStart = start;
        this.currentEnd = end;

        const startKey = this.pointKey(start);
        gScore.set(startKey, 0);
        fScore.set(startKey, this.heuristic(start, end));

        let iterations = 0;

        while (openSet.length > 0 && iterations < this.settings.maxIterations) {
            iterations++;

            openSet.sort((a, b) => {
                const fa = fScore.get(this.pointKey(a)) || Infinity;
                const fb = fScore.get(this.pointKey(b)) || Infinity;
                return fa - fb;
            });

            const current = openSet.shift();
            const currentKey = this.pointKey(current);

            if (this.pointsEqual(current, end)) {
                console.log(`[WireRouter] A* found path in ${iterations} iterations`);
                return this.reconstructPath(cameFrom, current);
            }

            closedSet.add(currentKey);

            const neighbors = this.getOrthogonalNeighbors(current);

            for (const neighbor of neighbors) {
                const neighborKey = this.pointKey(neighbor);

                if (closedSet.has(neighborKey)) continue;

                const moveCost = this.getMoveCost(current, neighbor);
                const tentativeGScore = (gScore.get(currentKey) || Infinity) + moveCost;

                if (!openSet.some(p => this.pointKey(p) === neighborKey)) {
                    openSet.push(neighbor);
                }

                if (tentativeGScore >= (gScore.get(neighborKey) || Infinity)) {
                    continue;
                }

                cameFrom.set(neighborKey, current);
                gScore.set(neighborKey, tentativeGScore);
                fScore.set(neighborKey, tentativeGScore + this.heuristic(neighbor, end));
            }
        }

        console.warn(`[WireRouter] A* routing FAILED after ${iterations} iterations - falling back to simple route`);
        console.warn(`[WireRouter] OpenSet size: ${openSet.length}, ClosedSet size: ${closedSet.size}`);
        return this.simpleOrthogonalRoute(start, end);
    }

    /**
     * Reconstruct path from A* result
     */
    reconstructPath(cameFrom, current) {
        const path = [{ x: current.x, y: current.y }];
        let currentKey = this.pointKey(current);

        while (cameFrom.has(currentKey)) {
            current = cameFrom.get(currentKey);
            path.unshift({ x: current.x, y: current.y });
            currentKey = this.pointKey(current);
        }

        return path;
    }

    /**
     * Get orthogonal neighbors - ONLY 4 directions (NO DIAGONALS)
     * This enforces straight horizontal/vertical wires ONLY
     */
    getOrthogonalNeighbors(point) {
        const step = this.settings.gridSize;
        const neighbors = [];

        // ONLY 4 directions - ensures NO slopes/diagonals possible
        const directions = [
            { x: point.x + step, y: point.y, dir: 'right' },   // Right (horizontal)
            { x: point.x - step, y: point.y, dir: 'left' },    // Left (horizontal)
            { x: point.x, y: point.y + step, dir: 'down' },    // Down (vertical)
            { x: point.x, y: point.y - step, dir: 'up' }       // Up (vertical)
        ];

        for (const dir of directions) {
            // Check bounds
            if (dir.x < this.gridBounds.minX || dir.x > this.gridBounds.maxX ||
                dir.y < this.gridBounds.minY || dir.y > this.gridBounds.maxY) {
                continue;
            }

            // STRICT: Check if this creates a diagonal (should be impossible, but double-check)
            const dx = Math.abs(dir.x - point.x);
            const dy = Math.abs(dir.y - point.y);

            // MUST be either horizontal XOR vertical, NOT both
            if ((dx > 0 && dy === 0) || (dx === 0 && dy > 0)) {
                neighbors.push(dir);
            }
        }

        return neighbors;
    }

    /**
     * Calculate movement cost - SIMPLIFIED FOR A* TO WORK
     * Only check if destination point is an obstacle
     * Segment checks were blocking all paths!
     */
    getMoveCost(from, to) {
        let cost = this.settings.gridSize;

        // ❌ REJECT obstacle crossing (destination point in obstacle)
        if (this.isObstacle(to)) {
            return 999999999; // Infinite penalty
        }

        // Small penalty for direction changes (prefer straight lines)
        if (this.lastDirection) {
            const currentDir = this.getDirection(from, to);
            if (currentDir !== this.lastDirection) {
                cost += this.settings.bendCost;
            }
        }

        return cost;
    }

    /**
     * Check if segment from->to crosses any existing wire
     * Wrapper for segmentCrossesExistingWire for use in getMoveCost
     */
    crossesWire(from, to) {
        return this.segmentCrossesExistingWire(from, to);
    }

    /**
     * Get direction of movement
     */
    getDirection(from, to) {
        if (to.x > from.x) return 'right';
        if (to.x < from.x) return 'left';
        if (to.y > from.y) return 'down';
        if (to.y < from.y) return 'up';
        return 'none';
    }

    /**
     * Manhattan distance heuristic
     */
    heuristic(point, goal) {
        return Math.abs(point.x - goal.x) + Math.abs(point.y - goal.y);
    }

    /**
     * Optimize route - remove redundant waypoints while maintaining orthogonal segments
     * CRITICAL: Ensures NO diagonal segments created
     */
    optimizeRoute(route) {
        if (route.length <= 2) return route;

        const optimized = [route[0]];

        for (let i = 1; i < route.length - 1; i++) {
            const prev = route[i - 1];
            const curr = route[i];
            const next = route[i + 1];

            // Check if three points are collinear (on same line)
            const isCollinear =
                (curr.x === prev.x && curr.x === next.x) ||  // Vertical line
                (curr.y === prev.y && curr.y === next.y);    // Horizontal line

            // Keep point if it's a corner (direction change)
            if (!isCollinear) {
                // VERIFY this is a proper 90° corner
                const dx1 = curr.x - prev.x;
                const dy1 = curr.y - prev.y;
                const dx2 = next.x - curr.x;
                const dy2 = next.y - curr.y;

                // Must be orthogonal: (horizontal then vertical) OR (vertical then horizontal)
                const isOrthogonal =
                    (dx1 !== 0 && dy1 === 0 && dx2 === 0 && dy2 !== 0) ||  // H -> V
                    (dx1 === 0 && dy1 !== 0 && dx2 !== 0 && dy2 === 0);     // V -> H

                if (isOrthogonal) {
                    optimized.push(curr);
                }
            }
        }

        optimized.push(route[route.length - 1]);

        // FINAL VALIDATION: Ensure NO diagonal segments
        for (let i = 0; i < optimized.length - 1; i++) {
            const p1 = optimized[i];
            const p2 = optimized[i + 1];
            const dx = Math.abs(p2.x - p1.x);
            const dy = Math.abs(p2.y - p1.y);

            // If both dx and dy are non-zero, we have a diagonal - ERROR!
            if (dx > 0 && dy > 0) {
                console.error('DIAGONAL SEGMENT DETECTED!', p1, p2);
                // Fix by inserting intermediate point
                optimized.splice(i + 1, 0, { x: p1.x, y: p2.y });
            }
        }

        return optimized;
    }

    /**
     * Check if route is simple enough for basic algorithm
     */
    isSimpleRoute(start, end) {
        const dx = Math.abs(end.x - start.x);
        const dy = Math.abs(end.y - start.y);
        return dx < 300 && dy < 300;
    }

    /**
     * Check if the simple route would hit any obstacles
     */
    hasObstaclesInSimpleRoute(start, end) {
        // Generate the simple route points
        const route = this.simpleOrthogonalRoute(start, end);

        // Check each segment for obstacles
        for (let i = 0; i < route.length - 1; i++) {
            const p1 = route[i];
            const p2 = route[i + 1];

            // Check points along the segment
            const dist = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
            const steps = Math.ceil(dist / this.settings.gridSize);

            for (let j = 0; j <= steps; j++) {
                const t = j / steps;
                const p = {
                    x: p1.x + (p2.x - p1.x) * t,
                    y: p1.y + (p2.y - p1.y) * t
                };

                // Allow start and end points
                if (this.pointsEqual(p, start) || this.pointsEqual(p, end)) continue;

                if (this.isObstacle(p)) return true;
            }
        }
        return false;
    }

    /**
     * Check if point is an obstacle using spatial index
     * Excludes start and end points of the current route to allow connections
     * IMPROVED: Checks individual components to respect excludedComponentIds
     */
    isObstacle(point) {
        // Allow start and end points
        if (this.currentStart && this.pointsEqual(point, this.currentStart)) return false;
        if (this.currentEnd && this.pointsEqual(point, this.currentEnd)) return false;

        // Check if point is within any NON-EXCLUDED component bounds
        const clearance = this.settings.componentClearance;
        
        for (const comp of this.state.components) {
            // Skip excluded components (source and destination)
            if (this.excludedComponentIds && this.excludedComponentIds.includes(comp.id)) {
                continue;
            }

            const compWidth = comp.w || comp.width || 80;
            const compHeight = comp.h || comp.height || 60;

            // Check if point is within component + clearance
            if (point.x >= comp.x - clearance &&
                point.x <= comp.x + compWidth + clearance &&
                point.y >= comp.y - clearance &&
                point.y <= comp.y + compHeight + clearance) {
                return true;  // Point is inside an obstacle
            }
        }

        return false;  // Point is clear
    }

    /**
     * Check if terminal is accessible (not blocked by component body)
     * Returns best approach direction
     */
    getTerminalAccessibility(terminal, component) {
        const clearance = this.settings.componentClearance * 2;

        // Define approach directions with priority
        const approaches = [
            { dir: { x: 1, y: 0 }, name: 'right', priority: 1 },
            { dir: { x: -1, y: 0 }, name: 'left', priority: 1 },
            { dir: { x: 0, y: 1 }, name: 'down', priority: 2 },
            { dir: { x: 0, y: -1 }, name: 'up', priority: 2 }
        ];

        // Determine which approaches are free of obstacles
        const freeApproaches = approaches.filter(approach => {
            const testPoint = {
                x: terminal.x + approach.dir.x * clearance,
                y: terminal.y + approach.dir.y * clearance
            };
            return !this.isObstacle(testPoint);
        });

        if (freeApproaches.length === 0) {
            console.warn('Terminal not accessible:', terminal);
            return null;
        }

        // Return best approach (lowest priority number = higher priority)
        freeApproaches.sort((a, b) => a.priority - b.priority);
        return freeApproaches[0];
    }

    /**
     * Improved A* with terminal accessibility check
     */
    calculateRouteWithAccessibility(startTerminal, endTerminal, startComp, endComp) {
        // Get accessible approaches for terminals
        const startApproach = this.getTerminalAccessibility(startTerminal, startComp);
        const endApproach = this.getTerminalAccessibility(endTerminal, endComp);

        if (!startApproach || !endApproach) {
            console.warn('Terminals not accessible, using basic routing');
            return this.calculateRoute(startTerminal, endTerminal, { excludeComponentIds: [startComponent.id, endComponent.id] });
        }

        // Create ORTHOGONAL waypoints just outside the components
        const clearance = this.settings.componentClearance * 2;

        // STRICT: Only move in ONE direction (either X or Y, not both)
        const startWaypoint = {
            x: startApproach.dir.x !== 0 ? startTerminal.x + startApproach.dir.x * clearance : startTerminal.x,
            y: startApproach.dir.y !== 0 ? startTerminal.y + startApproach.dir.y * clearance : startTerminal.y
        };
        const endWaypoint = {
            x: endApproach.dir.x !== 0 ? endTerminal.x + endApproach.dir.x * clearance : endTerminal.x,
            y: endApproach.dir.y !== 0 ? endTerminal.y + endApproach.dir.y * clearance : endTerminal.y
        };

        // Route using A* with excluded components
        const route = this.calculateRoute(startWaypoint, endWaypoint, {
            excludeComponentIds: [startComponent.id, endComponent.id]
        });

        // Add terminal connections orthogonally
        const fullRoute = [
            { x: startTerminal.x, y: startTerminal.y },
            startWaypoint,
            ...route,
            endWaypoint,
            { x: endTerminal.x, y: endTerminal.y }
        ];

        return this.optimizeRoute(fullRoute);
    }

    /**
     * Check if segment crosses existing wire
     */
    crossesWire(from, to) {
        for (const wire of this.state.wires) {
            if (!wire.route) continue;

            for (let i = 0; i < wire.route.length - 1; i++) {
                const w1 = wire.route[i];
                const w2 = wire.route[i + 1];

                if (this.segmentsIntersect(from, to, w1, w2)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * Check if two segments intersect
     */
    segmentsIntersect(p1, p2, p3, p4) {
        const det = (p2.x - p1.x) * (p4.y - p3.y) - (p4.x - p3.x) * (p2.y - p1.y);
        if (det === 0) return false;

        const lambda = ((p4.y - p3.y) * (p4.x - p1.x) + (p3.x - p4.x) * (p4.y - p1.y)) / det;
        const gamma = ((p1.y - p2.y) * (p4.x - p1.x) + (p2.x - p1.x) * (p4.y - p1.y)) / det;

        return (0 < lambda && lambda < 1) && (0 < gamma && gamma < 1);
    }

    /**
     * Snap point to grid
     */
    snapToGrid(point) {
        return {
            x: Math.round(point.x / this.settings.gridSize) * this.settings.gridSize,
            y: Math.round(point.y / this.settings.gridSize) * this.settings.gridSize
        };
    }

    /**
     * Create point key for maps
     */
    pointKey(point) {
        return `${Math.round(point.x)},${Math.round(point.y)}`;
    }

    /**
     * Check if points are equal
     */
    pointsEqual(p1, p2) {
        return Math.abs(p1.x - p2.x) < 1 && Math.abs(p1.y - p2.y) < 1;
    }

    /**
     * Clear routing cache
     */
    clearCache() {
        this.routeCache.clear();
    }

    /**
     * PROFESSIONAL STANDARD: Check if line segment crosses through any component body
     * IEC 60617, IEEE 315 - Wires must NEVER cross component bodies
     */
    segmentCrossesComponent(p1, p2, excludeComponentIds = []) {
        for (const comp of this.state.components) {
            // Skip excluded components (typically start and end components)
            if (excludeComponentIds.includes(comp.id)) continue;

            // Check if segment intersects component rectangle
            if (this.lineIntersectsRect(p1, p2, comp)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Line-rectangle intersection test
     * Returns true if line segment crosses or enters rectangle
     */
    lineIntersectsRect(p1, p2, rect) {
        const left = rect.x;
        const right = rect.x + (rect.w || rect.width || 0);
        const top = rect.y;
        const bottom = rect.y + (rect.h || rect.height || 0);

        // Check if line segment crosses any of the four rectangle edges
        const edges = [
            { x1: left, y1: top, x2: right, y2: top },       // top edge
            { x1: right, y1: top, x2: right, y2: bottom },   // right edge
            { x1: left, y1: bottom, x2: right, y2: bottom }, // bottom edge
            { x1: left, y1: top, x2: left, y2: bottom }      // left edge
        ];

        for (const edge of edges) {
            if (this.linesIntersect(p1.x, p1.y, p2.x, p2.y, edge.x1, edge.y1, edge.x2, edge.y2)) {
                return true;
            }
        }

        // Check if either endpoint is inside rectangle
        if (this.pointInRect(p1.x, p1.y, rect) || this.pointInRect(p2.x, p2.y, rect)) {
            return true;
        }

        return false;
    }

    /**
     * Line-line intersection test using parametric form
     */
    linesIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
        const denom = ((y4 - y3) * (x2 - x1)) - ((x4 - x3) * (y2 - y1));
        if (Math.abs(denom) < 0.0001) return false; // Parallel or collinear

        const ua = (((x4 - x3) * (y1 - y3)) - ((y4 - y3) * (x1 - x3))) / denom;
        const ub = (((x2 - x1) * (y1 - y3)) - ((y2 - y1) * (x1 - x3))) / denom;

        return (ua >= 0 && ua <= 1 && ub >= 0 && ub <= 1);
    }

    /**
     * Point-rectangle containment test
     */
    pointInRect(x, y, rect) {
        const right = rect.x + (rect.w || rect.width || 0);
        const bottom = rect.y + (rect.h || rect.height || 0);
        return x >= rect.x && x <= right && y >= rect.y && y <= bottom;
    }

    /**
     * Validate entire wire route - checks if it crosses any components OR other wires
     * Returns { valid: boolean, issues: string[] }
     */
    validateWireRoute(route, fromComponentId, toComponentId) {
        const issues = [];
        const excludeIds = [fromComponentId, toComponentId];

        if (!route || route.length < 2) {
            issues.push('Route is empty or has insufficient points');
            return { valid: false, issues };
        }

        // Check each segment
        for (let i = 0; i < route.length - 1; i++) {
            const p1 = route[i];
            const p2 = route[i + 1];

            // ⚠️ Check for diagonal segments (slopes)
            const dx = Math.abs(p2.x - p1.x);
            const dy = Math.abs(p2.y - p1.y);

            if (dx > 1 && dy > 1) {
                issues.push(`Segment ${i}: Non-orthogonal routing (diagonal) - Not recommended per IEC 60617`);
            }

            // Check for component crossing
            if (this.segmentCrossesComponent(p1, p2, excludeIds)) {
                issues.push(`Segment ${i}: Wire crosses component body - Violates IEC 60617 standards`);
            }

            // Check for wire-wire intersection
            if (this.segmentCrossesExistingWire(p1, p2)) {
                issues.push(`Segment ${i}: Wire crosses another wire - Connection point needed`);
            }
        }

        return {
            valid: issues.length === 0,
            issues
        };
    }

    /**
     * Check if a line segment crosses any component (except excluded ones)
     * This is the CRITICAL method that was missing!
     */
    segmentCrossesComponent(p1, p2, excludeComponentIds = []) {
        for (const comp of this.state.components) {
            // Skip excluded components (usually the start and end components)
            if (excludeComponentIds.includes(comp.id)) continue;

            // Create rectangle for component with clearance
            const margin = this.settings.componentClearance;
            const rect = {
                x: comp.x - margin,
                y: comp.y - margin,
                w: (comp.w || comp.width || 80) + (margin * 2),
                h: (comp.h || comp.height || 60) + (margin * 2)
            };

            // Check if segment intersects this component's bounding box
            if (this.segmentIntersectsRect(p1, p2, rect)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Check if segment crosses any existing wire
     */
    segmentCrossesExistingWire(p1, p2) {
        for (const wire of this.state.wires) {
            if (!wire.route || wire.route.length < 2) continue;

            for (let i = 0; i < wire.route.length - 1; i++) {
                const w1 = wire.route[i];
                const w2 = wire.route[i + 1];

                // Check if segments intersect
                if (this.linesIntersect(p1.x, p1.y, p2.x, p2.y, w1.x, w1.y, w2.x, w2.y)) {
                    // Allow touching at endpoints only
                    const touchesEnd =
                        (Math.abs(p1.x - w1.x) < 2 && Math.abs(p1.y - w1.y) < 2) ||
                        (Math.abs(p1.x - w2.x) < 2 && Math.abs(p1.y - w2.y) < 2) ||
                        (Math.abs(p2.x - w1.x) < 2 && Math.abs(p2.y - w1.y) < 2) ||
                        (Math.abs(p2.x - w2.x) < 2 && Math.abs(p2.y - w2.y) < 2);

                    if (!touchesEnd) {
                        return true; // Crosses existing wire
                    }
                }
            }
        }
        return false;
    }
}

