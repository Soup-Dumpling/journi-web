import { createTheme, responsiveFontSizes } from "@mui/material/styles";
import { pink } from "@mui/material/colors";

// Create a theme instance.
let theme = createTheme({
  palette: {
    background: {
      default: "#FAFAFA",
    },
    primary: {
      main: "#2E0076",
    },
    secondary: pink,
  },
  shape: {
    borderRadius: 0,
  },
});

theme = responsiveFontSizes(theme);

export default theme;
