import React from 'react';
import { Button, CircularProgress } from '@mui/material';

/**
 * CustomButton – wrapper around MUI Button with built-in loading state.
 *
 * Props:
 *  - loading {boolean}  – shows spinner instead of children
 *  - variant {string}   – MUI variant (contained | outlined | text)
 *  - children {node}    – button label
 *  - ...rest            – any other MUI Button props
 */
const CustomButton = ({
    children,
    loading = false,
    variant = 'contained',
    color = 'primary',
    disabled,
    sx = {},
    ...rest
}) => {
    return (
        <Button
            variant={variant}
            color={color}
            disabled={disabled || loading}
            sx={{ minWidth: 120, position: 'relative', ...sx }}
            {...rest}
        >
            {loading ? (
                <CircularProgress size={22} color="inherit" sx={{ mr: children ? 1 : 0 }} />
            ) : (
                children
            )}
        </Button>
    );
};

export default CustomButton;
