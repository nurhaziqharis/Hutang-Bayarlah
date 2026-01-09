import authservice from '@/services/authservice';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView // 1. Import ScrollView
    ,

    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native';

const RegisterScreen = () => {
    // ... state variables stay the same ...
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    // Focus states
    const [nameFocused, setNameFocused] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);
    const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !password || !confirmPassword) {
            setError('All fields are required.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setLoading(true);
        setError('');
        try {
            const success = await authservice.register(name, email);
            if (success) {
                router.replace('/(tabs)');
            } else {
                setError('Registration failed. Please try again.');
            }
        } catch (e) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            // 2. behavior="padding" is usually best for iOS, null or "height" for Android
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.container}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                {/* 3. Wrap content in a ScrollView */}
                <ScrollView 
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.inner}>
                        {/* Header Section */}
                        <View style={styles.headerContainer}>
                            <View style={styles.iconContainer}>
                                <Text style={styles.iconText}>💰</Text>
                            </View>
                            <Text style={styles.title}>Create Account</Text>
                            <Text style={styles.subtitle}>Join Hutang Bayarlah today</Text>
                        </View>

                        {/* Form Section */}
                        <View style={styles.formContainer}>
                            {error ? (
                                <View style={styles.errorContainer}>
                                    <Text style={styles.errorIcon}>⚠️</Text>
                                    <Text style={styles.error}>{error}</Text>
                                </View>
                            ) : null}

                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Full Name</Text>
                                <View style={[styles.inputContainer, nameFocused && styles.inputContainerFocused]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter your full name"
                                        placeholderTextColor="#666"
                                        value={name}
                                        onChangeText={setName}
                                        editable={!loading}
                                        onFocus={() => setNameFocused(true)}
                                        onBlur={() => setNameFocused(false)}
                                    />
                                </View>
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Email</Text>
                                <View style={[styles.inputContainer, emailFocused && styles.inputContainerFocused]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter your email"
                                        placeholderTextColor="#666"
                                        value={email}
                                        onChangeText={setEmail}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        editable={!loading}
                                        onFocus={() => setEmailFocused(true)}
                                        onBlur={() => setEmailFocused(false)}
                                    />
                                </View>
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Password</Text>
                                <View style={[styles.inputContainer, passwordFocused && styles.inputContainerFocused]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter your password"
                                        placeholderTextColor="#666"
                                        value={password}
                                        onChangeText={setPassword}
                                        secureTextEntry
                                        editable={!loading}
                                        onFocus={() => setPasswordFocused(true)}
                                        onBlur={() => setPasswordFocused(false)}
                                    />
                                </View>
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Confirm Password</Text>
                                <View style={[styles.inputContainer, confirmPasswordFocused && styles.inputContainerFocused]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Confirm your password"
                                        placeholderTextColor="#666"
                                        value={confirmPassword}
                                        onChangeText={setConfirmPassword}
                                        secureTextEntry
                                        editable={!loading}
                                        onFocus={() => setConfirmPasswordFocused(true)}
                                        onBlur={() => setConfirmPasswordFocused(false)}
                                    />
                                </View>
                            </View>

                            <TouchableOpacity 
                                style={[styles.registerButton, loading && styles.registerButtonDisabled]}
                                onPress={handleRegister}
                                disabled={loading}
                                activeOpacity={0.8}
                            >
                                {loading ? (
                                    <ActivityIndicator size="small" color="#fff" />
                                ) : (
                                    <Text style={styles.registerButtonText}>Sign Up</Text>
                                )}
                            </TouchableOpacity>
                        </View>

                        {/* Bottom Section */}
                        <View style={styles.bottomSection}>
                            <Text style={styles.bottomText}>Already have an account?</Text>
                            <TouchableOpacity onPress={() => router.back()}>
                                <Text style={styles.loginText}>Login</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.copyrightContainer}>
                            <Text style={styles.copyrightText}>© 2026 Forestone. All rights reserved.</Text>
                        </View>
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    scrollContent: {
        flexGrow: 1, // Crucial for making the content fill the screen
    },
    inner: {
        padding: 24,
        flex: 1,
        justifyContent: 'space-between',
    },
    // ... all other styles remain the same ...
    headerContainer: { alignItems: 'center', marginTop: 40, marginBottom: 30 },
    iconContainer: { width: 80, height: 80, borderRadius: 20, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#2a2a2a' },
    iconText: { fontSize: 40 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
    subtitle: { fontSize: 16, color: '#888' },
    formContainer: { flex: 1 },
    errorContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2a1515', borderRadius: 12, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: '#ff4444' },
    errorIcon: { fontSize: 16, marginRight: 8 },
    error: { color: '#ff6666', fontSize: 14, flex: 1 },
    inputWrapper: { marginBottom: 16 },
    inputLabel: { color: '#aaa', fontSize: 14, marginBottom: 8, fontWeight: '600' },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1a', borderRadius: 12, borderWidth: 2, borderColor: '#2a2a2a', paddingHorizontal: 16, height: 56 },
    inputContainerFocused: { borderColor: '#4a90e2', backgroundColor: '#1f1f1f' },
    input: { flex: 1, color: '#fff', fontSize: 16 },
    registerButton: { backgroundColor: '#4a90e2', height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
    registerButtonDisabled: { backgroundColor: '#2a5080' },
    registerButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    bottomSection: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 16 },
    bottomText: { color: '#888', fontSize: 14, marginRight: 4 },
    loginText: { color: '#4a90e2', fontSize: 14, fontWeight: 'bold' },
    copyrightContainer: { alignItems: 'center', marginBottom: 20 },
    copyrightText: { color: '#555', fontSize: 12 },
});

export default RegisterScreen;