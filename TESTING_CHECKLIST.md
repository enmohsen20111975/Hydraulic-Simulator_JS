# Testing Checklist - Hydraulic Simulator

## 🧪 Test Plan

### Test 1: Page Loads Without Errors
- [ ] Open `index.html` in browser
- [ ] Check browser console (F12) for errors
- [ ] Verify no "module not found" errors
- [ ] Expected: Clean console or only info/log messages

### Test 2: Component List Displays Correctly
- [ ] Open simulator page
- [ ] Look at left sidebar (Component Panel)
- [ ] Should see 6 categories with emoji icons:
  - 💧 Power Generation (3 components)
  - 🔧 Control & Regulation (3 components)
  - ⚙️ Actuation (2 components)
  - 🛢️ Energy Storage (2 components)
  - 🧪 Filtration (3 components)
  - 📈 Instrumentation (2 components)
- [ ] Click category headers to expand/collapse
- [ ] Expected: 15 total hydraulic components visible

### Test 3: Component Placement Works
- [ ] Click any component from sidebar (e.g., PUMP)
- [ ] Click anywhere on canvas
- [ ] Component should appear at click location
- [ ] Check console for "WireRouter" obstacle map logs (normal)
- [ ] Expected: Component renders on canvas with ISO symbol

### Test 4: Terminal Detection (Auto-Connect)
- [ ] Place 2 components on canvas (e.g., PUMP and MOTOR)
- [ ] Move mouse near component edge (where terminals are)
- [ ] Cursor should change to **crosshair** when near terminal (within 14px)
- [ ] Move away from terminal
- [ ] Cursor changes back to default
- [ ] Expected: Crosshair appears on terminal hover

### Test 5: Pipe Connection Creation
- [ ] Place PUMP component on canvas
- [ ] Place MOTOR component on canvas
- [ ] Move mouse to PUMP outlet terminal (right side, red dot)
- [ ] Cursor changes to crosshair
- [ ] Click terminal (message: "Pipe start selected")
- [ ] Move to MOTOR inlet terminal (left side top, red dot)
- [ ] Click terminal
- [ ] **Expected Results:**
  - Red bezier curve appears connecting terminals
  - Arrowhead at destination (MOTOR)
  - Console message: "Pipe connected: comp_xxx → comp_yyy"
  - Connection visible on canvas

### Test 6: Connection Color Coding
Test different terminal types:
- [ ] **Pressure Line** (Red #d41616):
  - Connect PUMP outlet to any inlet
  - Should draw RED pipe
- [ ] **Return Line** (Dark Green #1a472a):
  - Connect MOTOR tank/return to RESERVOIR
  - Should draw DARK GREEN pipe
- [ ] **Suction Line** (Brown #8B7355):
  - Connect RESERVOIR outlet to PUMP inlet
  - Should draw BROWN pipe

### Test 7: Connection Validation
- [ ] Try to connect terminal to itself
- [ ] Expected: Warning message "Cannot connect a terminal to itself"
- [ ] No pipe created

### Test 8: Cancel Pending Connection
- [ ] Click first terminal (starts connection)
- [ ] Right-click anywhere
- [ ] Expected: Message "Pipe cancelled", no connection created

### Test 9: Example Systems Load
- [ ] Look for dropdown menu (may be in toolbar or modal)
- [ ] Should show "Example Systems" or similar
- [ ] Select "Basic Pump & Motor System"
- [ ] Expected: 4 components load (RESERVOIR, PUMP, PRESSURE_RELIEF, MOTOR)
- [ ] All should be hydraulic components (no RESISTOR, CAPACITOR, etc.)

### Test 10: No Electrical Components Visible
- [ ] Search sidebar for these terms (should NOT appear):
  - RESISTOR
  - CAPACITOR
  - VOLTAGE_SOURCE
  - MCB
  - CONTACTOR
  - RELAY
- [ ] Expected: Only hydraulic component names visible

### Test 11: Multiple Connections
- [ ] Place 3+ components
- [ ] Create multiple pipe connections
- [ ] All pipes should render simultaneously
- [ ] Pipes should not disappear when adding new ones
- [ ] Expected: All connections persist

### Test 12: Component Properties
- [ ] Place PUMP component
- [ ] Click on pump to select
- [ ] Check properties panel (right sidebar)
- [ ] Should show hydraulic properties:
  - Type: Gear/Vane/Piston/Screw
  - Displacement (cc/rev)
  - Max Pressure (bar)
  - Max Flow (l/min)
- [ ] Expected: No voltage, amperage, or resistance properties

## 🐛 Known Issues to Watch For

### Issue: Connections Not Rendering
**Symptoms:** Crosshair appears, click messages show, but no pipes visible

**Debug Steps:**
1. Check browser console for errors
2. Type in console: `app.state.connections` (should show array of connection objects)
3. Type in console: `app.state.renderer.render()` (manually trigger render)
4. Check if `renderConnection` is being called (add console.log if needed)

**Fix:** Hard refresh (Ctrl+Shift+R) or clear browser cache

### Issue: Component List Empty
**Symptoms:** Left sidebar blank or shows "Loading..."

**Debug Steps:**
1. Check console for module import errors
2. Verify `HydraulicComponentDefinitions.js` exists
3. Check line 4 of `UIModule.js` for correct import path

**Fix:** Verify file paths, check module exports

### Issue: Cursor Doesn't Change to Crosshair
**Symptoms:** Can't detect terminals

**Debug Steps:**
1. Check if `enableAutoConnectOnCanvas()` is being called
2. Verify canvas element ID matches ('mainCanvas' or 'canvas')
3. Check if terminals exist in component definitions

**Fix:** Verify terminal positions in HydraulicComponentDefinitions.js

### Issue: Examples Still Show Electrical Circuits
**Symptoms:** Dropdown loads RESISTOR, MCB, VOLTAGE_SOURCE components

**Debug Steps:**
1. Check `example-circuits.json` first lines
2. Should start with "basic-pump-system"
3. NOT "3phase-motor-starter"

**Fix:** File replacement may not have succeeded, manually replace content

## 📊 Success Metrics

After testing, you should have:
- ✅ No console errors
- ✅ 6 component categories visible
- ✅ Crosshair cursor on terminal hover
- ✅ Colored pipes connecting components
- ✅ 3 hydraulic example systems available
- ✅ No electrical terms in UI
- ✅ All components render with ISO symbols

## 🔧 Troubleshooting Commands

### Check State Contents (Browser Console):
```javascript
// Check if connections array exists
app.state.connections

// Check component list
app.state.components

// Manually trigger render
app.state.renderer.render()

// Check UIModule instance
app.ui

// Check if auto-connect is enabled
app.ui._pendingConn // Should be null when no connection pending
```

### Check Files in DevTools:
1. Open DevTools (F12)
2. Go to Sources tab
3. Look under "webpack://" or file tree
4. Verify these modules load:
   - `HydraulicComponentDefinitions.js`
   - `HydraulicComponentRenderer.js`
   - `UIModule.js`
   - `ComponentRenderer.js`

## 📝 Test Results Template

**Date Tested:** _____________  
**Browser:** _____________  
**Browser Version:** _____________

| Test # | Test Name | Pass/Fail | Notes |
|--------|-----------|-----------|-------|
| 1 | Page Loads | ☐ | |
| 2 | Component List | ☐ | |
| 3 | Component Placement | ☐ | |
| 4 | Terminal Detection | ☐ | |
| 5 | Pipe Connection | ☐ | |
| 6 | Color Coding | ☐ | |
| 7 | Connection Validation | ☐ | |
| 8 | Cancel Connection | ☐ | |
| 9 | Example Systems | ☐ | |
| 10 | No Electrical Components | ☐ | |
| 11 | Multiple Connections | ☐ | |
| 12 | Component Properties | ☐ | |

**Overall Status:** ☐ PASS / ☐ FAIL  
**Issues Found:** _________________________________  
**Recommended Actions:** _________________________________

---
**Testing Guide Version:** 1.0  
**Last Updated:** December 2024
