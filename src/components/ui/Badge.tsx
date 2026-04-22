import { Box, BoxProps } from '@mui/material';

interface BadgeProps extends BoxProps {
  color?: 'primary' | 'error' | 'warning' | 'info' | 'success' | 'secondary';
  variant?: 'filled' | 'outlined' | 'soft';
}

/**
 * A standard status pill to replace raw-styled boxes for categories and alerts.
 */
export default function Badge({
  color = 'primary',
  variant = 'filled',
  children,
  sx,
  ...props
}: BadgeProps) {

  // Resolve background and text colors based on variant and semantic color
  const resolveColors = () => {
    if (variant === 'filled') {
      return {
        bgcolor: `${color}.main`,
        color: `${color}.contrastText`,
        border: 'none',
      };
    }
    if (variant === 'soft') {
      return {
        bgcolor: `rgba(var(--mui-palette-${color}-mainChannel) / 0.1)`, // Simplified hack for alpha
        color: `${color}.main`,
        border: 'none',
      };
    }
    // outlined
    return {
      bgcolor: 'transparent',
      color: `${color}.main`,
      border: '1px solid',
      borderColor: `${color}.main`,
    };
  };

  const colors = resolveColors();

  // Special case overrides to match your exact hexes from before if needed
  if (color === 'error' && variant === 'filled') {
      colors.bgcolor = '#e11d48';
      colors.color = 'white';
  } else if (color === 'warning' && variant === 'filled') {
      colors.bgcolor = '#F59E0B';
      colors.color = 'white';
  } else if (color === 'secondary' && variant === 'filled') {
      colors.bgcolor = '#8B5CF6'; 
      colors.color = 'white';
  }


  return (
    <Box
      sx={{
        px: 1,
        py: 0.5,
        borderRadius: 1,
        fontSize: '0.625rem',
        fontWeight: 800,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...colors,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
