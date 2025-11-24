import React from "react";
import { Box, Typography, IconButton, Button } from "@mui/material";
import theme from "../../Theme/Theme";
import { usePanelContext } from "../../Context/PanelContext";

interface StaticNavButtonProps {
  ButtonName: React.ReactNode;
  onClick: () => void;
  Icon: React.ReactNode;
}

const StaticNavButton = ({
  onClick,
  ButtonName,
  Icon,
}: StaticNavButtonProps) => {
  const { isIconize, SetIsIconize } = usePanelContext();

  return (
    <Button
      onClick={() => {
        onClick();
        if (ButtonName === "Movements") SetIsIconize(true);
        else SetIsIconize(true);
      }}
      sx={{
        display: "flex",
        alignItems: "center",
        border: "2px solid #ccc",
        boxShadow: "0px 0px 20px rgba(0, 0, 0, 0.5)",
        width: { xs: "100%", sm: "90%", md: "75%", xl: "90%" },
        height: "auto",
        backgroundColor: "white",
        marginTop: "6px",
        textTransform: "none",
        overflow: "hidden",
        boxSizing: "border-box",
        pl: 3,
        pr: 2,
        pt: { md: 1.5, lg: 1.5, xl: 0 },
        pb: { md: 1.5, l: 1.5, xl: 0 },
      }}
    >
      <IconButton
        sx={{
          color: "white",
          // marginRight: .5,
          padding: 0,
          backgroundColor: "transparent",
          // marginLeft: "10px",
          // marginTop: "3px",
          // marginBottom: "3px",
          "&:hover": {
            backgroundColor: "transparent",
          },
          width: { xs: "40px", sm: "50px", md: "40px", xl: "60px" },
          height: { xs: "40px", sm: "50px", md: "40px", xl: "60px" },
        }}
        aria-label='Assign Container'
      >
        {/* <Badge
          overlap='circular'
          badgeContent={3}
          color='error'
          variant='standard'
          sx={{
            [`& .${badgeClasses.standard}`]: {
              width: { md: 12, xl: 15 },
              height: { md: 18, xl: 21 },
              outline: `4px solid ${theme.palette.primary.light}`,
            },
          }}
        >
         
        </Badge> */}
        <IconButton
          size={"medium"}
          edge='start'
          color='inherit'
          aria-label='open drawer'
          sx={{
            outline: `5px solid ${theme.palette.warning.main}`,
          }}
        // onClick={ToggleDrawer}
        >
          {Icon}
        </IconButton>
      </IconButton>
      {isIconize && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flexGrow: 1,
            ml: 0.5,
          }}
        >
          <Typography
            variant='h6'
            component='h4'
            sx={{
              textAlign: "left",
              fontWeight: 700,
              color: "primary.main",
              fontSize: { xs: "12px", sm: "12px", md: "14px", xl: "16px" },
              lineHeight: { xs: "20px", sm: "24px", md: "20px" },
            }}
          >
            {ButtonName}
          </Typography>
        </Box>
      )}
    </Button>
  );
};

export default StaticNavButton;
