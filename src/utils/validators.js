// Form validation utilities

export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!re.test(email)) return 'Enter a valid email address';
    return '';
};

export const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return '';
};

export const validateName = (name) => {
    if (!name || !name.trim()) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
};

export const validatePhone = (phone) => {
    const re = /^[6-9]\d{9}$/;
    if (!phone) return 'Phone number is required';
    if (!re.test(phone)) return 'Enter a valid 10-digit Indian phone number';
    return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
    if (!confirmPassword) return 'Please confirm your password';
    if (password !== confirmPassword) return 'Passwords do not match';
    return '';
};

export const validateAddress = (address) => {
    if (!address || !address.trim()) return 'Address is required';
    if (address.trim().length < 10) return 'Enter a complete address';
    return '';
};
