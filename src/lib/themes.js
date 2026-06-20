export const themes = {
  classic: {
    name: '经典',
    colors: {
      background: '#f5f5f5',
      surface: '#ffffff',
      text: '#333333',
      textSecondary: '#666666',
      primary: '#4a90d9',
      border: '#cccccc',
      borderThick: '#333333',
      cellBackground: '#ffffff',
      cellSelected: '#c8e0f4',
      cellHighlight: '#e8f4fc',
      cellSameNumber: '#e0e0e0',
      cellInitial: '#f0f0f0',
      textInitial: '#333333',
      textUser: '#4a90d9',
      textError: '#e74c3c',
      textNote: '#888888',
      button: '#4a90d9',
      buttonText: '#ffffff'
    }
  },
  dark: {
    name: '暗黑',
    colors: {
      background: '#1a1a2e',
      surface: '#16213e',
      text: '#e8e8e8',
      textSecondary: '#a0a0a0',
      primary: '#00d9ff',
      border: '#3a3a5c',
      borderThick: '#00d9ff',
      cellBackground: '#0f3460',
      cellSelected: '#1a5276',
      cellHighlight: '#1b3a5f',
      cellSameNumber: '#1c4e6e',
      cellInitial: '#0a2342',
      textInitial: '#e8e8e8',
      textUser: '#00d9ff',
      textError: '#ff6b6b',
      textNote: '#6a8ca8',
      button: '#00d9ff',
      buttonText: '#1a1a2e'
    }
  },
  ocean: {
    name: '海洋',
    colors: {
      background: '#e0f7fa',
      surface: '#ffffff',
      text: '#006064',
      textSecondary: '#00838f',
      primary: '#00acc1',
      border: '#b2ebf2',
      borderThick: '#006064',
      cellBackground: '#ffffff',
      cellSelected: '#80deea',
      cellHighlight: '#e0f7fa',
      cellSameNumber: '#b2ebf2',
      cellInitial: '#e0f7fa',
      textInitial: '#006064',
      textUser: '#00838f',
      textError: '#d32f2f',
      textNote: '#546e7a',
      button: '#00acc1',
      buttonText: '#ffffff'
    }
  },
  forest: {
    name: '森林',
    colors: {
      background: '#e8f5e9',
      surface: '#ffffff',
      text: '#1b5e20',
      textSecondary: '#388e3c',
      primary: '#4caf50',
      border: '#a5d6a7',
      borderThick: '#1b5e20',
      cellBackground: '#ffffff',
      cellSelected: '#a5d6a7',
      cellHighlight: '#e8f5e9',
      cellSameNumber: '#c8e6c9',
      cellInitial: '#e8f5e9',
      textInitial: '#1b5e20',
      textUser: '#388e3c',
      textError: '#c62828',
      textNote: '#558b2f',
      button: '#4caf50',
      buttonText: '#ffffff'
    }
  },
  candy: {
    name: '糖果',
    colors: {
      background: '#fce4ec',
      surface: '#ffffff',
      text: '#880e4f',
      textSecondary: '#c2185b',
      primary: '#ec407a',
      border: '#f8bbd0',
      borderThick: '#880e4f',
      cellBackground: '#ffffff',
      cellSelected: '#f8bbd0',
      cellHighlight: '#fce4ec',
      cellSameNumber: '#f8bbd0',
      cellInitial: '#fce4ec',
      textInitial: '#880e4f',
      textUser: '#c2185b',
      textError: '#d32f2f',
      textNote: '#ad1457',
      button: '#ec407a',
      buttonText: '#ffffff'
    }
  }
};

export const fontSizes = {
  small: {
    number: '1.2rem',
    note: '0.6rem'
  },
  medium: {
    number: '1.6rem',
    note: '0.75rem'
  },
  large: {
    number: '2rem',
    note: '0.9rem'
  }
};

export const borderThicknesses = {
  thin: {
    thin: '1px',
    thick: '2px'
  },
  medium: {
    thin: '2px',
    thick: '3px'
  },
  thick: {
    thin: '3px',
    thick: '4px'
  }
};

export function getTheme(themeName) {
  return themes[themeName] || themes.classic;
}

export function getFontSize(fontSizeName) {
  return fontSizes[fontSizeName] || fontSizes.medium;
}

export function getBorderThickness(thicknessName) {
  return borderThicknesses[thicknessName] || borderThicknesses.medium;
}
