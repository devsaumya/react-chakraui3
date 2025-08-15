import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

import { colors } from './tokens/colors';
import { fonts } from './tokens/fonts';
import { radii } from './tokens/radii';
import { spacing } from './tokens/spacing';
import { sizes } from './tokens/sizes';
import { shadows } from './tokens/shadows';

import { semanticColors } from './semantic-tokens/colors';
import { globalCss as baseGlobalCss } from './global';

const mergedGlobalCss = {
  ...baseGlobalCss,
  // Keep a single :root; do not inject font variables here in Vite
  ':root': {
    ...(baseGlobalCss[':root'] ?? {}),
    colorPalette: 'brand',
  },
};

const config = defineConfig({
  globalCss: mergedGlobalCss,
  theme: {
    tokens: {
      colors,
      fonts,
      radii,
      spacing,
      sizes,
      shadows,
    },
    semanticTokens: {
      colors: semanticColors,
    },
  },
});

export const system = createSystem(defaultConfig, config);
