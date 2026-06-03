import { Typography } from "@mui/material";
import MuiLink from "@mui/material/Link";

export default function Copyright() {
  return (
    <Typography
      variant="body2"
      sx={{ bgcolor: "#0C233C", color: "#fff" }}
      align="left"
    >
      {`© ${new Date().getFullYear()} `}
      <MuiLink href="/" aria-label="copyright link"></MuiLink>
    </Typography>
  );
}
