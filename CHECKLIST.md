# Installation & Testing Checklist

## ✅ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

**Expected packages:**
- React 18.2.0
- TypeScript 5.2.2
- Vitest 1.1.0
- Testing Library packages
- Zustand 4.5.0

### 2. Verify Installation
```bash
# Check if all packages installed
npm list --depth=0

# Verify TypeScript compilation
npx tsc --noEmit
```

## ✅ Testing Checklist

### Run All Tests
```bash
# Run tests in watch mode
npm test

# Should see:
# ✓ src/__tests__/store.test.ts (25 tests)
# ✓ src/hooks/__tests__/useGridSnap.test.ts (5 tests)
# ✓ src/hooks/__tests__/useKeyboardNavigation.test.ts (7 tests)
# ✓ src/components/__tests__/DraggablePanel.test.tsx (9 tests)
# ✓ src/components/__tests__/LayoutBuilder.test.tsx (10 tests)
# ✓ src/__tests__/integration.test.tsx (9 tests)
# 
# Total: 65+ tests passing ✓
```

### Generate Coverage Report
```bash
npm run test:coverage

# Expected coverage:
# Statements   : 95%+
# Branches     : 90%+
# Functions    : 95%+
# Lines        : 95%+
```

### Open Test UI (Optional)
```bash
npm run test:ui

# Opens Vitest UI at http://localhost:51204
# Great for debugging and exploring tests
```

## ✅ Development

### Start Development Server
```bash
npm run dev

# Opens at http://localhost:3000
# Hot reload enabled
```

### Build for Production
```bash
npm run build

# Creates optimized bundle in dist/
```

### Run Linter
```bash
npm run lint

# Should show no errors or warnings
```

## ✅ Feature Testing

### Manual Testing Checklist

#### Basic Operations
- [ ] Click "Add Panel" - panel appears
- [ ] Click panel - panel gets selected (yellow outline)
- [ ] Drag panel with mouse - panel moves smoothly
- [ ] Click canvas background - panel deselects

#### Shape Selection
- [ ] Click Rectangle button - it highlights blue
- [ ] Add panel - rectangle appears
- [ ] Click Circle button - it highlights blue
- [ ] Add panel - circle appears
- [ ] Try Diamond and Hexagon shapes

#### Keyboard Navigation
- [ ] Select a panel (click it)
- [ ] Press Arrow Up - panel moves up by 20px
- [ ] Press Arrow Down - panel moves down by 20px
- [ ] Press Arrow Left - panel moves left by 20px
- [ ] Press Arrow Right - panel moves right by 20px
- [ ] Press Shift + Arrow - panel moves 40px (faster)
- [ ] Press Delete - panel is removed
- [ ] Press Tab - focus moves between panels

#### Grid & Toolbar
- [ ] Toggle "Show Grid" checkbox - grid appears/disappears
- [ ] Add multiple panels - count updates (e.g., "3 panels")
- [ ] Click "Clear All" - all panels removed
- [ ] "Clear All" is disabled when no panels exist

#### Performance
- [ ] Add 10+ panels - should still be smooth
- [ ] Drag panels rapidly - 60fps maintained
- [ ] Move panels with keyboard - instant response
- [ ] Check browser console - no errors
- [ ] (Dev mode) Check FPS logs in console

#### Accessibility
- [ ] Tab through all interactive elements
- [ ] Each panel has focus outline
- [ ] Screen reader announces panel info
- [ ] All buttons have accessible names
- [ ] ARIA attributes present

#### Auto-Save (Advanced)
- [ ] Add panels, wait 2 seconds
- [ ] Refresh page - panels should NOT restore (not implemented yet)
- [ ] Check localStorage in DevTools - should see saved data

## ✅ Code Quality

### TypeScript
```bash
# No TypeScript errors
npx tsc --noEmit

# Expected: "Found 0 errors"
```

### File Structure Check
```
✓ src/hooks/ (5 custom hooks + tests)
✓ src/components/ (2 components + tests)
✓ src/test/ (setup & utilities)
✓ src/__tests__/ (store & integration tests)
✓ Documentation files (README, PERFORMANCE, TESTING, ENHANCEMENTS)
```

## ✅ Documentation Review

### Read These Files
1. **README.md** - Project overview and features
2. **ENHANCEMENTS.md** - What was added and why
3. **PERFORMANCE.md** - Performance optimizations explained
4. **TESTING.md** - Testing strategy and examples

## 🐛 Troubleshooting

### Tests Failing?
```bash
# Clear cache and re-run
npm test -- --clearCache
npm test
```

### Build Errors?
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors?
```bash
# Restart TypeScript server in VS Code
# Cmd+Shift+P → "TypeScript: Restart TS Server"
```

### Performance Issues?
```bash
# Check if running in production mode
npm run build
npm run preview

# Should be faster than dev mode
```

## 📊 Expected Results

### Test Output
```
✓ All tests passing (65+ tests)
✓ No warnings or errors
✓ Coverage above 95%
```

### Build Output
```
✓ TypeScript compilation successful
✓ Bundle size optimized
✓ No build warnings
```

### Runtime Performance
```
✓ 60 FPS during drag operations
✓ Instant keyboard response
✓ Smooth grid snapping
✓ No memory leaks
```

## 🎯 Demo Flow

When showcasing to someone:

1. **Add panels** - Show multiple shapes
2. **Drag with mouse** - Smooth 60fps
3. **Use keyboard** - Arrow keys, Shift for speed
4. **Toggle grid** - Visual snapping
5. **Open test UI** - Show comprehensive testing
6. **Show coverage** - 95%+ coverage
7. **Explain hooks** - Custom reusable logic
8. **Demo accessibility** - Keyboard-only navigation

## ✨ Success Criteria

You'll know everything works when:
- ✅ All 65+ tests pass
- ✅ Coverage is 95%+
- ✅ No TypeScript errors
- ✅ App runs smoothly at 60fps
- ✅ All features work as expected
- ✅ Keyboard navigation works
- ✅ Accessibility is functional

---

**Ready to showcase senior frontend skills!** 🚀

If you encounter any issues, check:
1. Node version (should be 18+)
2. Package installation (run `npm install` again)
3. TypeScript compilation (run `npx tsc --noEmit`)
4. Test environment (run `npm test`)
