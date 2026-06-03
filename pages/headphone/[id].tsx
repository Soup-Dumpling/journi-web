import { useGlobalContext } from "@context/global/globalContextProvider";
import DeleteDialog from "@components/DeleteDialog";
import HttpProvider from "@lib/httpProvider";
import { GetHeadphoneDTO } from "@models/headphone/getHeadphone";
import { HeadphoneProvider } from "@server/providers/headphoneProvider";
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import { format } from "date-fns";
import { GetServerSidePropsContext } from "next";
import Image from "next/image";
import router from "next/router";
import { ParsedUrlQuery } from "querystring";
import React from "react";
import { UpdateHeadphoneDTO } from "@models/headphone/updateHeadphone";
import EditHeadphoneDialog from "@components/EditHeadphoneDialog";

interface IParams extends ParsedUrlQuery {
  id: string;
}

interface Props {
  headphone: GetHeadphoneDTO;
}

export const getServerSideProps = async (
  ctx: GetServerSidePropsContext<IParams>,
) => {
  const id = ctx.params?.id;

  if (!id) {
    return { notFound: true };
  }
  const httpProvider = new HttpProvider();
  const headphoneProvider = new HeadphoneProvider(httpProvider);
  const [headphone] = await Promise.all([headphoneProvider.getHeadphone(id)]);

  return {
    props: {
      headphone,
    } as Props,
  };
};

const HeadphoneDetails = (props: Props) => {
  const { headphone } = props;
  const { updatePageTile } = useGlobalContext();

  const [openEditDialogBox, setOpenEditDialogBox] = React.useState(false);
  const [openDeleteDialogBox, setOpenDeleteDialogBox] = React.useState(false);

  React.useEffect(() => {
    updatePageTile("Headphone");
  }, [updatePageTile]);

  const onUpdateHeadphone = async (model: UpdateHeadphoneDTO) => {
    const httpProvider = new HttpProvider();
    await httpProvider.put<UpdateHeadphoneDTO>(`/api/headphone/update`, model);
    setOpenEditDialogBox(false);
    router.reload();
  };

  const onDeleteHeadphone = async () => {
    const httpProvider = new HttpProvider();
    await httpProvider.deleteWithoutRequest(`/api/headphone/${headphone.id}`);
    setOpenDeleteDialogBox(false);
    await router.push(`/headphones`);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={4} role="main">
        <Grid size={{ xs: 12 }}>
          <Box sx={{ width: "100%", height: 300, position: "relative", mb: 4 }}>
            <Image
              src={`/${headphone.imageFileName}`}
              alt={headphone.name}
              fill
              priority
              style={{ objectFit: "contain" }}
            />
          </Box>
          <Typography
            variant="h4"
            component={"h1"}
            gutterBottom
            sx={{ fontWeight: "bold" }}
          >
            {headphone.name}
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {headphone.manufacturer}
          </Typography>
          <Typography
            variant="h5"
            color="primary"
            sx={{ my: 2, fontWeight: "bold" }}
          >
            £{headphone.price.toFixed(2)}
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography
            variant="body1"
            component={"p"}
            sx={{ whiteSpace: "pre-line", mb: 2 }}
          >
            {headphone.description}
          </Typography>

          <Card variant="outlined" sx={{ mt: 3, bgcolor: "#f9f9f9" }}>
            <CardContent>
              <Typography
                variant="subtitle1"
                component={"h3"}
                gutterBottom
                sx={{ fontWeight: "bold" }}
              >
                Technical Specifications
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <DetailRow label="Color" value={headphone.color} />
                <DetailRow label="Type" value={headphone.type} />
                <DetailRow label="Battery Life" value={headphone.batteryLife} />
                <DetailRow label="Weight" value={headphone.weight} />
                <DetailRow
                  label="Wireless"
                  value={headphone.wireless ? "Yes" : "No"}
                />
                <DetailRow label="Mic" value={headphone.mic ? "Yes" : "No"} />
                <DetailRow
                  label="Noise Cancellation"
                  value={headphone.noiseCancellationType}
                />
                <DetailRow
                  label="Release Date"
                  value={format(
                    new Date(headphone.releaseDate),
                    "dd MMMM yyyy",
                  )}
                />
              </Grid>
            </CardContent>
          </Card>

          <Box
            sx={{ display: "flex", justifyContent: "flex-end", mt: 4, gap: 2 }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={() => setOpenEditDialogBox(true)}
              sx={{ px: 4 }}
            >
              Edit Listing
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => setOpenDeleteDialogBox(true)}
              sx={{ px: 4 }}
            >
              Delete Listing
            </Button>
          </Box>
        </Grid>
      </Grid>

      <EditHeadphoneDialog
        headphone={headphone}
        onUpdateHeadphone={onUpdateHeadphone}
        openEditHeadphoneDialog={openEditDialogBox}
        onClose={() => setOpenEditDialogBox(false)}
      />

      <DeleteDialog
        deleteValue={onDeleteHeadphone}
        openDeleteDialogBox={openDeleteDialogBox}
        onClose={() => setOpenDeleteDialogBox(false)}
        dialogTitle="Delete Headphone Listing"
        dialogContent={`Are you sure you want to delete ${headphone.name}? This action cannot be undone.`}
        id="delete-headphone"
      />
    </Box>
  );
};

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <>
    <Grid size={{ xs: 5 }}>
      <Typography sx={{ fontWeight: "bold", color: "text.secondary" }}>
        {label}
      </Typography>
    </Grid>
    <Grid size={{ xs: 7 }}>
      <Typography>{value}</Typography>
    </Grid>
  </>
);

export default HeadphoneDetails;
