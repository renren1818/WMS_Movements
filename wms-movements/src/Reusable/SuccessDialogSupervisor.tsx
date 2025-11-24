import React from 'react';
import { Dialog, DialogContent, DialogActions, Typography, Button, Box, styled } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const SuccessIcon = styled(CheckCircleIcon)(({ theme }) => ({
  fontSize: 60,
  color: theme.palette.info.main,
  marginBottom: theme.spacing(1)
}));

const StyledDialogContent = styled(DialogContent)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center'
}));

const StyledButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1, 8),
  fontWeight: 600,
  fontSize: '1rem',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
}));

interface SuccessDialogProps {
  open: boolean;
  onClose: () => void;
  message: string | React.ReactNode;
  onBackToPanel: () => void;
  title?: string;
}

const SuccessDialog: React.FC<SuccessDialogProps> = ({
  open,
  onClose,
  message,
  onBackToPanel,
  title = 'Success',
}) => {

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          width: '320px'
        }
      }}
    >
      <StyledDialogContent>
        <SuccessIcon />

        <Typography variant="h5" sx={{ fontWeight: 600, marginBottom: 1, color: '#0288d1' }}>{title}</Typography>
        <Typography variant="h6" sx={{ color: '#000000' }}>{message}</Typography>
      </StyledDialogContent>

      <DialogActions sx={{ justifyContent: 'center', paddingBottom: 4 }}>
        <StyledButton variant="contained" sx={{ backgroundColor: '#0288d1', }} onClick={onBackToPanel}>Back to Panel</StyledButton>
      </DialogActions>

    </Dialog>
  );
};

export default SuccessDialog;