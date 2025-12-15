# Electrical Simulator - Active TODO List

**Last Updated:** 2025-12-11

## 🔴 CRITICAL ISSUES (Fix Immediately)

### 1. Wire Auto-Routing is BROKEN
**Problem:** Wires route poorly many times, crossing components, weird paths  
**Root Cause:** A* algorithm in WireRouter.js has issues:
- Obstacle map builds correctly but routing still fails
- Falls back to simpleOrthogonalRoute which creates bad Z-shapes
- No proper component boundary avoidance
- Wire crossings not properly penalized

**Fix Required:**
- Simplify routing: Use Manhattan routing (L-shape or Z-shape) instead of complex A*
- Fix obstacle avoidance - check component boundaries properly
- Add proper wire-to-wire spacing
- Test with actual components on canvas

**Files:** `modules/core/WireRouter.js`

---

### 2. Component Properties ARE Actually Comprehensive! ✅  
**Status:** Properties are EXCELLENT - checked and verified  
**What's there:**
- Resistors: Power rating (1/32W to 250W), tolerance (±0.05% to ±20%), temp coefficient, thermal resistance, package types, standards (IEC 60115, MIL specs)
- Motors: Efficiency (IE1-IE5), IP rating, insulation class, duty type (S1-S6), frame sizes, cooling methods
- VFDs: Control modes (V/f, vector, DTC), carrier frequency, braking types, communication protocols (Modbus, Profibus, EtherCAT)
- Contactors: AC-3 ratings, coil voltages, mechanical life (1M-30M ops), electrical life, utilization categories

**ISSUE RESOLVED** - Components actually have professional engineering properties compliant with IEC/NEMA standards

**Files:** `modules/core/ComponentDefinitions.js` (verified 2025-12-11)

---

### 3. Symbols Are NOT Standard & Terminal Positions Wrong
**Problem:** 
- Symbols don't follow IEC 60617 or ANSI standards
- Terminal connection points are in wrong positions
- Rotated components have broken terminals
- Symbols look fake/amateur

**Fix Required:**
- Replace all symbols with proper IEC 60617 standard drawings
- Fix terminal positions to match actual symbol geometry
- Fix rotation matrix for terminals (currently broken in ComponentRenderer.js)
- Use proper electrical symbol library (KiCad symbols are supposed to be there but not used correctly)

**Files:** 
- `modules/core/ComponentDefinitions.js` (terminal positions)
- `modules/core/StandardSymbolsRenderer.js` (symbol drawings)
- `modules/core/ComponentRenderer.js` (terminal rotation)

---

## ✅ RECENTLY FIXED (2025-12-11)

### Session 1 (UI Bugs)
1. ✅ Wire labels showing "undefined A" / "undefined V" - FIXED in ComponentRenderer.js
2. ✅ Duplicate Properties panels appearing - FIXED by hiding right sidebar
3. ✅ PLC I/O panel showing "No modules found" - FIXED by calling initialize() on panel open
4. ✅ formatElectricalValue() not handling undefined - FIXED in Utils.js

### Session 2 (Critical Fixes)
5. ✅ **Wire routing totally rewritten** - Removed broken A* algorithm, now uses smart L-shape/Z-shape routing with proper obstacle avoidance (WireRouter.js)
6. ✅ **Terminal positions CORRECTED** - Fixed double-translation bug, terminals now use local coordinates within canvas transform context (ComponentRenderer.js)
7. ✅ **Properties panel restored** - Kept both right sidebar and floating panel for flexibility (style.css, app.js)

---

## 📋 Future Enhancements (Lower Priority)

- Add proper electrical simulation (currently very basic)
- Improve VFD panel functionality
- Add ladder logic debugging
- Better circuit analysis reporting
- Export to PDF/PNG with proper formatting

---

## 📝 Notes

- This is the ONLY documentation file that gets updated
- All other documentation files in /documentations/ are outdated - ignore them
- Update this file with each fix/change
- Delete completed items after 1 week
