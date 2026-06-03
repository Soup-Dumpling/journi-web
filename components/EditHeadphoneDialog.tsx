import React from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogActions,
  Grid,
  FormControl,
  TextField,
  DialogTitle,
  Box,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import { useFormik } from "formik";
import * as yup from "yup";
import { GetHeadphoneDTO } from "@models/headphone/getHeadphone";
import { UpdateHeadphoneDTO } from "@models/headphone/updateHeadphone";
import Image from "next/image";

interface Props {
  headphone: GetHeadphoneDTO;
  onUpdateHeadphone(model: UpdateHeadphoneDTO): Promise<void>;
  openEditHeadphoneDialog: boolean;
  onClose: () => void;
}

interface UpdateHeadphoneValues {
  batteryLife: string;
  color: string;
  description: string;
  imageFileName: string;
  manufacturer: string;
  mic: boolean;
  name: string;
  noiseCancellationType: string;
  price: number;
  releaseDate: Date;
  type: string;
  weight: string;
  wireless: boolean;
}

const EditHeadphoneDialog = (props: Props) => {
  const { headphone, openEditHeadphoneDialog, onClose } = props as Props;
  const validationSchema: yup.ObjectSchema<UpdateHeadphoneValues> = yup
    .object({
      batteryLife: yup.string().required("Battery Life is required"),
      color: yup.string().required("Color is required"),
      description: yup.string().required("Description is required"),
      imageFileName: yup.string().required("Image is required"),
      manufacturer: yup.string().required("Manufacturer is required"),
      mic: yup.boolean().nullable().required("Mic is required"),
      name: yup.string().required("Name is required"),
      noiseCancellationType: yup
        .string()
        .required("Noise Cancellation Type is required"),
      price: yup
        .number()
        .typeError("Price must be a number")
        .nullable()
        .required("Price is required"),
      releaseDate: yup.date().required("Release Date is required"),
      type: yup.string().required("Headphone Type is required"),
      weight: yup.string().required("Weight is required"),
      wireless: yup.boolean().nullable().required("Wireless is required"),
    })
    .defined();

  const [previewUrl, setPreviewUrl] = React.useState<string>(
    `/${headphone.imageFileName}`,
  );
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      // 1. Create a local preview for the UI
      setPreviewUrl(URL.createObjectURL(file));

      // 2. Prepare the data
      const formData = new FormData();
      formData.append("file", file);

      try {
        // 3. Upload to your Next.js API
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Upload failed");

        const data = await res.json();

        // 4. Update Formik with the final filename from the server
        formik.setFieldValue("imageFileName", data.fileName);
      } catch (error) {
        console.error("Upload error:", error);
        // Optional: set a formik error manually if upload fails
        formik.setFieldError("imageFileName", "Image upload failed");
      }
    }
  };

  const formik = useFormik({
    initialValues: {
      ...headphone,
      releaseDate: new Date(headphone.releaseDate),
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const payload = {
        ...values,
        releaseDate: values.releaseDate
          ? format(values.releaseDate, "yyyy-MM-dd")
          : "",
      } as unknown as UpdateHeadphoneDTO;
      await props.onUpdateHeadphone(payload);
    },
  });

  return (
    <Dialog
      open={openEditHeadphoneDialog}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: "bold" }}>
        Edit Headphone Listing
      </DialogTitle>
      <DialogContent dividers>
        <form onSubmit={formik.handleSubmit} autoComplete="off">
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            {/* Image Preview & Upload */}
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                  mb: 2,
                }}
              >
                <Image
                  src={previewUrl}
                  alt="Preview"
                  width={150}
                  height={120}
                  unoptimized
                  style={{
                    objectFit: "contain",
                    borderRadius: "8px",
                  }}
                />
                <Button variant="outlined" component="label" size="small">
                  Change Product Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </Button>
              </Box>
            </Grid>

            {/* Main Fields */}
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="name"
                label="Name"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.touched.name && !!formik.errors.name}
                helperText={formik.touched.name && formik.errors.name}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="manufacturer"
                label="Manufacturer"
                value={formik.values.manufacturer}
                onChange={formik.handleChange}
                error={
                  formik.touched.manufacturer && !!formik.errors.manufacturer
                }
                helperText={
                  formik.touched.manufacturer && formik.errors.manufacturer
                }
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                name="description"
                label="Headphone Description"
                value={formik.values.description}
                onChange={formik.handleChange}
                error={
                  formik.touched.description && !!formik.errors.description
                }
                helperText={
                  formik.touched.description && formik.errors.description
                }
                multiline
                rows={3}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="color"
                label="Color"
                value={formik.values.color}
                onChange={formik.handleChange}
                error={formik.touched.color && !!formik.errors.color}
                helperText={formik.touched.color && formik.errors.color}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="type"
                label="Type"
                value={formik.values.type}
                onChange={formik.handleChange}
                error={formik.touched.type && !!formik.errors.type}
                helperText={formik.touched.type && formik.errors.type}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="batteryLife"
                label="Battery Life"
                value={formik.values.batteryLife}
                onChange={formik.handleChange}
                error={
                  formik.touched.batteryLife && !!formik.errors.batteryLife
                }
                helperText={
                  formik.touched.batteryLife && formik.errors.batteryLife
                }
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="noiseCancellationType"
                label="Noise Cancellation Type"
                value={formik.values.noiseCancellationType}
                onChange={formik.handleChange}
                error={
                  formik.touched.noiseCancellationType &&
                  !!formik.errors.noiseCancellationType
                }
                helperText={
                  formik.touched.noiseCancellationType &&
                  formik.errors.noiseCancellationType
                }
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="price"
                type="number"
                label="Price (£)"
                value={formik.values.price}
                onChange={formik.handleChange}
                error={formik.touched.price && !!formik.errors.price}
                helperText={formik.touched.price && formik.errors.price}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                name="weight"
                label="Weight"
                value={formik.values.weight}
                onChange={formik.handleChange}
                error={formik.touched.weight && !!formik.errors.weight}
                helperText={formik.touched.weight && formik.errors.weight}
                required
              />
            </Grid>

            {/* Date Picker */}
            <Grid size={{ xs: 12, md: 6 }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  format="dd/MM/yyyy"
                  label="Release Date *"
                  value={formik.values.releaseDate}
                  onChange={(val) => formik.setFieldValue("releaseDate", val)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!formik.errors.releaseDate,
                    },
                  }}
                />
              </LocalizationProvider>
            </Grid>

            {/* Boolean Radios */}
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl sx={{ ml: 1 }}>
                <FormLabel sx={{ fontSize: "0.8rem" }}>Wireless *</FormLabel>
                <RadioGroup
                  row
                  name="wireless"
                  value={String(formik.values.wireless)}
                  onChange={(e) =>
                    formik.setFieldValue("wireless", e.target.value === "true")
                  }
                >
                  <FormControlLabel
                    value="true"
                    control={<Radio size="small" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    value="false"
                    control={<Radio size="small" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl sx={{ ml: 1 }}>
                <FormLabel sx={{ fontSize: "0.8rem" }}>Mic *</FormLabel>
                <RadioGroup
                  row
                  name="mic"
                  value={String(formik.values.mic)}
                  onChange={(e) =>
                    formik.setFieldValue("mic", e.target.value === "true")
                  }
                >
                  <FormControlLabel
                    value="true"
                    control={<Radio size="small" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    value="false"
                    control={<Radio size="small" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>
        </form>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={() => formik.handleSubmit()}
          variant="contained"
          sx={{ bgcolor: "#2E0076" }}
        >
          Confirm Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditHeadphoneDialog;
