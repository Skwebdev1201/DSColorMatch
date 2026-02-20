// DS Color Match – find the closest design system token for a hex color

figma.showUI(__html__, { width: 320, height: 380 });

import { colorTokens } from "./design-tokens";

figma.ui.onmessage = (msg: { type: string }) => {
  if (msg.type === "cancel") {
    figma.closePlugin();
  }
  if (msg.type === "ready") {
    figma.ui.postMessage({ type: "init", tokens: colorTokens });
  }
};
