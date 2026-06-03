import { styled } from "@mui/material/styles";
import { Box, Container } from "@mui/material";
import Copyright from "./Copyright";

interface FooterProps {
  version: string;
  gitCommitHash: string;
}

const FooterPanel = styled(Box)({
  width: "100%",
  padding: "0",
  color: "#fff",
  maxWidth: "300px",
  wordBreak: "break-all",
});

const Footer = ({ version, gitCommitHash }: FooterProps) => {
  return (
    <FooterPanel>
      <Container>
        <Copyright />
        <small>
          Version: {version}+{gitCommitHash}
        </small>
      </Container>
    </FooterPanel>
  );
};

export default Footer;
