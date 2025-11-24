import {
  Box,
  Divider,
  Drawer,
  IconButton,
  Typography,
  useMediaQuery,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import Badge, { badgeClasses } from "@mui/material/Badge";
import ISideNav from "./interface/SideNav.interface";
import { ForkLeft, Groups } from "@mui/icons-material";
import theme from "../../Theme/Theme";
import { useEffect, useState } from "react";
import Roles from "../../Shared/Enum/Roles.enum";
import LocationStorageKey from "../../Shared/Enum/LocationStorageKey.enum";
import { useNavigate } from "react-router-dom";
import GetUserPayload from "../../Shared/Services/Jwt/jwtService";
import { IUserProfile } from "../../Context/Interface/UserProfile.interface";
import { usePanelContext } from "../../Context/PanelContext";

interface INavLinks {
  Path: string;
  Icon: JSX.Element;
  Label: string;
}

const managementsManager: INavLinks[] = [
  { Path: "/ManagerPanel", Icon: <ForkLeft />, Label: "Manager's Panel" },
];

const managementSupervisor = [
  { Path: "/SupervisorPanel", Icon: <ForkLeft />, Label: "Supervisor's Pannel" },
];

export default function SideNav({ IsVissible, ToggleDrawer, role }: ISideNav) {
  const isLandscape = useMediaQuery("(orientation: landscape)");
  const [enrollmentData, setEnrollmentData] = useState<INavLinks[]>(
    [] as INavLinks[],
  );
  const [managemanetData, setManagementData] = useState<INavLinks[]>(
    [] as INavLinks[],
  );
  const [inboundData, setInboundData] = useState<INavLinks[]>(
    [] as INavLinks[],
  );

  const navigate = useNavigate();
  const { SetPanelOntoggle, SetIsIconize, SetShowDrawer } = usePanelContext();

  useEffect(() => {
    const localRole = localStorage.getItem(LocationStorageKey.ROLE);

    switch (localRole) {
      case Roles.MANAGER:
        setManagementData(managementsManager);
        break;
      case Roles.SUPERVISOR:
        setInboundData(managementSupervisor);
        break;
      default:
        break;
    }
  }, [role]);

  const handleNavigation = (path: string) => {
    navigate(path); // Navigate to the selected path
    ToggleDrawer(); // Close the drawer after navigating
    SetPanelOntoggle(false);
    SetIsIconize(true);
  };

  const [userPayload, setUserPayload] = useState<IUserProfile | null>(null);

  useEffect(() => {
    const fetchUserPayload = async () => {
      const payload = await GetUserPayload();
      setUserPayload(payload);
    };

    fetchUserPayload();
  }, []);

  useEffect(() => {
    if (userPayload?.IsPasswordReset === "0") {
      navigate("/PasswordReset");
    }
    if (
      userPayload?.IsPasswordReset === "1" &&
      location.pathname === "/PasswordReset"
    ) {
      navigate("/");
    }
  }, [userPayload, navigate]);

  useEffect(() => {
    if (IsVissible) SetShowDrawer(true);
    else SetShowDrawer(false);
  }, [IsVissible]);

  return (
    <div>
      <Box>
        <Drawer
          anchor={"left"}
          open={IsVissible}
          onClose={ToggleDrawer}
          PaperProps={{
            sx: {
              m: {
                xs: "1vh", // Small screens (phones)
                sm: "1vh", // Medium screens (tablets)
                md: "1vh", // Larger tablets and smaller desktops
                lg: "1vh", // Large desktops
                xl: "1vh",
              }, // Default margin based on viewport height
              mt: {
                xs: !isLandscape ? "9vh" : "11vh", // Small screens (phones)
                sm: !isLandscape ? "8vh" : "11vh", // Medium screens (tablets)
                md: !isLandscape ? "8vh" : "11vh", // Larger tablets and smaller desktops
                lg: !isLandscape ? "8vh" : "8vh", // Large desktops
                xl: !isLandscape ? "10vh" : "9vh",
              },
              maxHeight: {
                xs: !isLandscape ? "90vh" : "10vh", // Small screens (phones)
                sm: !isLandscape ? "91vh" : "10vh", // Medium screens (tablets)
                md: !isLandscape ? "84vh" : "88vh", // Larger tablets and smaller desktops
                lg: !isLandscape ? "84vh" : "91vh", // Large desktops
                xl: !isLandscape ? "80vh" : "90vh",
              },
              borderRadius: 5,
            },
          }}
        >
          <Box
            sx={{
              width: {
                xs: !isLandscape ? "90vw" : "100vw", // Small screens (phones)
                sm: "70vw", // Medium screens (tablets)
                md: "50vw", // Larger tablets and smaller desktops
                lg: "50vw", // Large desktops
                xl: "30vw", // Extra large desktops
              },
            }}
          >
            <Box margin={2}>
              <Typography
                variant='h6'
                noWrap
                component='div'
                color='primary'
                fontWeight={"bold"}
              >
                Outbounds
              </Typography>
              <Grid container spacing={2}>
                {inboundData.map((x, index) => (
                  <Grid key={index} marginLeft={5} marginY={3} size={2}>
                    <Grid
                      size={1}
                      display='flex'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Badge
                        overlap='circular'
                        badgeContent={3}
                        color='error'
                        variant='standard'
                        sx={{
                          [`& .${badgeClasses.standard}`]: {
                            width: 15,
                            height: 21,
                            outline: `4px solid ${theme.palette.primary.light}`,
                          },
                        }}
                      >
                        <IconButton
                          size='large'
                          edge='start'
                          color='inherit'
                          aria-label='open drawer'
                          sx={{
                            outline: `5px solid ${theme.palette.warning.main}`, // Adjust thickness and color as needed
                          }}
                          onClick={() => handleNavigation(x.Path)}
                        >
                          {x.Icon}
                        </IconButton>
                      </Badge>
                    </Grid>
                    <Grid
                      size={10}
                      display='flex'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Typography
                        marginY={2}
                        marginLeft={-2}
                        sx={{
                          whiteSpace: "nowrap", // Prevents wrapping
                        }}
                      >
                        {x.Label}
                      </Typography>
                    </Grid>
                  </Grid>
                ))}
              </Grid>

              <Grid container spacing={2}>
                {managemanetData.map((x, index) => (
                  <Grid key={index} marginLeft={5} marginY={3} size={2}>
                    <Grid
                      size={1}
                      display='flex'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Badge
                        overlap='circular'
                        // badgeContent={3}
                        color='error'
                        variant='standard'
                        sx={{
                          [`& .${badgeClasses.standard}`]: {
                            width: 15,
                            height: 21,
                            outline: `4px solid ${theme.palette.primary.light}`,
                          },
                        }}
                      >
                        <IconButton
                          size='large'
                          edge='start'
                          color='inherit'
                          aria-label='open drawer'
                          sx={{
                            outline: `5px solid ${theme.palette.primary.main}`, // Adjust thickness and color as needed
                          }}
                          onClick={() => handleNavigation(x.Path)}
                        >
                          {x.Icon}
                        </IconButton>
                      </Badge>
                    </Grid>
                    <Grid
                      size={10}
                      display='flex'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Typography marginY={2} marginLeft={-2}>
                        {x.Label}
                      </Typography>
                    </Grid>
                  </Grid>
                ))}
              </Grid>

              <Divider sx={{ marginX: 2 }} />
            </Box>

          </Box>
        </Drawer>
      </Box>
    </div>
  );
}
