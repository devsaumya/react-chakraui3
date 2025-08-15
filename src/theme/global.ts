export const globalCss = {
  ':root': {
    colorPalette: 'brand',
  },
  html: {
    scrollBehavior: 'smooth',
  },
  body: {
    minHeight: '100vh',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
    textRendering: 'optimizeLegibility',
    bg: 'app.bg',
    color: 'app.fg',
    fontFamily: '{fonts.body}',
  },
  '.body': {
    overflowY: 'scroll',
  },
  '#nprogress': {
    pointerEvents: 'none',
  },
  '#nprogress .bar': {
    background: 'green.200',
    position: 'fixed',
    zIndex: '1031',
    top: 0,
    left: 0,
    width: '100%',
    height: '2px',
  },
};
