import * as React from "react";
import type { NextPage } from "next";
import Head from "next/head";
import App from "next/app";
import { AppProps, AppContext } from "next/app";
import { EmotionCache } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";
import createEmotionCache from "@styles/createEmotionCache";
import "@styles/globals.css";
import theme from "@styles/theme";
import Header from "@components/Header";
import Sidebar from "@components/Sidebar";
import {
  Grid,
  Stack,
  IconButton,
  Alert,
  Typography,
  Snackbar,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { GlobalContextProvider } from "../context/global/globalContextProvider";
import { useRouter } from "next/router";

export type NextPageWithLayout<P = object, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: React.ReactElement) => React.ReactNode;
};

interface MyAppProps extends AppProps {
  Component: NextPageWithLayout;
  emotionCache?: EmotionCache;
  appProps: {
    version: string;
    gitCommitHash: string;
    hiddenModules: string;
  };
}

const clientSideEmotionCache = createEmotionCache();

const MyApp = (props: MyAppProps) => {
  const {
    Component,
    emotionCache = clientSideEmotionCache,
    pageProps,
    appProps,
  } = props;

  const [openErrorSnackbar, setOpenErrorSnackbar] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    document.addEventListener(`httpError`, () => {
      setOpenErrorSnackbar(true);
    });
  }, []);
  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} />);
  }
  return (
    <GlobalContextProvider>
      <CacheProvider value={emotionCache}>
        <Head>
          <title>Inventory Dashboard</title>
          <meta name="viewport" content="initial-scale=1, width=device-width" />
        </Head>

        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Stack sx={{ minHeight: "100vh" }} direction="row">
            {!pageProps?.statusCode && (
              <Box sx={{ flexBasis: "300px", flexGrow: 1 }}>
                <Sidebar {...appProps} />
              </Box>
            )}
            <Stack
              sx={{
                flexBasis: "0",
                flexGrow: "999",
                width: "calc(100% - 300px)",
              }}
            >
              <Box
                sx={{
                  height: "48px",
                  position: "relative",
                  top: "0px",
                  right: "0px",
                  width: "100%",
                }}
              >
                {!pageProps?.statusCode && <Header />}
              </Box>
              <Box
                sx={{
                  height: "calc(100vh - 48px)",
                  overflowY: "scroll",
                  padding: "1rem",
                }}
              >
                <Component {...pageProps} key={router.asPath} />
              </Box>
            </Stack>
          </Stack>
          <Grid>
            <Stack spacing={2} sx={{ width: "100%" }}>
              <Snackbar
                open={openErrorSnackbar}
                autoHideDuration={6000}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "center",
                }}
                onClose={() => {
                  setOpenErrorSnackbar(false);
                }}
              >
                <Alert
                  severity="error"
                  sx={{ width: "100%", mb: 2, textAlign: "center" }}
                  action={
                    <IconButton
                      data-cy="alert-btn"
                      aria-label="close"
                      color="inherit"
                      size="small"
                      onClick={() => {
                        setOpenErrorSnackbar(false);
                      }}
                    >
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                  }
                >
                  <Typography align="center">
                    <strong>Something went wrong!</strong>
                  </Typography>
                </Alert>
              </Snackbar>
            </Stack>
          </Grid>
        </ThemeProvider>
      </CacheProvider>
    </GlobalContextProvider>
  );
};

MyApp.getInitialProps = async (appContext: AppContext) => {
  const initialProps = await App.getInitialProps(appContext);
  return {
    ...initialProps,
    appProps: {
      version: process.env.version,
      gitCommitHash: process.env.gitCommitHash,
      hiddenModules: process.env.HIDDEN_MODULES,
    },
  };
};

export default MyApp;
