import { Box, BoxProps } from '@mui/material';

interface CardProps extends BoxProps {
  hoverable?: boolean;
  padded?: boolean;
}

/**
 * A standard container matching the application's card metrics (borders, shadows, hover effects).
 */
export default function Card({
  hoverable = false,
  padded = true,
  children,
  className = '',
  sx,
  ...props
}: CardProps) {
  const baseClasses = 'micro-shadow';
  const combinedClasses = `${baseClasses} ${hoverable ? 'card-hover' : ''} ${className}`.trim();

  return (
    <Box
      className={combinedClasses}
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 3, // xl
        p: padded ? 2.5 : 0,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
