import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Alert,
    Link as MuiLink,
    Divider,
} from '@mui/material';
import { Restaurant, PersonAdd } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { registerUser } from '../../services/authService';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import {
    validateEmail,
    validatePassword,
    validateName,
    validatePhone,
    validateConfirmPassword,
} from '../../utils/validators';
import { APP_NAME } from '../../utils/constants';

const Signup = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
        setServerError('');
    };

    const validate = () => {
        const newErrors = {
            name: validateName(form.name),
            email: validateEmail(form.email),
            phone: validatePhone(form.phone),
            password: validatePassword(form.password),
            confirmPassword: validateConfirmPassword(form.password, form.confirmPassword),
        };
        setErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            const user = await registerUser(form);
            login(user);
            navigate('/home', { replace: true });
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
                    maxWidth: 500,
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
                </Box>

                <Typography variant="h6" fontWeight={700} mb={0.5}>
                    Create your account 🍽️
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Join us and explore authentic flavors!
                </Typography>

                {serverError && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                        {serverError}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <CustomInput
                        label="Full Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        error={errors.name}
                        autoComplete="name"
                    />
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
                        label="Phone Number"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        error={errors.phone}
                        inputProps={{ maxLength: 10 }}
                    />
                    <CustomInput
                        label="Password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                        autoComplete="new-password"
                    />
                    <CustomInput
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                        autoComplete="new-password"
                    />

                    <CustomButton
                        type="submit"
                        loading={loading}
                        fullWidth
                        size="large"
                        startIcon={<PersonAdd />}
                        sx={{ mt: 1 }}
                    >
                        Create Account
                    </CustomButton>
                </Box>

                <Divider sx={{ my: 3 }}>
                    <Typography variant="caption" color="text.secondary">
                        OR
                    </Typography>
                </Divider>

                <Typography variant="body2" textAlign="center">
                    Already have an account?{' '}
                    <MuiLink
                        component={Link}
                        to="/login"
                        fontWeight={700}
                        color="primary.main"
                        underline="hover"
                    >
                        Sign In
                    </MuiLink>
                </Typography>
            </Paper>
        </Box>
    );
};

export default Signup;
