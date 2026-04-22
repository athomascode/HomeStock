import { TextField, InputAdornment, TextFieldProps } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

/**
 * A standardized search input with built-in borderless styling,
 * rounded corners, a search icon adornment, and the global green focus shadow.
 * Replaces `commonInputSx` duplications.
 */
export default function SearchInput({ sx, slotProps, ...props }: TextFieldProps) {
  return (
    <TextField
      variant="outlined"
      size="small"
      placeholder={props.placeholder || 'Search...'}
      sx={{
        '& .MuiOutlinedInput-root': {
          backgroundColor: '#F5F5F5',
          borderRadius: '12px',
          transition: 'all 0.2s ease',
          '& fieldset': {
            border: 'none',
          },
          '&:hover fieldset': {
            border: 'none',
          },
          '&.Mui-focused': {
            boxShadow: '0 0 0 2px rgba(31, 173, 78, 0.2)',
          },
        },
        '& .MuiOutlinedInput-input': {
          padding: '10px 14px',
        },
        ...sx,
      }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
            </InputAdornment>
          ),
          ...slotProps?.input,
        },
        ...slotProps,
      }}
      {...props}
    />
  );
}
