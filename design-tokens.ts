/**
 * Design system color tokens.
 * Add or edit tokens here to match your design system.
 * Format: token name and hex (with or without #).
 */

export interface ColorToken {
  name: string;
  hex: string;
}

export const colorTokens: ColorToken[] = [
  // Neutrals / Gray
  { name: "neutral.0", hex: "#FFFFFF" },
  { name: "neutral.50", hex: "#FAFAFA" },
  { name: "neutral.100", hex: "#F5F5F5" },
  { name: "neutral.200", hex: "#E5E5E5" },
  { name: "neutral.300", hex: "#D4D4D4" },
  { name: "neutral.400", hex: "#A3A3A3" },
  { name: "neutral.500", hex: "#737373" },
  { name: "neutral.600", hex: "#525252" },
  { name: "neutral.700", hex: "#404040" },
  { name: "neutral.800", hex: "#262626" },
  { name: "neutral.900", hex: "#171717" },
  { name: "neutral.950", hex: "#0A0A0A" },
  // Primary
  { name: "primary.50", hex: "#EFF6FF" },
  { name: "primary.100", hex: "#DBEAFE" },
  { name: "primary.200", hex: "#BFDBFE" },
  { name: "primary.300", hex: "#93C5FD" },
  { name: "primary.400", hex: "#60A5FA" },
  { name: "primary.500", hex: "#3B82F6" },
  { name: "primary.600", hex: "#2563EB" },
  { name: "primary.700", hex: "#1D4ED8" },
  { name: "primary.800", hex: "#1E40AF" },
  { name: "primary.900", hex: "#1E3A8A" },
  // Success
  { name: "success.50", hex: "#ECFDF5" },
  { name: "success.500", hex: "#10B981" },
  { name: "success.700", hex: "#047857" },
  // Warning
  { name: "warning.50", hex: "#FFFBEB" },
  { name: "warning.500", hex: "#F59E0B" },
  { name: "warning.700", hex: "#B45309" },
  // Error / Danger
  { name: "error.50", hex: "#FEF2F2" },
  { name: "error.500", hex: "#EF4444" },
  { name: "error.700", hex: "#B91C1C" },
];
