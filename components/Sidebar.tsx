import * as React from "react";
import {
  Stack,
  List,
  ListItemText,
  ListItemButton,
  Collapse,
  Typography,
} from "@mui/material";
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import HomeIcon from "@mui/icons-material/Home";
import InventoryIcon from "@mui/icons-material/Inventory";
import HeadphonesIcon from "@mui/icons-material/Headphones";
// import KeyboardIcon from "@mui/icons-material/Keyboard";
import Link from "@components/MuiNextLink";
import Footer from "@components/Footer";
import { useRouter } from "next/router";
import Image from "next/image";

interface SidebarProps {
  hiddenModules: string;
  version: string;
  gitCommitHash: string;
}

interface NavLink {
  title: string;
  path?: string;
  hidden?: boolean;
  icon?: React.ReactNode;
  children?: NavLink[];
}

const ListStyle = {
  // selected and (selected + hover) states
  "&& .Mui-selected, && .Mui-selected:hover": {
    bgcolor: "#2E0076",
  },
  // hover states
  "& .MuiListItemButton-root:hover": {
    bgcolor: "#2E0076",
  },
  flexGrow: 1,
};

interface NestedListProps {
  title: string;
  icon?: React.ReactNode;
  children: NavLink[];
}

const Sidebar: React.FC<SidebarProps> = ({
  hiddenModules,
  version,
  gitCommitHash,
}) => {
  const hidden = hiddenModules?.split(",") || [];
  const router = useRouter();

  const navLinks = [
    {
      title: "Homepage",
      path: "/",
      hidden: hidden?.includes("Homepage"),
      icon: <HomeIcon sx={{ color: "white" }} />,
    },
    {
      title: "Product Catalogue",
      icon: <InventoryIcon sx={{ color: "white" }} />,
      children: [
        {
          title: "Headphones",
          path: "/headphones",
          hidden: hidden?.includes("Headphones"),
          icon: <HeadphonesIcon sx={{ color: "white" }} />,
        },
        // {
        //   title: "Keyboards",
        //   path: "/keyboards",
        //   hidden: hidden?.includes("Keyboards"),
        //   icon: <KeyboardIcon sx={{ color: "white" }} />,
        // },
      ],
      hidden: hidden?.includes("ProductCatalogue"),
    },
  ];

  return (
    <>
      <Stack
        style={{
          backgroundColor: "#0C233C",
          flexWrap: "nowrap",
          justifyContent: "space-between",
          minHeight: "100vh",
        }}
        spacing={2}
        role="navigation"
        aria-label="sidebar"
      >
        <Link href="/" noLinkStyle>
          <Stack
            direction="column"
            sx={{
              alignItems: "center",
              display: "flex",
              justifyContent: "center",
              paddingTop: "40px",
            }}
            spacing={1}
          >
            <Image
              role="img"
              aria-label="inventory dashboard logo"
              src="/inventory-dashboard-logo.png"
              alt="logo"
              width={150}
              height={110}
              priority
            ></Image>
            <Typography
              align="center"
              style={{
                color: "white",
                fontSize: "20px",
                fontWeight: "bold",
              }}
            >
              Inventory Dashboard
            </Typography>
          </Stack>
        </Link>

        <List sx={ListStyle}>
          {navLinks
            .filter((x) => !x.hidden)
            .map(({ title, path, icon, children }, i) =>
              children ? (
                <NestedList key={`${title}${i}`} title={title} icon={icon}>
                  {children.filter((x) => !x.hidden)}
                </NestedList>
              ) : (
                <ListItemButton
                  key={`${title}${i}`}
                  component={Link}
                  href={path}
                  noLinkStyle
                  selected={router.pathname === path}
                  sx={{
                    width: "100%",
                    "&.Mui-selected, &.Mui-selected:hover": {
                      bgcolor: "#2E0076",
                    },
                    "&:hover": {
                      bgcolor: "#2E0076",
                    },
                  }}
                >
                  {icon}
                  <ListItemText sx={{ color: "white", ml: 2 }}>
                    {title}
                  </ListItemText>
                </ListItemButton>
              ),
            )}
        </List>
        <Stack>
          <Footer version={version} gitCommitHash={gitCommitHash} />
        </Stack>
      </Stack>
    </>
  );
};
const NestedList: React.FC<NestedListProps> = ({ title, icon, children }) => {
  const [open, setOpen] = React.useState(true);
  const router = useRouter();

  return (
    <>
      <ListItemButton onClick={() => setOpen(!open)} sx={{ py: 1 }}>
        {icon}
        <ListItemText sx={{ ml: 2, color: "white" }} primary={title} />
        {open ? (
          <ExpandLess sx={{ color: "white" }} />
        ) : (
          <ExpandMore sx={{ color: "white" }} />
        )}
      </ListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        {children.map((child, index) => (
          <ListItemButton
            key={`${child.title}${index}`}
            component={Link}
            href={child.path!}
            noLinkStyle
            selected={child.path === router.pathname}
            sx={{
              pl: 4,
              color: "white",
              "&.Mui-selected, &.Mui-selected:hover": { bgcolor: "#2E0076" },
              "&:hover": { bgcolor: "#2E0076" },
            }}
          >
            {child.icon}
            <ListItemText sx={{ ml: 2 }}>{child.title}</ListItemText>
          </ListItemButton>
        ))}
      </Collapse>
    </>
  );
};

export default Sidebar;
