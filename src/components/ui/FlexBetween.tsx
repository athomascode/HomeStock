import { Box, BoxProps } from '@mui/material';

/**
 * A reusable flex container that aligns items in a row with space implicitly between them.
 * Common replacement for `<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>`
 */
export default function FlexBetween({ children, sx, ...props }: BoxProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
