import { Box, IconButton, Stack, Typography } from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { usePanelContext } from "../../Context/PanelContext";
import { useState } from "react";
import StaticNavButtonOutboundSupervisor from "../StaticNavButton/StaticNavButtonOutboundSupervisor";

const scrollbarStyles = {
  "&::-webkit-scrollbar": {
    width: "10px",
    height: "10px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#ccc",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-track": {
    backgroundColor: "#fff",
  },
};

const ManagementNav = () => {
  const nav = useNavigate();
  const { panelOntoggle, SetPanelOntoggle, blockStackName, SetBlockStackName } = usePanelContext();
  const [activeButton, setActiveButton] = useState<string>('');


  return (
    <Box
      sx={{
        padding: "0px",
        minHeight: "calc(100vh - 150px)",
        overflow: "hidden",
        border: "solid 0px red",
      }}
    >

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          marginTop: '15px',
          marginBottom: '24px',
        }}
      >

        <Typography
          variant='h4'
          sx={{
            fontWeight: 700,
            color: '#1A237E',
            flexGrow: 1,
            textAlign: 'center',
          }}
        >
          Manager's Control Panel
        </Typography>

        {/* Right side icons/elements */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            disableRipple
            disableFocusRipple
            sx={{
              color: 'red',
              padding: '0px 60px 0px 0px',
              '&:hover': {
                backgroundColor: 'transparent',
              },
            }}
          >
          </IconButton>
        </Box>
      </Box>



      <Box
        className='MainNav'
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          height: "calc(100vh - 150px)",
          border: "solid 0px red",
        }}
      >
        <Box
          sx={{
            overflowY: "auto",
            boxSizing: "none",
            ...scrollbarStyles,
            border: "solid 0px red",
            height: !panelOntoggle ? "calc(100vh - 150px)" : "250px",
          }}
        >
          <Stack
            className='StackNav'
            spacing={2}
            sx={{
              marginRight: 1,
              marginLeft: 1
            }}
          >
            <StaticNavButtonOutboundSupervisor
              ButtonName='Movements'
              onClick={() => {
                if (blockStackName) {
                  nav("Movements");
                  SetPanelOntoggle(false);
                  SetBlockStackName(true);
                  setActiveButton('Movements'); // Set active state
                }
              }}
              Icon={<LocalShippingIcon sx={{ fontSize: "inherit", color: "#525252" }} />}
              isActive={activeButton === 'Movements'} // Pass the active state
            />

          </Stack>
        </Box>
        <Outlet />
      </Box>
    </Box>
  );
};

export default ManagementNav;