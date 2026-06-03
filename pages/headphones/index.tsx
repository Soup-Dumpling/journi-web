import { useGlobalContext } from "@context/global/globalContextProvider";
import HttpProvider from "@lib/httpProvider";
import { PagedResult } from "@models/shared/pagedResult";
import { GetHeadphonesDTO } from "@models/headphone/getHeadphones";
import { HeadphoneProvider } from "@server/providers/headphoneProvider";
import {
  Box,
  FormControl,
  FormControlLabel,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Popover,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CloseIcon from "@mui/icons-material/Close";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import Image from "next/image";
import Link from "@components/MuiNextLink";
import { useRouter } from "next/router";
import React from "react";

interface Props {
  headphones: PagedResult<GetHeadphonesDTO>;
  rowsPerPage: number;
  page: number;
  filters: {
    name: string | null;
    manufacturer: string | null;
    color: string | null;
    wireless: boolean | null;
    mic: boolean | null;
  };
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const { query } = ctx;
  const rowsPerPage = Number(query.rowsPerPage) || 50;
  const page = Number(query.page) || 0;
  const name = query.name ? String(query.name) : null;
  const manufacturer = query.manufacturer ? String(query.manufacturer) : null;
  const color = query.color ? String(query.color) : null;
  const wireless =
    query.wireless === "true"
      ? true
      : query.wireless === "false"
        ? false
        : null;
  const mic =
    query.mic === "true" ? true : query.mic === "false" ? false : null;

  const httpProvider = new HttpProvider();
  const headphoneProvider = new HeadphoneProvider(httpProvider);

  const [headphones] = await Promise.all([
    headphoneProvider.getHeadphones(
      rowsPerPage,
      page,
      name,
      manufacturer,
      color,
      wireless,
      mic,
    ),
  ]);

  return {
    props: {
      headphones: headphones,
      rowsPerPage: rowsPerPage,
      page: page,
      filters: { name, manufacturer, color, wireless, mic },
    } as Props,
  };
};

function Row(props: { headphone: GetHeadphonesDTO }) {
  const { headphone } = props;
  return (
    <React.Fragment>
      <TableRow
        key={headphone.id}
        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
      >
        <TableCell></TableCell>
        <TableCell>
          <Box sx={{ width: 50, height: 50, position: "relative" }}>
            <Image
              src={`/${headphone.imageFileName}`}
              alt={headphone.imageFileName}
              fill
              sizes="50px"
              style={{ objectFit: "contain" }}
            />
          </Box>
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.name}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.manufacturer}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {`£${headphone.price}`}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.color}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.type}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.batteryLife}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.wireless ? "Yes" : "No"}
        </TableCell>
        <TableCell
          align="left"
          sx={{ maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {headphone.mic ? "Yes" : "No"}
        </TableCell>
        <TableCell>
          <Link
            data-cy="details-btn"
            href={"headphone/" + headphone.id}
            as={"headphone/" + headphone.id}
          >
            Details
          </Link>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

const Headphones = (
  props: InferGetServerSidePropsType<typeof getServerSideProps>,
) => {
  const { updatePageTile } = useGlobalContext();
  React.useEffect(() => {
    updatePageTile("Headphones");
  }, [updatePageTile]);
  const router = useRouter();
  const [page, setPage] = React.useState<number>(props.page);
  const [rowsPerPage, setRowsPerPage] = React.useState(props.rowsPerPage);
  const [name, setName] = React.useState(props.filters.name);
  const [anchorNameFilter, setAnchorNameFilter] =
    React.useState<HTMLButtonElement | null>(null);
  const openNameFilter = Boolean(anchorNameFilter);
  const [manufacturer, setManufacturer] = React.useState(
    props.filters.manufacturer,
  );
  const [anchorManufacturerFilter, setAnchorManufacturerFilter] =
    React.useState<HTMLButtonElement | null>(null);
  const openManufacturerFilter = Boolean(anchorManufacturerFilter);
  const [color, setColor] = React.useState(props.filters.color);
  const [anchorColorFilter, setAnchorColorFilter] =
    React.useState<HTMLButtonElement | null>(null);
  const openColorFilter = Boolean(anchorColorFilter);

  const [wireless, setWireless] = React.useState(props.filters.wireless);
  const [anchorWirelessFilter, setAnchorWirelessFilter] =
    React.useState<HTMLButtonElement | null>(null);
  const openWirelessFilter = Boolean(anchorWirelessFilter);

  const [mic, setMic] = React.useState(props.filters.mic);
  const [anchorMicFilter, setAnchorMicFilter] =
    React.useState<HTMLButtonElement | null>(null);
  const openMicFilter = Boolean(anchorMicFilter);

  const [createHeadphone, setCreateHeadphone] =
    React.useState<null | HTMLElement>(null);
  const handleCreateHeadphoneMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
  ) => {
    setCreateHeadphone(event.currentTarget);
  };

  const handleCreateHeadphoneMenuClose = () => {
    setCreateHeadphone(null);
  };

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
    changeRoute(rowsPerPage, newPage, name, manufacturer, color, wireless, mic);
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    changeRoute(
      parseInt(event.target.value, 10),
      0,
      name,
      manufacturer,
      color,
      wireless,
      mic,
    );
  };

  const changeRoute = (
    rowsPerPage: number,
    page: number,
    name?: string | null,
    manufacturer?: string | null,
    color?: string | null,
    wireless?: boolean | null,
    mic?: boolean | null,
  ) => {
    const params = new URLSearchParams({
      rowsPerPage: rowsPerPage.toString(),
      page: page.toString(),
    });
    if (rowsPerPage == 50) {
      params.delete("rowsPerPage");
    }
    if (page == 0) {
      params.delete("page");
    }
    if (name) {
      params.set("name", name);
    }
    if (manufacturer) {
      params.set("manufacturer", manufacturer);
    }
    if (color) {
      params.set("color", color);
    }
    if (wireless !== null) {
      params.set("wireless", String(wireless));
    } else {
      params.delete("wireless");
    }
    if (mic !== null) {
      params.set("mic", String(mic));
    } else {
      params.delete("mic");
    }
    router.push({ pathname: "/headphones", query: params.toString() });
  };

  const resetNameFilter = () => {
    setName(null);
    changeRoute(rowsPerPage, 0, null, manufacturer, color, wireless, mic);
    setAnchorNameFilter(null);
  };

  const filterName = () => {
    changeRoute(rowsPerPage, 0, name, manufacturer, color, wireless, mic);
    setAnchorNameFilter(null);
  };

  const resetManufacturerFilter = () => {
    setManufacturer(null);
    changeRoute(rowsPerPage, 0, name, null, color, wireless, mic);
    setAnchorManufacturerFilter(null);
  };

  const filterManufacturer = () => {
    changeRoute(rowsPerPage, 0, name, manufacturer, color, wireless, mic);
    setAnchorManufacturerFilter(null);
  };

  const resetColorFilter = () => {
    setColor(null);
    changeRoute(rowsPerPage, 0, name, manufacturer, null, wireless, mic);
    setAnchorColorFilter(null);
  };

  const filterColor = () => {
    changeRoute(rowsPerPage, 0, name, manufacturer, color, wireless, mic);
    setAnchorColorFilter(null);
  };

  const filterWireless = (event: React.ChangeEvent<HTMLInputElement>) => {
    const radioValue = event.target.value;
    const wireless =
      radioValue === "true" ? true : radioValue === "false" ? false : null;
    setWireless(wireless);
    changeRoute(rowsPerPage, 0, name, manufacturer, color, wireless, mic);
    setAnchorWirelessFilter(null);
  };

  const filterMic = (event: React.ChangeEvent<HTMLInputElement>) => {
    const radioValue = event.target.value;
    const mic =
      radioValue === "true" ? true : radioValue === "false" ? false : null;
    setMic(mic);
    changeRoute(rowsPerPage, 0, name, manufacturer, color, wireless, mic);
    setAnchorMicFilter(null);
  };

  return (
    <>
      <TableContainer role="main" component={Paper}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="center">
                <div>
                  <IconButton
                    id="add-headphone"
                    aria-label="add-headphone-button"
                    data-cy="plus-btn"
                    color="inherit"
                    onClick={handleCreateHeadphoneMenuOpen}
                  >
                    <AddIcon data-cy="add-icon" />
                  </IconButton>
                  <Menu
                    data-cy="menu"
                    anchorEl={createHeadphone}
                    open={Boolean(createHeadphone)}
                    onClose={handleCreateHeadphoneMenuClose}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "right",
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "right",
                    }}
                  >
                    <MenuItem
                      data-cy="new-btn"
                      onClick={() => router.push("/headphone/create")}
                    >
                      New Headphone
                    </MenuItem>
                  </Menu>
                </div>
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                Thumbnail
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="subtitle2">Name</Typography>
                  <IconButton
                    data-cy="name-filter-btn"
                    size="small"
                    onClick={(e) => setAnchorNameFilter(e.currentTarget)}
                    color={name ? "primary" : "default"}
                  >
                    <FilterAltOutlinedIcon fontSize="small" />
                  </IconButton>
                </Box>
                {name && (
                  <Typography
                    variant="caption"
                    color="primary"
                    sx={{ fontWeight: "bold", display: "block" }}
                  >
                    ({name})
                  </Typography>
                )}

                <Popover
                  open={openNameFilter}
                  anchorEl={anchorNameFilter}
                  onClose={() => setAnchorNameFilter(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Box
                    sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <TextField
                      size="small"
                      label="Search Name"
                      value={name || ""}
                      onChange={(e) => setName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && filterName()}
                      autoFocus
                    />

                    <Stack direction="row">
                      <Tooltip title="Reset">
                        <IconButton onClick={resetNameFilter} size="small">
                          <CloseIcon color="error" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Apply">
                        <IconButton onClick={filterName} size="small">
                          <CheckBoxIcon color="success" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Box>
                </Popover>
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="subtitle2">Manufacturer</Typography>
                  <IconButton
                    data-cy="manufacturer-filter-btn"
                    size="small"
                    onClick={(e) =>
                      setAnchorManufacturerFilter(e.currentTarget)
                    }
                    color={manufacturer ? "primary" : "default"}
                  >
                    <FilterAltOutlinedIcon fontSize="small" />
                  </IconButton>
                </Box>
                {manufacturer && (
                  <Typography
                    variant="caption"
                    color="primary"
                    sx={{ fontWeight: "bold", display: "block" }}
                  >
                    ({manufacturer})
                  </Typography>
                )}

                <Popover
                  open={openManufacturerFilter}
                  anchorEl={anchorManufacturerFilter}
                  onClose={() => setAnchorManufacturerFilter(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Box
                    sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <TextField
                      size="small"
                      label="Search Manufacturer"
                      value={manufacturer || ""}
                      onChange={(e) => setManufacturer(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && filterManufacturer()
                      }
                      autoFocus
                    />

                    <Stack direction="row">
                      <Tooltip title="Reset">
                        <IconButton
                          onClick={resetManufacturerFilter}
                          size="small"
                        >
                          <CloseIcon color="error" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Apply">
                        <IconButton onClick={filterManufacturer} size="small">
                          <CheckBoxIcon color="success" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Box>
                </Popover>
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                Price
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography variant="subtitle2">Color</Typography>
                  <IconButton
                    data-cy="color-filter-btn"
                    size="small"
                    onClick={(e) => setAnchorColorFilter(e.currentTarget)}
                    color={color ? "primary" : "default"}
                  >
                    <FilterAltOutlinedIcon fontSize="small" />
                  </IconButton>
                </Box>
                {color && (
                  <Typography
                    variant="caption"
                    color="primary"
                    sx={{ fontWeight: "bold", display: "block" }}
                  >
                    ({color})
                  </Typography>
                )}

                <Popover
                  open={openColorFilter}
                  anchorEl={anchorColorFilter}
                  onClose={() => setAnchorColorFilter(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Box
                    sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <TextField
                      size="small"
                      label="Search Color"
                      value={color || ""}
                      onChange={(e) => setColor(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && filterColor()}
                      autoFocus
                    />

                    <Stack direction="row">
                      <Tooltip title="Reset">
                        <IconButton onClick={resetColorFilter} size="small">
                          <CloseIcon color="error" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Apply">
                        <IconButton onClick={filterColor} size="small">
                          <CheckBoxIcon color="success" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Box>
                </Popover>
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                Type
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                Battery Life
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  Wireless
                  <IconButton
                    size="small"
                    onClick={(e) => setAnchorWirelessFilter(e.currentTarget)}
                    color={wireless !== null ? "primary" : "default"}
                  >
                    <FilterAltOutlinedIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Menu
                  anchorEl={anchorWirelessFilter}
                  open={openWirelessFilter}
                  onClose={() => setAnchorWirelessFilter(null)}
                  slotProps={{
                    paper: {
                      sx: { p: 1 },
                    },
                  }}
                >
                  <FormControl sx={{ p: 1 }}>
                    <RadioGroup
                      value={wireless === null ? "all" : String(wireless)}
                      onChange={filterWireless}
                    >
                      <FormControlLabel
                        value="all"
                        control={<Radio size="small" />}
                        label="All"
                      />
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
                </Menu>
              </TableCell>
              <TableCell align="left" sx={{ minWidth: 130 }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  Mic
                  <IconButton
                    size="small"
                    onClick={(e) => setAnchorMicFilter(e.currentTarget)}
                    color={mic !== null ? "primary" : "default"}
                  >
                    <FilterAltOutlinedIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Menu
                  anchorEl={anchorMicFilter}
                  open={openMicFilter}
                  onClose={() => setAnchorMicFilter(null)}
                  slotProps={{
                    paper: {
                      sx: { p: 1 },
                    },
                  }}
                >
                  <FormControl sx={{ p: 1 }}>
                    <RadioGroup
                      value={mic === null ? "all" : String(mic)}
                      onChange={filterMic}
                    >
                      <FormControlLabel
                        value="all"
                        control={<Radio size="small" />}
                        label="All"
                      />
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
                </Menu>
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {props.headphones.result.map((row) => (
              <Row key={row.id} headphone={row} />
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TablePagination
                data-cy="pagination"
                count={props.headphones.count}
                page={page}
                rowsPerPage={props.rowsPerPage}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                colSpan={11}
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </>
  );
};

export default Headphones;
