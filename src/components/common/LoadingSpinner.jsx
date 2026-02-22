import React from 'react';
import { CircularProgress, Box } from '@mui/material';

/**
 * Reusable loading spinner.
 * @param {boolean} fullScreen - If true, fills the entire viewport.
 */
const LoadingSpinner = ({ fullScreen = false }) => {
    return (
        <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            height={fullScreen ? '100vh' : '200px'}
        >
            <CircularProgress color="primary" size={48} thickness={4} />
        </Box>
    );
};

export default LoadingSpinner;
