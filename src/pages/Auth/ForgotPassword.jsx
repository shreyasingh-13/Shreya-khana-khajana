import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Alert,
    Link as MuiLink,
    Collapse,
} from '@mui/material';
import { Restaurant, LockReset, ArrowBack, CheckCircleOutline } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../../services/authService';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { validateEmail } from '../../utils/validators';
import { APP_NAME } from '../../utils/constants';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validateEmail(email);
        setEmailError(err);
        if (err) return;

        setLoading(true);
        setServerError('');
        try {
            await forgotPassword(email);
            setSuccess(true);
        } catch (error) {
            setServerError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #D84315 0%, #BF360C 50%, #7B1A0C 100%)',
                px: 2,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, sm: 5 },
                    maxWidth: 460,
                    width: '100%',
                    borderRadius: 4,
                    boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
                }}
            >
                <Box textAlign="center" mb={3}>
                    <Box
                        sx={{
                            width: 70,
                            height: 70,
                            bgcolor: success ? 'success.main' : 'primary.main',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2,
                            boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                            transition: 'bgcolor 0.3s',
                        }}
                    >
                        {success ? (
                            <CheckCircleOutline sx={{ color: 'white', fontSize: 36 }} />
                        ) : (
                            <LockReset sx={{ color: 'white', fontSize: 36 }} />
                        )}
                    </Box>
                    <Typography variant="h5" fontWeight={800} color="primary.main">
                        {APP_NAME}
                    </Typography>
                </Box>

                {!success ? (
                    <>
                        <Typography variant="h6" fontWeight={700} mb={0.5}>
                            Forgot Password? 🔑
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mb={3}>
                            Enter your registered email and we'll send you a reset link.
                        </Typography>

                        {serverError && (
                            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                                {serverError}
                            </Alert>
                        )}

                        <Box component="form" onSubmit={handleSubmit} noValidate>
                            <CustomInput
                                label="Email Address"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setEmailError('');
                                    setServerError('');
                                }}
                                error={emailError}
                                autoComplete="email"
                            />
                            <CustomButton
                                type="submit"
                                loading={loading}
                                fullWidth
                                size="large"
                                startIcon={<Restaurant />}
                                sx={{ mt: 1 }}
                            >
                                Send Reset Link
                            </CustomButton>
                        </Box>
                    </>
                ) : (
                    <Box textAlign="center">
                        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                            <Typography fontWeight={600}>Email Sent!</Typography>
                            Password reset instructions have been sent to <strong>{email}</strong>
                        </Alert>
                        <Typography variant="body2" color="text.secondary" mb={3}>
                            Please check your inbox and follow the instructions to reset your password.
                        </Typography>
                    </Box>
                )}

                <Box mt={3} textAlign="center">
                    <MuiLink
                        component={Link}
                        to="/login"
                        variant="body2"
                        color="primary.main"
                        underline="hover"
                        fontWeight={600}
                        sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}
                    >
                        <ArrowBack fontSize="small" />
                        Back to Sign In
                    </MuiLink>
                </Box>
            </Paper>
        </Box>
    );
};

export default ForgotPassword;
