export const theme = {
  colors: {
    primary: "#b00004",
    secondary: "#fbeb70",
    background: "#FFFFFF",
    backgroundGray: "#f4f4f4",
    text: {
      primary: "#212121",
      secondary: "#666666",
      white: "#FFFFFF",
    },
    border: "#E0E0E0",
    shadow: "rgba(151, 143, 143, 0.59)",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    base: "12px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
  },
  borderRadius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "24px",
    xxl: "32px",
    full: "9999px",
  },
  breakpoints: {
    mobile: "768px",
    tablet: "1024px",
    desktop: "1440px",
  },
  shadows: {
    header: "0 2px 4px rgba(0, 0, 0, 0.1)",
    card: "0 2px 8px rgba(0, 0, 0, 0.1)",
    cardHover: "0 4px 16px rgba(0, 0, 0, 0.15)",
  },
};

export type Theme = typeof theme;
