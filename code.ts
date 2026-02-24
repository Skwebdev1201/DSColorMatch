// DS Color Match – find the closest design system token for a hex color

figma.showUI(__html__, { width: 700, height: 600 });

import { colorTokens } from "./design-tokens";

// Helper function to extract hex color from a fill
function getHexFromFill(fill: SolidPaint): string | null {
  if (fill.type === "SOLID" && fill.visible !== false) {
    const r = Math.round(fill.color.r * 255);
    const g = Math.round(fill.color.g * 255);
    const b = Math.round(fill.color.b * 255);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  }
  return null;
}

// Find background layer using multiple strategies
function findBackgroundLayer(node: SceneNode): { hex: string; source: string; layerName: string } {
  // Strategy 1: Check if the node itself is a frame/group with a background
  // (useful for topmost layers that contain other elements)
  if (('fills' in node) && (node.type === 'FRAME' || node.type === 'GROUP' || node.type === 'COMPONENT' || node.type === 'INSTANCE')) {
    const selfFills = (node as any).fills;
    if (selfFills && Array.isArray(selfFills) && selfFills.length > 0) {
      for (let i = 0; i < selfFills.length; i++) {
        const hex = getHexFromFill(selfFills[i] as SolidPaint);
        if (hex) {
          return { hex, source: 'self', layerName: node.name + ' (self)' };
        }
      }
    }
  }
  
  // Strategy 2: Check parent if it has a fill
  if (node.parent && 'fills' in node.parent) {
    const parentFills = (node.parent as any).fills;
    if (parentFills && Array.isArray(parentFills) && parentFills.length > 0) {
      for (let j = 0; j < parentFills.length; j++) {
        const parentHex = getHexFromFill(parentFills[j] as SolidPaint);
        if (parentHex) {
          return { hex: parentHex, source: 'parent', layerName: node.parent.name };
        }
      }
    }
  }
  
  // Strategy 3: Check siblings below (layers behind this one)
  if (node.parent && 'children' in node.parent) {
    const siblings = (node.parent as any).children;
    const currentIndex = siblings.indexOf(node);
    // Check layers below (behind) this one
    for (let k = currentIndex + 1; k < siblings.length; k++) {
      const sibling = siblings[k];
      if ('fills' in sibling && (sibling as any).visible !== false) {
        const siblingFills = (sibling as any).fills;
        if (siblingFills && Array.isArray(siblingFills) && siblingFills.length > 0) {
          for (let l = 0; l < siblingFills.length; l++) {
            const siblingHex = getHexFromFill(siblingFills[l] as SolidPaint);
            if (siblingHex) {
              return { hex: siblingHex, source: 'sibling-below', layerName: (sibling as any).name };
            }
          }
        }
      }
    }
  }
  
  // Strategy 4: Check siblings above (layers in front) - sometimes they might be backgrounds
  if (node.parent && 'children' in node.parent) {
    const siblingsAbove = (node.parent as any).children;
    const currentIdx = siblingsAbove.indexOf(node);
    // Check layers above (in front) this one - but only if they're large enough to be backgrounds
    for (let m = currentIdx - 1; m >= 0; m--) {
      const siblingAbove = siblingsAbove[m];
      if ('fills' in siblingAbove && (siblingAbove as any).visible !== false) {
        const siblingFillsAbove = (siblingAbove as any).fills;
        if (siblingFillsAbove && Array.isArray(siblingFillsAbove) && siblingFillsAbove.length > 0) {
          for (let n = 0; n < siblingFillsAbove.length; n++) {
            const siblingHexAbove = getHexFromFill(siblingFillsAbove[n] as SolidPaint);
            if (siblingHexAbove) {
              // Check if sibling is larger (likely a background)
              if ('width' in siblingAbove && 'height' in siblingAbove && 'width' in node && 'height' in node) {
                const siblingArea = (siblingAbove as any).width * (siblingAbove as any).height;
                const nodeArea = (node as any).width * (node as any).height;
                if (siblingArea >= nodeArea * 0.8) { // Sibling is at least 80% of node's size
                  return { hex: siblingHexAbove, source: 'sibling-above', layerName: (siblingAbove as any).name };
                }
              }
            }
          }
        }
      }
    }
  }
  
  // Strategy 5: Check if parent is a page - look for page-level backgrounds
  if (node.parent && node.parent.type === 'PAGE') {
    const pageChildren = (node.parent as PageNode).children;
    // Look for large frames that might be backgrounds
    for (let p = 0; p < pageChildren.length; p++) {
      const pageChild = pageChildren[p];
      if (pageChild !== node && 'fills' in pageChild && (pageChild as any).visible !== false) {
        const pageChildFills = (pageChild as any).fills;
        if (pageChildFills && Array.isArray(pageChildFills) && pageChildFills.length > 0) {
          for (let q = 0; q < pageChildFills.length; q++) {
            const pageChildHex = getHexFromFill(pageChildFills[q] as SolidPaint);
            if (pageChildHex) {
              // If it's a large frame, it might be a background
              if (pageChild.type === 'FRAME' || pageChild.type === 'GROUP') {
                return { hex: pageChildHex, source: 'page-background', layerName: pageChild.name };
              }
            }
          }
        }
      }
    }
  }
  
  // Strategy 6: Fallback to default dark mode background
  return { hex: '#0D0D0D', source: 'default', layerName: 'Default Dark Mode' };
}

function getColorFromSelection() {
  const selection = figma.currentPage.selection;
  if (selection.length === 0) {
    figma.ui.postMessage({ type: "selection-error", error: "No layer selected. Please select a layer with a fill color." });
    return;
  }
  const node = selection[0];
  
  // Get the selected layer's color (foreground/text color)
  const fills = (node as any).fills;
  let selectedHex: string | null = null;
  
  if (fills && Array.isArray(fills) && fills.length > 0) {
    for (let i = 0; i < fills.length; i++) {
      const hex = getHexFromFill(fills[i] as SolidPaint);
      if (hex) {
        selectedHex = hex;
        break;
      }
    }
  }
  
  // If no fill, try to get text color (for text layers)
  if (!selectedHex && node.type === 'TEXT') {
    const textFills = (node as TextNode).fills;
    if (textFills && Array.isArray(textFills) && textFills.length > 0) {
      for (let j = 0; j < textFills.length; j++) {
        const textHex = getHexFromFill(textFills[j] as SolidPaint);
        if (textHex) {
          selectedHex = textHex;
          break;
        }
      }
    }
  }
  
  if (!selectedHex) {
    figma.ui.postMessage({ type: "selection-error", error: "Selected layer has no fill or text color. Select a layer with a solid color fill or text." });
    return;
  }
  
  // Find background layer
  const backgroundInfo = findBackgroundLayer(node);
  
  // Detect component type for preview
  let componentType = 'text'; // default
  const nodeType = node.type;
  const nodeName = node.name.toLowerCase();
  const hasFill = fills && Array.isArray(fills) && fills.length > 0;
  
  if (nodeType === 'FRAME' || nodeType === 'COMPONENT' || nodeType === 'INSTANCE' || nodeType === 'GROUP') {
    // Check if it's a chip, card, button, etc. based on name
    if (nodeName.indexOf('chip') !== -1) {
      componentType = 'chip';
    } else if (nodeName.indexOf('card') !== -1) {
      componentType = 'card';
    } else if (nodeName.indexOf('button') !== -1) {
      componentType = 'button';
    } else if (hasFill) {
      // If it has a fill, it's likely a card/container
      componentType = 'card';
    } else {
      componentType = 'container';
    }
  } else if (nodeType === 'TEXT') {
    componentType = 'text';
  } else if (hasFill) {
    // Other elements with fills (rectangles, etc.)
    componentType = 'card';
  }
  
  figma.ui.postMessage({ 
    type: "selection-color", 
    hex: selectedHex, 
    layerName: node.name,
    backgroundHex: backgroundInfo.hex,
    backgroundSource: backgroundInfo.source,
    backgroundLayerName: backgroundInfo.layerName,
    componentType: componentType,
    nodeType: nodeType
  });
}

// Auto-fetch color when selection changes
figma.on("selectionchange", () => {
  getColorFromSelection();
});

figma.ui.onmessage = (msg: { type: string; mode?: string }) => {
  if (msg.type === "cancel") {
    figma.closePlugin();
  }
  if (msg.type === "ready") {
    figma.ui.postMessage({ type: "init", tokens: colorTokens });
    // Auto-fetch on initial load if something is selected
    getColorFromSelection();
  }
  if (msg.type === "get-selection") {
    getColorFromSelection();
  }
  if (msg.type === "suggest-background") {
    const selection = figma.currentPage.selection;
    if (selection.length === 0) {
      figma.ui.postMessage({ 
        type: "background-suggested", 
        mode: msg.mode, 
        hex: msg.mode === "light" ? "#FFFFFF" : "#0D0D0D" 
      });
      return;
    }
    const node = selection[0];
    const backgroundInfo = findBackgroundLayer(node);
    figma.ui.postMessage({ 
      type: "background-suggested", 
      mode: msg.mode, 
      hex: backgroundInfo.hex 
    });
  }
};
