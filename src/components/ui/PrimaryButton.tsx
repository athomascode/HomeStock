import React from 'react';
import { Button, ButtonProps } from '@mui/material';

interface PrimaryButtonProps extends ButtonProps {
  component?: React.ElementType;
  to?: string;
}

/**
 * A generalized primary action button that explicitly enforces the application theme
 * (rounded corners, micro-shadows, contained styling) so it doesn't need to be
 * written inline everywhere.
 */
export default function PrimaryButton({ children, sx, className, ...props }: PrimaryButtonProps) {
  return (
    <Button
      variant="contained"
      color="primary"
      className={`micro-shadow card-hover ${className || ''}`}
      sx={{
        borderRadius: '12px',
        textTransform: 'none',
        fontWeight: 600,
        px: 3,
        py: 1,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
