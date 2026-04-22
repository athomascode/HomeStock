import { Typography, TypographyProps } from '@mui/material';

interface TextProps extends TypographyProps {
  weight?: 'light' | 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold';
  transform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
  italic?: boolean;
}

const fontWeightMap = {
  light: 300,
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800,
};

/**
 * A text primitive to simplify Typography styling without verbose sx objects.
 */
export default function Text({
  weight,
  transform = 'none',
  italic = false,
  children,
  sx,
  ...props
}: TextProps) {
  return (
    <Typography
      sx={{
        ...(weight && { fontWeight: fontWeightMap[weight] }),
        textTransform: transform,
        fontStyle: italic ? 'italic' : 'normal',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Typography>
  );
}
