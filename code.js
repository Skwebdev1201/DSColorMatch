// DS Color Match – find the closest primitive (Base.value.tokens) for a hex color
var primitiveTokens = [
  {
    "name": "Base.Color.Purple.50",
    "hex": "#f3e9fd"
  },
  {
    "name": "Base.Color.Purple.75",
    "hex": "#ede0ff"
  },
  {
    "name": "Base.Color.Purple.100",
    "hex": "#e3cdfb"
  },
  {
    "name": "Base.Color.Purple.200",
    "hex": "#c494f7"
  },
  {
    "name": "Base.Color.Purple.300",
    "hex": "#a55bf2"
  },
  {
    "name": "Base.Color.Purple.400",
    "hex": "#8522ee"
  },
  {
    "name": "Base.Color.Purple.500",
    "hex": "#670fc4"
  },
  {
    "name": "Base.Color.Purple.600",
    "hex": "#580da8"
  },
  {
    "name": "Base.Color.Purple.700",
    "hex": "#3a086f"
  },
  {
    "name": "Base.Color.Purple.800",
    "hex": "#2b0652"
  },
  {
    "name": "Base.Color.Purple.900",
    "hex": "#240544"
  },
  {
    "name": "Base.Color.MerchandiseGold.50",
    "hex": "#fcf9f5"
  },
  {
    "name": "Base.Color.MerchandiseGold.100",
    "hex": "#f5ecdf"
  },
  {
    "name": "Base.Color.MerchandiseGold.200",
    "hex": "#f0e3cf"
  },
  {
    "name": "Base.Color.MerchandiseGold.300",
    "hex": "#e9d7b9"
  },
  {
    "name": "Base.Color.MerchandiseGold.400",
    "hex": "#e5cfac"
  },
  {
    "name": "Base.Color.MerchandiseGold.500",
    "hex": "#dec397"
  },
  {
    "name": "Base.Color.MerchandiseGold.600",
    "hex": "#cab189"
  },
  {
    "name": "Base.Color.MerchandiseGold.700",
    "hex": "#9e8a6b"
  },
  {
    "name": "Base.Color.MerchandiseGold.800",
    "hex": "#7a6b53"
  },
  {
    "name": "Base.Color.MerchandiseGold.900",
    "hex": "#5d523f"
  },
  {
    "name": "Base.Color.Grey.25",
    "hex": "#fafafa"
  },
  {
    "name": "Base.Color.Grey.50",
    "hex": "#f6f6f6"
  },
  {
    "name": "Base.Color.Grey.100",
    "hex": "#f0f0f0"
  },
  {
    "name": "Base.Color.Grey.200",
    "hex": "#e6e6e6"
  },
  {
    "name": "Base.Color.Grey.300",
    "hex": "#d1d1d1"
  },
  {
    "name": "Base.Color.Grey.400",
    "hex": "#bdbdbd"
  },
  {
    "name": "Base.Color.Grey.500",
    "hex": "#a0a0a0"
  },
  {
    "name": "Base.Color.Grey.600",
    "hex": "#878787"
  },
  {
    "name": "Base.Color.Grey.700",
    "hex": "#6b6b6b"
  },
  {
    "name": "Base.Color.Grey.800",
    "hex": "#424242"
  },
  {
    "name": "Base.Color.Grey.900",
    "hex": "#1f1f1f"
  },
  {
    "name": "Base.Color.Light_Purple.50",
    "hex": "#f4f0f9"
  },
  {
    "name": "Base.Color.Light_Purple.100",
    "hex": "#eee9f6"
  },
  {
    "name": "Base.Color.Light_Purple.200",
    "hex": "#d8ccea"
  },
  {
    "name": "Base.Color.Light_Purple.300",
    "hex": "#c1afde"
  },
  {
    "name": "Base.Color.Light_Purple.400",
    "hex": "#ab92d2"
  },
  {
    "name": "Base.Color.Light_Purple.500",
    "hex": "#9575c7"
  },
  {
    "name": "Base.Color.Light_Purple.600",
    "hex": "#7e58bb"
  },
  {
    "name": "Base.Color.Light_Purple.700",
    "hex": "#6b44a5"
  },
  {
    "name": "Base.Color.Light_Purple.800",
    "hex": "#583889"
  },
  {
    "name": "Base.Color.Light_Purple.900",
    "hex": "#4e327b"
  },
  {
    "name": "Base.Color.Light_Purple.A60",
    "hex": "#4e327b"
  },
  {
    "name": "Base.Color.Red.50",
    "hex": "#fff0f2"
  },
  {
    "name": "Base.Color.Red.100",
    "hex": "#fdd9d8"
  },
  {
    "name": "Base.Color.Red.200",
    "hex": "#f99090"
  },
  {
    "name": "Base.Color.Red.300",
    "hex": "#f36565"
  },
  {
    "name": "Base.Color.Red.400",
    "hex": "#ef5350"
  },
  {
    "name": "Base.Color.Red.500",
    "hex": "#ec3e3e"
  },
  {
    "name": "Base.Color.Red.600",
    "hex": "#e53935"
  },
  {
    "name": "Base.Color.Red.700",
    "hex": "#d32f2f"
  },
  {
    "name": "Base.Color.Red.800",
    "hex": "#c62828"
  },
  {
    "name": "Base.Color.Red.900",
    "hex": "#b71c1c"
  },
  {
    "name": "Base.Color.Red.A25",
    "hex": "#d32f2f"
  },
  {
    "name": "Base.Color.Red.A40",
    "hex": "#d32f2f"
  },
  {
    "name": "Base.Color.Red.A60",
    "hex": "#d32f2f"
  },
  {
    "name": "Base.Color.Green.50",
    "hex": "#e8f5e9"
  },
  {
    "name": "Base.Color.Green.100",
    "hex": "#c8e6c9"
  },
  {
    "name": "Base.Color.Green.200",
    "hex": "#a5d6a7"
  },
  {
    "name": "Base.Color.Green.300",
    "hex": "#81c784"
  },
  {
    "name": "Base.Color.Green.400",
    "hex": "#66bb6a"
  },
  {
    "name": "Base.Color.Green.500",
    "hex": "#4caf50"
  },
  {
    "name": "Base.Color.Green.600",
    "hex": "#389e0d"
  },
  {
    "name": "Base.Color.Green.700",
    "hex": "#388e3c"
  },
  {
    "name": "Base.Color.Green.800",
    "hex": "#2e7d32"
  },
  {
    "name": "Base.Color.Green.900",
    "hex": "#1b5e20"
  },
  {
    "name": "Base.Color.Green.A40",
    "hex": "#2e7d32"
  },
  {
    "name": "Base.Color.Orange.50",
    "hex": "#fff6f0"
  },
  {
    "name": "Base.Color.Orange.100",
    "hex": "#ffe2bd"
  },
  {
    "name": "Base.Color.Orange.200",
    "hex": "#ffcf8b"
  },
  {
    "name": "Base.Color.Orange.300",
    "hex": "#ffbb59"
  },
  {
    "name": "Base.Color.Orange.400",
    "hex": "#ffa726"
  },
  {
    "name": "Base.Color.Orange.500",
    "hex": "#f1901c"
  },
  {
    "name": "Base.Color.Orange.600",
    "hex": "#e37813"
  },
  {
    "name": "Base.Color.Orange.700",
    "hex": "#d5610a"
  },
  {
    "name": "Base.Color.Orange.800",
    "hex": "#c74900"
  },
  {
    "name": "Base.Color.Orange.900",
    "hex": "#b44200"
  },
  {
    "name": "Base.Color.Orange.A40",
    "hex": "#e37813"
  },
  {
    "name": "Base.Color.Lime_Green.50",
    "hex": "#fcffe6"
  },
  {
    "name": "Base.Color.Lime_Green.100",
    "hex": "#f4ffb8"
  },
  {
    "name": "Base.Color.Lime_Green.200",
    "hex": "#eaff8f"
  },
  {
    "name": "Base.Color.Lime_Green.300",
    "hex": "#d3f261"
  },
  {
    "name": "Base.Color.Lime_Green.400",
    "hex": "#bae637"
  },
  {
    "name": "Base.Color.Lime_Green.500",
    "hex": "#a0d911"
  },
  {
    "name": "Base.Color.Lime_Green.600",
    "hex": "#7cb305"
  },
  {
    "name": "Base.Color.Lime_Green.700",
    "hex": "#5b8c00"
  },
  {
    "name": "Base.Color.Lime_Green.800",
    "hex": "#3f6600"
  },
  {
    "name": "Base.Color.Lime_Green.900",
    "hex": "#254000"
  },
  {
    "name": "Base.Color.Magenta.50",
    "hex": "#fff0f6"
  },
  {
    "name": "Base.Color.Magenta.100",
    "hex": "#ffd6e7"
  },
  {
    "name": "Base.Color.Magenta.200",
    "hex": "#ffadd2"
  },
  {
    "name": "Base.Color.Magenta.300",
    "hex": "#ff85c0"
  },
  {
    "name": "Base.Color.Magenta.400",
    "hex": "#f759ab"
  },
  {
    "name": "Base.Color.Magenta.500",
    "hex": "#eb2f96"
  },
  {
    "name": "Base.Color.Magenta.600",
    "hex": "#c41d7f"
  },
  {
    "name": "Base.Color.Magenta.700",
    "hex": "#9e1068"
  },
  {
    "name": "Base.Color.Magenta.800",
    "hex": "#780650"
  },
  {
    "name": "Base.Color.Magenta.900",
    "hex": "#520339"
  },
  {
    "name": "Base.Color.Magenta.A40",
    "hex": "#c41d7f"
  },
  {
    "name": "Base.Color.Cyan.50",
    "hex": "#e6fffb"
  },
  {
    "name": "Base.Color.Cyan.100",
    "hex": "#b5f5ec"
  },
  {
    "name": "Base.Color.Cyan.200",
    "hex": "#87e8de"
  },
  {
    "name": "Base.Color.Cyan.300",
    "hex": "#5cdbd3"
  },
  {
    "name": "Base.Color.Cyan.400",
    "hex": "#36cfc9"
  },
  {
    "name": "Base.Color.Cyan.500",
    "hex": "#13c2c2"
  },
  {
    "name": "Base.Color.Cyan.600",
    "hex": "#08979c"
  },
  {
    "name": "Base.Color.Cyan.700",
    "hex": "#006d75"
  },
  {
    "name": "Base.Color.Cyan.800",
    "hex": "#00474f"
  },
  {
    "name": "Base.Color.Cyan.900",
    "hex": "#002329"
  },
  {
    "name": "Base.Color.Cyan.A40",
    "hex": "#08979c"
  },
  {
    "name": "Base.Color.Geek_Blue.50",
    "hex": "#f0f5ff"
  },
  {
    "name": "Base.Color.Geek_Blue.100",
    "hex": "#d6e4ff"
  },
  {
    "name": "Base.Color.Geek_Blue.200",
    "hex": "#adc6ff"
  },
  {
    "name": "Base.Color.Geek_Blue.300",
    "hex": "#85a5ff"
  },
  {
    "name": "Base.Color.Geek_Blue.400",
    "hex": "#597ef7"
  },
  {
    "name": "Base.Color.Geek_Blue.500",
    "hex": "#2f54eb"
  },
  {
    "name": "Base.Color.Geek_Blue.600",
    "hex": "#1d39c4"
  },
  {
    "name": "Base.Color.Geek_Blue.700",
    "hex": "#10239e"
  },
  {
    "name": "Base.Color.Geek_Blue.800",
    "hex": "#061178"
  },
  {
    "name": "Base.Color.Geek_Blue.900",
    "hex": "#030852"
  },
  {
    "name": "Base.Color.Geek_Blue.A25",
    "hex": "#1d39c4"
  },
  {
    "name": "Base.Color.Geek_Blue.A40",
    "hex": "#1d39c4"
  },
  {
    "name": "Base.Color.Blue.50",
    "hex": "#e6f7ff"
  },
  {
    "name": "Base.Color.Blue.100",
    "hex": "#bae7ff"
  },
  {
    "name": "Base.Color.Blue.200",
    "hex": "#91d5ff"
  },
  {
    "name": "Base.Color.Blue.300",
    "hex": "#69c0ff"
  },
  {
    "name": "Base.Color.Blue.400",
    "hex": "#40a9ff"
  },
  {
    "name": "Base.Color.Blue.500",
    "hex": "#1890ff"
  },
  {
    "name": "Base.Color.Blue.600",
    "hex": "#096dd9"
  },
  {
    "name": "Base.Color.Blue.700",
    "hex": "#0050b3"
  },
  {
    "name": "Base.Color.Blue.800",
    "hex": "#003a8c"
  },
  {
    "name": "Base.Color.Blue.900",
    "hex": "#002766"
  },
  {
    "name": "Base.Color.Blue.A40",
    "hex": "#0050b3"
  },
  {
    "name": "Base.Color.Yellow.50",
    "hex": "#feffe6"
  },
  {
    "name": "Base.Color.Yellow.100",
    "hex": "#ffffb8"
  },
  {
    "name": "Base.Color.Yellow.200",
    "hex": "#fffb8f"
  },
  {
    "name": "Base.Color.Yellow.300",
    "hex": "#fff566"
  },
  {
    "name": "Base.Color.Yellow.400",
    "hex": "#ffec3d"
  },
  {
    "name": "Base.Color.Yellow.500",
    "hex": "#fadb14"
  },
  {
    "name": "Base.Color.Yellow.600",
    "hex": "#d4b106"
  },
  {
    "name": "Base.Color.Yellow.700",
    "hex": "#ad8b00"
  },
  {
    "name": "Base.Color.Yellow.800",
    "hex": "#876800"
  },
  {
    "name": "Base.Color.Yellow.900",
    "hex": "#614700"
  },
  {
    "name": "Base.Color.Gold.50",
    "hex": "#fffbe6"
  },
  {
    "name": "Base.Color.Gold.100",
    "hex": "#fff1b8"
  },
  {
    "name": "Base.Color.Gold.200",
    "hex": "#ffe58f"
  },
  {
    "name": "Base.Color.Gold.300",
    "hex": "#ffd666"
  },
  {
    "name": "Base.Color.Gold.400",
    "hex": "#ffc53d"
  },
  {
    "name": "Base.Color.Gold.500",
    "hex": "#faad14"
  },
  {
    "name": "Base.Color.Gold.600",
    "hex": "#d48806"
  },
  {
    "name": "Base.Color.Gold.700",
    "hex": "#ad6800"
  },
  {
    "name": "Base.Color.Gold.800",
    "hex": "#874d00"
  },
  {
    "name": "Base.Color.Gold.900",
    "hex": "#613400"
  },
  {
    "name": "Base.Color.Silver.50",
    "hex": "#f5f8fa"
  },
  {
    "name": "Base.Color.Silver.100",
    "hex": "#e1e9ef"
  },
  {
    "name": "Base.Color.Silver.200",
    "hex": "#d2dfe7"
  },
  {
    "name": "Base.Color.Silver.300",
    "hex": "#bdd0dc"
  },
  {
    "name": "Base.Color.Silver.400",
    "hex": "#b1c7d5"
  },
  {
    "name": "Base.Color.Silver.500",
    "hex": "#9db9cb"
  },
  {
    "name": "Base.Color.Silver.600",
    "hex": "#8fa8b9"
  },
  {
    "name": "Base.Color.Silver.700",
    "hex": "#6f8390"
  },
  {
    "name": "Base.Color.Silver.800",
    "hex": "#566670"
  },
  {
    "name": "Base.Color.Silver.900",
    "hex": "#424e55"
  },
  {
    "name": "Base.Color.Brown.50",
    "hex": "#f2eeed"
  },
  {
    "name": "Base.Color.Brown.100",
    "hex": "#d5cac6"
  },
  {
    "name": "Base.Color.Brown.200",
    "hex": "#c1b1ab"
  },
  {
    "name": "Base.Color.Brown.300",
    "hex": "#a58d84"
  },
  {
    "name": "Base.Color.Brown.400",
    "hex": "#94776d"
  },
  {
    "name": "Base.Color.Brown.500",
    "hex": "#795548"
  },
  {
    "name": "Base.Color.Brown.600",
    "hex": "#6e4d42"
  },
  {
    "name": "Base.Color.Brown.700",
    "hex": "#563c33"
  },
  {
    "name": "Base.Color.Brown.800",
    "hex": "#432f28"
  },
  {
    "name": "Base.Color.Brown.900",
    "hex": "#33241e"
  },
  {
    "name": "Base.Color.Steel_Blue.50",
    "hex": "#eff2f3"
  },
  {
    "name": "Base.Color.Steel_Blue.100",
    "hex": "#ced7db"
  },
  {
    "name": "Base.Color.Steel_Blue.200",
    "hex": "#b6c3ca"
  },
  {
    "name": "Base.Color.Steel_Blue.300",
    "hex": "#94a8b1"
  },
  {
    "name": "Base.Color.Steel_Blue.400",
    "hex": "#8097a2"
  },
  {
    "name": "Base.Color.Steel_Blue.500",
    "hex": "#607d8b"
  },
  {
    "name": "Base.Color.Steel_Blue.600",
    "hex": "#57727e"
  },
  {
    "name": "Base.Color.Steel_Blue.700",
    "hex": "#445963"
  },
  {
    "name": "Base.Color.Steel_Blue.800",
    "hex": "#35454c"
  },
  {
    "name": "Base.Color.Steel_Blue.900",
    "hex": "#28353a"
  },
  {
    "name": "Base.Color.Steel_Blue.A40",
    "hex": "#607d8b"
  },
  {
    "name": "Base.Color.Neutral.White",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.Black",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A90",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A80",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A70",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A60",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A50",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A40",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A30",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A20",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A15",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A10",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A05",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.Black_A00",
    "hex": "#000000"
  },
  {
    "name": "Base.Color.Neutral.White_A90",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A80",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A70",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A60",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A50",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A40",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A30",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A20",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A15",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A10",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A05",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Neutral.White_A00",
    "hex": "#ffffff"
  },
  {
    "name": "Base.Color.Dark_Grey.50",
    "hex": "#f0f0f0"
  },
  {
    "name": "Base.Color.Dark_Grey.100",
    "hex": "#dedede"
  },
  {
    "name": "Base.Color.Dark_Grey.200",
    "hex": "#b8b8b8"
  },
  {
    "name": "Base.Color.Dark_Grey.300",
    "hex": "#999999"
  },
  {
    "name": "Base.Color.Dark_Grey.400",
    "hex": "#808080"
  },
  {
    "name": "Base.Color.Dark_Grey.500",
    "hex": "#616161"
  },
  {
    "name": "Base.Color.Dark_Grey.600",
    "hex": "#333333"
  },
  {
    "name": "Base.Color.Dark_Grey.700",
    "hex": "#262626"
  },
  {
    "name": "Base.Color.Dark_Grey.800",
    "hex": "#191919"
  },
  {
    "name": "Base.Color.Dark_Grey.900",
    "hex": "#0d0d0d"
  }
];
figma.showUI(__html__, { width: 700, height: 600 });

// Helper function to extract hex color from a fill
function getHexFromFill(fill) {
  if (fill.type === "SOLID" && fill.visible !== false) {
    var r = Math.round(fill.color.r * 255);
    var g = Math.round(fill.color.g * 255);
    var b = Math.round(fill.color.b * 255);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  }
  return null;
}

// Find background layer using multiple strategies
function findBackgroundLayer(node) {
  // Strategy 1: Check if the node itself is a frame/group with a background
  // (useful for topmost layers that contain other elements)
  if (('fills' in node) && (node.type === 'FRAME' || node.type === 'GROUP' || node.type === 'COMPONENT' || node.type === 'INSTANCE')) {
    var selfFills = node.fills;
    if (selfFills && Array.isArray(selfFills) && selfFills.length > 0) {
      for (var i = 0; i < selfFills.length; i++) {
        var hex = getHexFromFill(selfFills[i]);
        if (hex) {
          return { hex: hex, source: 'self', layerName: node.name + ' (self)' };
        }
      }
    }
  }
  
  // Strategy 2: Check parent if it has a fill
  if (node.parent && 'fills' in node.parent) {
    var parentFills = node.parent.fills;
    if (parentFills && Array.isArray(parentFills) && parentFills.length > 0) {
      for (var j = 0; j < parentFills.length; j++) {
        var parentHex = getHexFromFill(parentFills[j]);
        if (parentHex) {
          return { hex: parentHex, source: 'parent', layerName: node.parent.name };
        }
      }
    }
  }
  
  // Strategy 3: Check siblings below (layers behind this one)
  if (node.parent && 'children' in node.parent) {
    var siblings = node.parent.children;
    var currentIndex = siblings.indexOf(node);
    // Check layers below (behind) this one
    for (var k = currentIndex + 1; k < siblings.length; k++) {
      var sibling = siblings[k];
      if ('fills' in sibling && sibling.visible !== false) {
        var siblingFills = sibling.fills;
        if (siblingFills && Array.isArray(siblingFills) && siblingFills.length > 0) {
          for (var l = 0; l < siblingFills.length; l++) {
            var siblingHex = getHexFromFill(siblingFills[l]);
            if (siblingHex) {
              return { hex: siblingHex, source: 'sibling-below', layerName: sibling.name };
            }
          }
        }
      }
    }
  }
  
  // Strategy 4: Check siblings above (layers in front) - sometimes they might be backgrounds
  // This is less common but can happen with overlapping layers
  if (node.parent && 'children' in node.parent) {
    var siblingsAbove = node.parent.children;
    var currentIdx = siblingsAbove.indexOf(node);
    // Check layers above (in front) this one - but only if they're large enough to be backgrounds
    for (var m = currentIdx - 1; m >= 0; m--) {
      var siblingAbove = siblingsAbove[m];
      if ('fills' in siblingAbove && siblingAbove.visible !== false) {
        // Check if this sibling covers a significant area (likely a background)
        var siblingFillsAbove = siblingAbove.fills;
        if (siblingFillsAbove && Array.isArray(siblingFillsAbove) && siblingFillsAbove.length > 0) {
          for (var n = 0; n < siblingFillsAbove.length; n++) {
            var siblingHexAbove = getHexFromFill(siblingFillsAbove[n]);
            if (siblingHexAbove) {
              // Check if sibling is larger (likely a background)
              if ('width' in siblingAbove && 'height' in siblingAbove && 'width' in node && 'height' in node) {
                var siblingArea = siblingAbove.width * siblingAbove.height;
                var nodeArea = node.width * node.height;
                if (siblingArea >= nodeArea * 0.8) { // Sibling is at least 80% of node's size
                  return { hex: siblingHexAbove, source: 'sibling-above', layerName: siblingAbove.name };
                }
              }
            }
          }
        }
      }
    }
  }
  
  // Strategy 5: Check if parent is a page - look for page-level backgrounds
  // (Figma pages don't have fills, but we can check for large background frames)
  if (node.parent && node.parent.type === 'PAGE') {
    var pageChildren = node.parent.children;
    // Look for large frames that might be backgrounds
    for (var p = 0; p < pageChildren.length; p++) {
      var pageChild = pageChildren[p];
      if (pageChild !== node && 'fills' in pageChild && pageChild.visible !== false) {
        var pageChildFills = pageChild.fills;
        if (pageChildFills && Array.isArray(pageChildFills) && pageChildFills.length > 0) {
          for (var q = 0; q < pageChildFills.length; q++) {
            var pageChildHex = getHexFromFill(pageChildFills[q]);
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
    var selection = figma.currentPage.selection;
    if (selection.length === 0) {
      figma.ui.postMessage({ type: "selection-error", error: "No layer selected. Please select a layer with a fill color." });
      return;
    }
    var node = selection[0];
  
  // Get the selected layer's color (foreground/text color)
    var fills = node.fills;
  var selectedHex = null;
  var hasFill = false;
  
  if (fills && Array.isArray(fills) && fills.length > 0) {
    hasFill = true;
    for (var i = 0; i < fills.length; i++) {
      var hex = getHexFromFill(fills[i]);
      if (hex) {
        selectedHex = hex;
        break;
      }
    }
  }
  
  // If no fill, try to get text color (for text layers)
  if (!selectedHex && node.type === 'TEXT') {
    if (node.fills && Array.isArray(node.fills) && node.fills.length > 0) {
      for (var j = 0; j < node.fills.length; j++) {
        var textHex = getHexFromFill(node.fills[j]);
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
  var backgroundInfo = findBackgroundLayer(node);
  
  // Detect component type for preview
  var componentType = 'text'; // default
  var nodeType = node.type;
  var nodeName = node.name.toLowerCase();
  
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
figma.on("selectionchange", function() {
  getColorFromSelection();
});

figma.ui.onmessage = function (msg) {
  if (msg.type === "cancel") {
    figma.closePlugin();
  }
  if (msg.type === "ready") {
    figma.ui.postMessage({ type: "init", tokens: primitiveTokens });
    // Auto-fetch on initial load if something is selected
    getColorFromSelection();
  }
  if (msg.type === "get-selection") {
    getColorFromSelection();
  }
  if (msg.type === "suggest-background") {
    var selection = figma.currentPage.selection;
    if (selection.length === 0) {
      figma.ui.postMessage({ 
        type: "background-suggested", 
        mode: msg.mode, 
        hex: msg.mode === "light" ? "#FFFFFF" : "#0D0D0D" 
      });
      return;
    }
    var node = selection[0];
    var backgroundInfo = findBackgroundLayer(node);
    figma.ui.postMessage({ 
      type: "background-suggested", 
      mode: msg.mode, 
      hex: backgroundInfo.hex 
    });
  }
};

