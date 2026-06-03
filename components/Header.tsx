import {
  AppBar,
  Toolbar,
  Divider,
  styled,
  Typography,
  Stack,
  Theme,
} from "@mui/material";
import { useGlobalContext } from "../context/global/globalContextProvider";

const Offset = styled("div")(
  ({ theme }: { theme: Theme }) => theme.mixins.toolbar,
);

const Header = () => {
  const globalContext = useGlobalContext();

  return (
    <>
      <AppBar role="banner" position="absolute" color="inherit">
        <Toolbar variant="dense">
          <Stack
            direction="row"
            sx={{
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography component="h1" sx={{ fontSize: "large", flexGrow: 1 }}>
              {globalContext.pageTitle}
            </Typography>
          </Stack>
        </Toolbar>
        <Divider />
      </AppBar>
      <Offset />
    </>
  );
};

export default Header;
