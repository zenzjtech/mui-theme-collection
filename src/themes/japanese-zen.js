/**
 * Japanese Zen Theme for MUI
 * Inspired by Zen Buddhism, minimalism, tea ceremonies, and the concept of non-doing (Wu Wei)
 */
export const japaneseZen = {
  name: 'Japanese Zen',
  id: 'japanese-zen',
  description: 'A serene theme inspired by Zen Buddhism, emphasizing minimalism, tranquility, and the beauty of simplicity.',
  category: 'cultural',
  referenceUrls: ['https://en.wikipedia.org/wiki/Japanese_tea_ceremony', 'https://en.wikipedia.org/wiki/Zen'],
  tags: ['light', 'minimalist', 'serene', 'zen', 'buddhism', 'tea', 'non-doing', 'japanese', 'cultural'],
  theme: {
    palette: {
      mode: 'light',
      primary: {
        main: '#2d5016',
        light: '#4a7c2a',
        dark: '#1a3a0d',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#8b4513',
        light: '#b8651a',
        dark: '#5d2a0c',
        contrastText: '#ffffff',
      },
      error: {
        main: '#8b2635',
        light: '#b33d4e',
        dark: '#661b26',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#d2691e',
        light: '#e6934a',
        dark: '#a05015',
        contrastText: '#ffffff',
      },
      info: {
        main: '#4682b4',
        light: '#6ba3cc',
        dark: '#2e5a7d',
        contrastText: '#ffffff',
      },
      success: {
        main: '#228b22',
        light: '#4caf50',
        dark: '#176817',
        contrastText: '#ffffff',
      },
      grey: {
        50: '#fafafa',
        100: '#f5f5f5',
        200: '#eeeeee',
        300: '#e0e0e0',
        400: '#bdbdbd',
        500: '#9e9e9e',
        600: '#757575',
        700: '#616161',
        800: '#424242',
        900: '#212121',
        A100: '#d5d5d5',
        A200: '#aaaaaa',
        A400: '#303030',
        A700: '#616161',
      },
      contrastThreshold: 3,
      tonalOffset: 0.2,
      text: {
        primary: '#2d5016',
        secondary: '#5d2a0c',
        disabled: '#9e9e9e',
      },
      divider: '#e0e0e0',
      background: {
        paper: '#fefefe',
        default: '#f8f8f6',
      },
      action: {
        active: '#2d5016',
        hover: 'rgba(45, 80, 22, 0.04)',
        hoverOpacity: 0.04,
        selected: 'rgba(45, 80, 22, 0.08)',
        selectedOpacity: 0.08,
        disabled: 'rgba(45, 80, 22, 0.26)',
        disabledBackground: 'rgba(45, 80, 22, 0.12)',
        disabledOpacity: 0.38,
        focus: 'rgba(45, 80, 22, 0.12)',
        focusOpacity: 0.12,
        activatedOpacity: 0.16,
      },
    },
    typography: {
      fontFamily: '"Noto Sans JP", "Hiragino Sans", "Meiryo", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 300,
        lineHeight: 1.2,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 300,
        lineHeight: 1.25,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 300,
        lineHeight: 1.3,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 400,
        lineHeight: 1.35,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 400,
        lineHeight: 1.4,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 400,
        lineHeight: 1.45,
      },
      subtitle1: {
        fontSize: '1rem',
        fontWeight: 300,
      },
      subtitle2: {
        fontSize: '0.875rem',
        fontWeight: 400,
      },
      body1: {
        fontSize: '1rem',
        fontWeight: 300,
      },
      body2: {
        fontSize: '0.875rem',
        fontWeight: 300,
      },
      button: {
        fontSize: '0.875rem',
        fontWeight: 400,
        textTransform: 'none',
      },
      caption: {
        fontSize: '0.75rem',
        fontWeight: 300,
      },
      overline: {
        fontSize: '0.75rem',
        fontWeight: 300,
        textTransform: 'uppercase',
      },
    },
    spacing: 8,
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 960,
        lg: 1280,
        xl: 1920,
      },
    },
    shadows: [
      'none',
      '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)',
      '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)',
      '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)',
      '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)',
      '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)',
      '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)',
      '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)',
      '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)',
      '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)',
      '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)',
      '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)',
      '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)',
      '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)',
      '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)',
      '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)',
      '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)',
      '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)',
      '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)',
      '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)',
      '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)',
      '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)',
      '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)',
      '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)',
      '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)',
    ],
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#fefefe',
            color: '#2d5016',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            textTransform: 'none',
          },
        },
      },
    },
  },
};
