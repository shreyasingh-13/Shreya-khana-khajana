import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    FormControlLabel,
    Checkbox,
    Divider,
    Alert,
    Link as MuiLink,
} from '@mui/material';
import { Restaurant, Login as LoginIcon } from '@mui/icons-material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/authService';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { validateEmail, validatePassword } from '../../utils/validators';
import { APP_NAME, APP_TAGLINE } from '../../utils/constants';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const from = location.state?.from?.pathname || '/home';

    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        // Clear field error on change
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
        setServerError('');
    };

    const validate = () => {
        const newErrors = {
            email: validateEmail(form.email),
            password: validatePassword(form.password),
        };
        setErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            const user = await loginUser(form.email, form.password, rememberMe);
            login(user);
            navigate(from, { replace: true });
        } catch (err) {
            setServerError(err.message);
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
                py: 4,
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
                {/* Header */}
                <Box textAlign="center" mb={3}>
                    <Box
                        sx={{
                            width: 70,
                            height: 70,
                            bgcolor: 'primary.main',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2,
                            boxShadow: '0 4px 16px rgba(216,67,21,0.4)',
                        }}
                    >
                        <Restaurant sx={{ color: 'white', fontSize: 36 }} />
                    </Box>
                    <Typography variant="h5" fontWeight={800} color="primary.main">
                        {APP_NAME}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                        {APP_TAGLINE}
                    </Typography>
                </Box>

                <Typography variant="h6" fontWeight={700} mb={0.5}>
                    Welcome back! 👋
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Sign in to your account to continue
                </Typography>

                {/* Server error */}
                {serverError && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                        {serverError}
                    </Alert>
                )}

                {/* Form */}
                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <CustomInput
                        label="Email Address"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                        autoComplete="email"
                    />
                    <CustomInput
                        label="Password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                        autoComplete="current-password"
                    />

                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    color="primary"
                                    size="small"
                                />
                            }
                            label={<Typography variant="body2">Remember me</Typography>}
                        />
                        <MuiLink
                            component={Link}
                            to="/forgot-password"
                            variant="body2"
                            color="primary.main"
                            underline="hover"
                            fontWeight={600}
                        >
                            Forgot Password?
                        </MuiLink>
                    </Box>

                    <CustomButton
                        type="submit"
                        loading={loading}
                        fullWidth
                        size="large"
                        startIcon={<LoginIcon />}
                    >
                        Sign In
                    </CustomButton>
                </Box>

                <Divider sx={{ my: 3 }}>
                    <Typography variant="caption" color="text.secondary">
                        OR
                    </Typography>
                </Divider>

                <Typography variant="body2" textAlign="center">
                    Don't have an account?{' '}
                    <MuiLink
                        component={Link}
                        to="/signup"
                        fontWeight={700}
                        color="primary.main"
                        underline="hover"
                    >
                        Sign Up
                    </MuiLink>
                </Typography>

                {/* Demo hint */}
                <Box mt={2} p={1.5} bgcolor="secondary.light" borderRadius={2}>
                    <Typography variant="caption" color="text.secondary" display="block" textAlign="center">
                        💡 New here? Create an account in seconds!
                    </Typography>
                </Box>
            </Paper>
        </Box>
    );
};

export default Login;
