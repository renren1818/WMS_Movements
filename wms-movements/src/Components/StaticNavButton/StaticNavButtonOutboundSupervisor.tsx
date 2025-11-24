import React from "react";
import { Box, Typography, IconButton, Button, Badge } from "@mui/material";
import theme from "../../Theme/Theme";
import { usePanelContext } from "../../Context/PanelContext";

interface StaticNavButtonProps {
  ButtonName: React.ReactNode;
  onClick: () => void;
  Icon: React.ReactNode;
  badgeCount?: number;
  isActive: boolean;
}

const StaticNavButton = ({
  onClick,
  ButtonName,
  Icon,
  badgeCount = 0,
  isActive,
}: StaticNavButtonProps) => {
  const { isIconize, SetIsIconize } = usePanelContext();

  return (
    <Box
      className='StaticNavButton'
      sx={{
        position: "relative",
        marginTop: "6px !important"
      }}
    >
      {badgeCount > 0 && (
        <Badge
          badgeContent={badgeCount}
          color="error"
          sx={{
            position: "absolute",
            top: {
              sm: '17px',
              lg: '20px'
            },
            right: {
              sm: '11px',
              lg: '15px'
            },
            "& .MuiBadge-badge": {
              fontSize: 12,
              height: { sm: 14, lg: 16 },
              minWidth: { sm: 14, lg: 16 },
              padding: "1px",
            },
          }}
        />
      )}

      <Button
        onClick={() => {
          onClick();
          if (ButtonName === "Movements") SetIsIconize(true);
          else SetIsIconize(true);
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          border: `2px solid ${isActive ? theme.palette.success.main : "#ccc"}`,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.5)",
          width: {
            xs: "100%",
            sm: "150px",
            lg: "200px",
            xl: "240px"
          },
          height: "auto",
          backgroundColor: isActive ? theme.palette.success.main : "white",
          marginTop: "6px",
          textTransform: "none",
          overflow: "hidden",
          boxSizing: "border-box",
          pl: 3,
          pr: 2,
          pt: { md: 1, lg: 1.5, xl: 0 },
          pb: { md: 1, l: 1.5, xl: 0 },
          '&:hover': {
            backgroundColor: isActive ? theme.palette.success.dark : '#f5f5f5',
          },
        }}
      >
        <IconButton
          sx={{
            color: isActive ? "white" : "primary.main",
            marginRight: 1,
            padding: 0,
            backgroundColor: "transparent",
            "&:hover": {
              backgroundColor: "transparent",
            },
            width: { xs: "40px", sm: "50px", md: "40px", xl: "45px" },
            height: { xs: "40px", sm: "50px", md: "40px", xl: "60px" },
          }}
          aria-label='Assign Container'
        >
          <IconButton
            size={"medium"}
            edge='start'
            color='inherit'
            aria-label='open drawer'
            sx={{
              outline: `5px solid ${theme.palette.warning.main}`,
            }}
          >
            {React.isValidElement(Icon) && React.cloneElement(Icon as React.ReactElement, {
              sx: { color: isActive ? 'white' : 'inherit' }
            })}
          </IconButton>
        </IconButton>

        {isIconize && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flexGrow: 1,
              ml: 1,
            }}
          >
            <Typography
              variant='h6'
              component='h4'
              sx={{
                textAlign: "left",
                fontWeight: 700,
                color: isActive ? "white" : "primary.main",
                fontSize: { xs: "12px", sm: "12px", md: "14px", xl: "16px" },
                lineHeight: { xs: "12px", sm: "12px", md: "14px", lg: "20px" },
              }}
            >
              {ButtonName}
            </Typography>
          </Box>
        )}
      </Button>
    </Box>
  );
};

export default StaticNavButton;
