import React, { useState } from 'react';
import {
    TextField,
    InputAdornment,
    IconButton,
    FormHelperText,
    FormControl,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

/**
 * CustomInput – wrapper around MUI TextField with password toggle support.
 *
 * Props:
 *  - label {string}
 *  - error {string}    – error message to display
 *  - type {string}     – 'text' | 'email' | 'password' | etc.
 *  - ...rest           – forwarded to MUI TextField
 */
const CustomInput = ({
    label,
    error = '',
    type = 'text',
    fullWidth = true,
    ...rest
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    return (
        <FormControl fullWidth={fullWidth} error={!!error} sx={{ mb: 2 }}>
            <TextField
                label={label}
                type={isPassword ? (showPassword ? 'text' : 'password') : type}
                error={!!error}
                fullWidth={fullWidth}
                variant="outlined"
                InputProps={
                    isPassword
                        ? {
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setShowPassword((v) => !v)}
                                        edge="end"
                                        aria-label="toggle password visibility"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }
                        : undefined
                }
                {...rest}
            />
            {error && (
                <FormHelperText sx={{ ml: 0 }}>{error}</FormHelperText>
            )}
        </FormControl>
    );
};

export default CustomInput;
