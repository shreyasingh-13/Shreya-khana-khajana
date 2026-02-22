import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Avatar,
    Divider,
    Alert,
    Snackbar,
    Chip,
} from '@mui/material';
import { Person, Edit, Save, Cancel, Badge, Phone, Email, LocationOn } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { updateUserProfile } from '../../services/authService';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import {
    validateName,
    validatePhone,
    validateEmail,
    validateAddress,
} from '../../utils/validators';

const Profile = () => {
    const { user, updateUser } = useAuth();

    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);
    const [snackOpen, setSnackOpen] = useState(false);
    const [snackMsg, setSnackMsg] = useState('');
    const [snackSeverity, setSnackSeverity] = useState('success');

    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {
            name: validateName(form.name),
            email: validateEmail(form.email),
            phone: validatePhone(form.phone),
            address: validateAddress(form.address),
        };
        setErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleSave = async () => {
        if (!validate()) return;
        setLoading(true);
        try {
            const updated = await updateUserProfile(user.id, form);
            updateUser(updated);
            setEditMode(false);
            setSnackMsg('Profile updated successfully! 🎉');
            setSnackSeverity('success');
            setSnackOpen(true);
        } catch (err) {
            setSnackMsg(err.message || 'Update failed. Please try again.');
            setSnackSeverity('error');
            setSnackOpen(true);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setForm({
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || '',
            address: user?.address || '',
        });
        setErrors({});
        setEditMode(false);
    };

    const infoItems = [
        { icon: <Badge />, label: 'Full Name', value: user?.name },
        { icon: <Email />, label: 'Email', value: user?.email },
        { icon: <Phone />, label: 'Phone', value: user?.phone || 'Not set' },
        { icon: <LocationOn />, label: 'Address', value: user?.address || 'Not set' },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '80vh' }}>
            {/* Header */}
            <Box sx={{ background: 'linear-gradient(135deg, #D84315, #BF360C)', py: 5, textAlign: 'center' }}>
                <Container>
                    <Typography variant="h3" fontWeight={800} color="white">
                        My Profile
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mt: 0.5 }}>
                        Manage your account information
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="md" sx={{ py: 5 }}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '280px 1fr' },
                        gap: 4,
                        alignItems: 'start',
                    }}
                >
                    {/* ── Left: Avatar Card ── */}
                    <Paper
                        elevation={0}
                        sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}
                    >
                        <Avatar
                            sx={{
                                width: 100,
                                height: 100,
                                bgcolor: 'primary.main',
                                fontSize: '2.5rem',
                                fontWeight: 800,
                                mx: 'auto',
                                mb: 2,
                                boxShadow: '0 4px 16px rgba(216,67,21,0.3)',
                            }}
                        >
                            {user?.name?.charAt(0).toUpperCase()}
                        </Avatar>
                        <Typography variant="h6" fontWeight={700}>
                            {user?.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mb={2}>
                            {user?.email}
                        </Typography>
                        <Chip
                            icon={<Person />}
                            label="Customer"
                            color="primary"
                            variant="outlined"
                            size="small"
                        />
                        {user?.createdAt && (
                            <Typography variant="caption" display="block" color="text.secondary" mt={2}>
                                Member since{' '}
                                {new Date(user.createdAt).toLocaleDateString('en-IN', {
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </Typography>
                        )}
                    </Paper>

                    {/* ── Right: Profile Form/Details ── */}
                    <Paper
                        elevation={0}
                        sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}
                    >
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                            <Typography variant="h6" fontWeight={700}>
                                Account Details
                            </Typography>
                            {!editMode ? (
                                <CustomButton
                                    variant="outlined"
                                    size="small"
                                    startIcon={<Edit />}
                                    onClick={() => setEditMode(true)}
                                >
                                    Edit Profile
                                </CustomButton>
                            ) : (
                                <Box display="flex" gap={1}>
                                    <CustomButton
                                        variant="outlined"
                                        size="small"
                                        startIcon={<Cancel />}
                                        onClick={handleCancel}
                                        color="inherit"
                                    >
                                        Cancel
                                    </CustomButton>
                                    <CustomButton
                                        size="small"
                                        startIcon={<Save />}
                                        loading={loading}
                                        onClick={handleSave}
                                    >
                                        Save
                                    </CustomButton>
                                </Box>
                            )}
                        </Box>

                        <Divider sx={{ mb: 3 }} />

                        {/* View Mode */}
                        {!editMode ? (
                            <Box>
                                {infoItems.map(({ icon, label, value }) => (
                                    <Box
                                        key={label}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: 2,
                                            mb: 3,
                                            p: 2,
                                            bgcolor: 'background.default',
                                            borderRadius: 2,
                                        }}
                                    >
                                        <Box sx={{ color: 'primary.main', mt: 0.3 }}>{icon}</Box>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
                                                {label}
                                            </Typography>
                                            <Typography variant="body1" fontWeight={600}>
                                                {value}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        ) : (
                            /* Edit Mode */
                            <Box>
                                <CustomInput
                                    label="Full Name"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    error={errors.name}
                                />
                                <CustomInput
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    error={errors.email}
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
                                    label="Delivery Address"
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    error={errors.address}
                                    multiline
                                    rows={3}
                                />
                            </Box>
                        )}
                    </Paper>
                </Box>
            </Container>

            {/* Snackbar */}
            <Snackbar
                open={snackOpen}
                autoHideDuration={3500}
                onClose={() => setSnackOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setSnackOpen(false)}
                    severity={snackSeverity}
                    variant="filled"
                    sx={{ borderRadius: 3, fontWeight: 600 }}
                >
                    {snackMsg}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Profile;
