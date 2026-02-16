import { Colors } from './colors';
import { Spacing } from './spacing';

export * from './colors';
export * from './spacing';

export const Theme = {
  colors: Colors,
  spacing: Spacing,
} as const;
