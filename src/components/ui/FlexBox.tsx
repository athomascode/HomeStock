import { Box, BoxProps } from '@mui/material';

interface FlexBoxProps extends BoxProps {
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
}

/**
 * A layout primitive to replace boilerplate Box sx flex definitions.
 */
export default function FlexBox({
  align = 'stretch',
  justify = 'flex-start',
  direction = 'row',
  wrap = 'nowrap',
  children,
  sx,
  ...props
}: FlexBoxProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: align,
        justifyContent: justify,
        flexDirection: direction,
        flexWrap: wrap,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
