# Dark Mode Suggestion Logic Explained

## Overview
The dark mode suggestion system finds colors that work well on a detected background color. It uses the actual background from your Figma layers, not a generic dark color.

## Step-by-Step Logic

### 1. Background Detection
- **Detects the background** from parent layer or sibling layers below
- **Determines if background is light or dark** (lightness < 50 = dark)
- **Falls back to `#0D0D0D`** if no background detected

### 2. Color Analysis
For each design system token:
- **Calculates contrast ratio** against the detected background
- **Checks WCAG compliance** (AAA, AA, AA Large)
- **Calculates color similarity** to your input (ΔE color difference)
- **Determines if it's an exact match** (ΔE < 1.0 - more lenient than before)
- **Calculates suitability score** based on background type

### 3. Suitability Score
- **For dark backgrounds**: Prefers lighter colors (higher lightness = better)
- **For light backgrounds**: Prefers darker colors (lower lightness = better)
- This ensures colors are visible and readable on the specific background

### 4. Filtering

#### Exact Matches
- Colors that match your input (ΔE < 1.0)
- Must have at least minimal contrast (2.5:1) OR very close color match (ΔE < 3.0)
- Shows if your color already exists in the design system

#### Alternatives
- Colors different from your input
- Must have at least 2.5:1 contrast (more lenient than before)
- Considers both color similarity AND contrast requirements

### 5. Sorting Priority

#### Exact Matches (in order):
1. **L0 tokens first** (`Base.Color.*` - primitive tokens)
2. **WCAG compliance** (AAA > AA > AA Large)
3. **Higher contrast** (better visibility)
4. **Closer color match** (smaller ΔE)

#### Alternatives (in order):
1. **L0 tokens first** (`Base.Color.*`)
2. **WCAG compliance** (AAA > AA > AA Large)
3. **Color similarity** to input (closer is better)
4. **Suitability for background** (light on dark, dark on light)
5. **Higher contrast** (better visibility)

## Improvements Made

### Before (Issues):
- ❌ Too strict exact match threshold (0.1)
- ❌ Only showed AA Large compliant colors (too restrictive)
- ❌ Didn't consider background type (light vs dark)
- ❌ Alternatives only sorted by WCAG, not color similarity

### After (Fixed):
- ✅ More lenient exact match (1.0) - catches more matches
- ✅ Shows colors with 2.5:1 contrast (more options)
- ✅ Considers background type (light/dark)
- ✅ Alternatives consider color similarity to input
- ✅ Better sorting that balances multiple factors

## Example Scenarios

### Scenario 1: Dark Background (#0D0D0D)
- **Input**: Dark text color `#333333`
- **Background**: `#0D0D0D` (dark)
- **Logic**: 
  - Finds exact matches: Colors similar to `#333333` that work on dark
  - Finds alternatives: Lighter colors (higher lightness) that work on dark
  - Prefers: White, light grays, bright colors

### Scenario 2: Light Background (#FFFFFF)
- **Input**: Light text color `#CCCCCC`
- **Background**: `#FFFFFF` (light)
- **Logic**:
  - Finds exact matches: Colors similar to `#CCCCCC` that work on light
  - Finds alternatives: Darker colors (lower lightness) that work on light
  - Prefers: Black, dark grays, dark colors

### Scenario 3: Medium Background (#808080)
- **Input**: Any color
- **Background**: `#808080` (medium gray)
- **Logic**:
  - Finds colors with good contrast (either very light or very dark)
  - Considers both light and dark options
  - Prefers colors that stand out clearly

## Why Results Might Not Be Good

### Common Issues:

1. **Background not detected**
   - Falls back to `#0D0D0D`
   - Solution: Ensure parent or sibling has a fill color

2. **Too few tokens meet contrast**
   - If background is medium gray, fewer colors work
   - Solution: The system now shows colors with 2.5:1 contrast (more lenient)

3. **Input color doesn't exist in design system**
   - No exact matches found
   - Solution: Alternatives show similar colors that work on the background

4. **Background is same as input**
   - No contrast = no suggestions
   - Solution: This is expected - you need different colors for contrast

## Testing Tips

1. **Select a text layer on a colored card** - should detect card background
2. **Try different background colors** - see how suggestions change
3. **Check exact matches first** - see if your color exists
4. **Review alternatives** - see what other colors work on that background

## Future Improvements (Ideas)

- [ ] Allow manual background color input
- [ ] Show contrast ratio for each suggestion
- [ ] Filter by color family (e.g., only grays, only blues)
- [ ] Consider text size (large text needs less contrast)
- [ ] Show preview of color on actual background
- [ ] **Hierarchy Level Filtering (L0, L1, L2, L3)**: Add checkboxes to allow users to filter suggestions by design system hierarchy levels. Users can select which levels they want to see (e.g., only L0 tokens, or L0 + L1). This gives users control over which token levels appear in the suggestions, making it easier to focus on specific parts of the design system.