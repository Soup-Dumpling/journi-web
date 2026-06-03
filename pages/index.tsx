import { Container, Typography, Box } from "@mui/material";
import React from "react";
import { useGlobalContext } from "../context/global/globalContextProvider";

const HomePage = () => {
  const { updatePageTile } = useGlobalContext();
  React.useEffect(() => {
    updatePageTile("Homepage");
  }, [updatePageTile]);

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 2,
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          Welcome to the Inventory Dashboard
        </Typography>

        <Typography
          variant="h5"
          color="text.secondary"
          component="p"
          sx={{ mb: 2 }}
        >
          Browse the catalogue to see what products are in store.
        </Typography>
      </Box>
    </Container>
  );
};

export default HomePage;
