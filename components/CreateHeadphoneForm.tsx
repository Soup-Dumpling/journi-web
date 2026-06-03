import { HttpProviderError } from "@lib/httpProvider";
import { CreateHeadphoneDTO } from "@models/headphone/createHeadphone";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import { useFormik } from "formik";
import Image from "next/image";
import { useState } from "react";
import * as yup from "yup";

interface CreateHeadphoneFormProps {
  onCreateHeadphone(headphone: CreateHeadphoneDTO): Promise<void>;
}

interface CreateHeadphoneFormValues {
  batteryLife: string;
  color: string;
  description: string;
  imageFileName: string;
  manufacturer: string;
  mic: boolean | null;
  name: string;
  noiseCancellationType: string;
  price: number | null;
  releaseDate: Date;
  type: string;
  weight: string;
  wireless: boolean | null;
}

const CreateHeadphoneForm = (props: CreateHeadphoneFormProps) => {
  const [successfullySubmitted, setSuccessfullySubmitted] = useState(false);
  const validationSchema: yup.ObjectSchema<CreateHeadphoneFormValues> = yup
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

  const createHeadphoneFormValues: CreateHeadphoneFormValues = {
    batteryLife: "",
    color: "",
    description: "",
    imageFileName: "",
    manufacturer: "",
    mic: null,
    name: "",
    noiseCancellationType: "",
    price: null,
    releaseDate: null,
    type: "",
    weight: "",
    wireless: null,
  } as unknown as CreateHeadphoneFormValues;

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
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
    initialValues: createHeadphoneFormValues,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      setSuccessfullySubmitted(true);
      const payload = {
        ...values,
        releaseDate: values.releaseDate
          ? format(values.releaseDate, "yyyy-MM-dd")
          : "",
      } as unknown as CreateHeadphoneDTO;
      if (props.onCreateHeadphone) {
        props.onCreateHeadphone(payload).then(
          () => {},
          (error: HttpProviderError) => {
            setSuccessfullySubmitted(false);
            if (error.status === 400) {
            }
          },
        );
      }
    },
  });

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      <form onSubmit={formik.handleSubmit} autoComplete="off">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                borderStyle: "dashed",
                borderColor: formik.errors.imageFileName
                  ? "error.main"
                  : "divider",
              }}
            >
              {previewUrl ? (
                <Box
                  sx={{ mb: 2, position: "relative", width: 150, height: 100 }}
                >
                  <Image
                    src={previewUrl}
                    alt="Preview"
                    width={150}
                    height={100}
                    style={{
                      objectFit: "contain",
                    }}
                    unoptimized
                  />
                </Box>
              ) : (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  No image selected
                </Typography>
              )}

              <Button
                variant="outlined"
                component="label"
                sx={{ color: "#2E0076", borderColor: "#2E0076" }}
              >
                Browse Image
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </Button>

              {formik.touched.imageFileName && formik.errors.imageFileName && (
                <FormHelperText error sx={{ mt: 1 }}>
                  {formik.errors.imageFileName}
                </FormHelperText>
              )}
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="name"
                name="name"
                error={formik.touched.name && Boolean(formik.errors.name)}
                onChange={formik.handleChange}
                value={formik.values.name ?? ""}
                helperText={formik.touched.name && formik.errors.name}
                required
                label="Name"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="manufacturer"
                name="manufacturer"
                error={
                  formik.touched.manufacturer &&
                  Boolean(formik.errors.manufacturer)
                }
                onChange={formik.handleChange}
                value={formik.values.manufacturer ?? ""}
                helperText={
                  formik.touched.manufacturer && formik.errors.manufacturer
                }
                required
                label="Manufacturer"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth>
              <TextField
                id="description"
                name="description"
                label="Headphone Description"
                multiline
                rows={3}
                error={
                  formik.touched.description &&
                  Boolean(formik.errors.description)
                }
                onChange={formik.handleChange}
                value={formik.values.description ?? ""}
                helperText={
                  formik.touched.description && formik.errors.description
                }
                required
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="color"
                name="color"
                error={formik.touched.color && Boolean(formik.errors.color)}
                onChange={formik.handleChange}
                value={formik.values.color ?? ""}
                helperText={formik.touched.color && formik.errors.color}
                required
                label="Color"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="type"
                name="type"
                error={formik.touched.type && Boolean(formik.errors.type)}
                onChange={formik.handleChange}
                value={formik.values.type ?? ""}
                helperText={formik.touched.type && formik.errors.type}
                required
                label="Type"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="batteryLife"
                name="batteryLife"
                error={
                  formik.touched.batteryLife &&
                  Boolean(formik.errors.batteryLife)
                }
                onChange={formik.handleChange}
                value={formik.values.batteryLife ?? ""}
                helperText={
                  formik.touched.batteryLife && formik.errors.batteryLife
                }
                required
                label="Battery Life"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="noiseCancellationType"
                name="noiseCancellationType"
                error={
                  formik.touched.noiseCancellationType &&
                  Boolean(formik.errors.noiseCancellationType)
                }
                onChange={formik.handleChange}
                value={formik.values.noiseCancellationType ?? ""}
                helperText={
                  formik.touched.noiseCancellationType &&
                  formik.errors.noiseCancellationType
                }
                required
                label="Noise Cancellation Type"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="price"
                name="price"
                type="number"
                error={formik.touched.price && Boolean(formik.errors.price)}
                onChange={formik.handleChange}
                value={formik.values.price ?? ""}
                helperText={formik.touched.price && formik.errors.price}
                required
                label="Price (£)"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <TextField
                id="weight"
                name="weight"
                error={formik.touched.weight && Boolean(formik.errors.weight)}
                onChange={formik.handleChange}
                value={formik.values.weight ?? ""}
                helperText={formik.touched.weight && formik.errors.weight}
                required
                label="Weight"
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  format="dd/MM/yyyy"
                  label="Release Date *"
                  onChange={(date) => formik.setFieldValue("releaseDate", date)}
                  value={formik.values.releaseDate ?? null}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error:
                        formik.touched.releaseDate &&
                        Boolean(formik.errors.releaseDate),
                      helperText:
                        formik.touched.releaseDate &&
                        (formik.errors.releaseDate as string),
                    },
                  }}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl
              component="fieldset"
              error={formik.touched.wireless && Boolean(formik.errors.wireless)}
              sx={{ ml: 1.5 }}
            >
              <FormLabel>Wireless *</FormLabel>
              <RadioGroup
                row
                name="wireless"
                value={formik.values.wireless ?? ""}
                onChange={(e) =>
                  formik.setFieldValue("wireless", e.target.value === "true")
                }
              >
                <FormControlLabel
                  value="true"
                  control={<Radio />}
                  label="Yes"
                />
                <FormControlLabel
                  value="false"
                  control={<Radio />}
                  label="No"
                />
              </RadioGroup>
              <FormHelperText>
                {formik.touched.wireless && formik.errors.wireless}
              </FormHelperText>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl
              component="fieldset"
              error={formik.touched.mic && Boolean(formik.errors.mic)}
              sx={{ ml: 1.5 }}
            >
              <FormLabel>Mic *</FormLabel>
              <RadioGroup
                row
                name="mic"
                value={formik.values.mic ?? ""}
                onChange={(e) =>
                  formik.setFieldValue("mic", e.target.value === "true")
                }
              >
                <FormControlLabel
                  value="true"
                  control={<Radio />}
                  label="Yes"
                />
                <FormControlLabel
                  value="false"
                  control={<Radio />}
                  label="No"
                />
              </RadioGroup>
              <FormHelperText>
                {formik.touched.mic && formik.errors.mic}
              </FormHelperText>
            </FormControl>
          </Grid>
        </Grid>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mt: 4,
            mr: 1,
          }}
        >
          <Button
            type="submit"
            disabled={successfullySubmitted}
            variant="contained"
            data-cy="create-btn"
            startIcon={
              successfullySubmitted && (
                <CircularProgress size={20} color="inherit" />
              )
            }
            sx={{
              px: 4,
              py: 1,
            }}
          >
            Create
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default CreateHeadphoneForm;
