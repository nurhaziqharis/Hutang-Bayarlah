/**
 * Login Screen - Hutang Bayarlah
 * Copyright © 2026 Forestone. All rights reserved.
 */

import authservice from '@/services/authservice';
import { router, useLocalSearchParams } from 'expo-router'; // Added useLocalSearchParams
import React, { useEffect, useState } from 'react'; // Added useEffect
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native';

const LoginScreen = () => {
    const params = useLocalSearchParams(); // Catch params from register
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(''); // State for green toast
    const [loading, setLoading] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);

    // Check for registration success parameters
    useEffect(() => {
        if (params.registered === 'true') {
            setSuccess('Account created! You can now login.');
            if (params.initialEmail) {
                setEmail(params.initialEmail as string);
            }
        }
    }, [params]);

    const handleLogin = async () => {
        // if (email === '' || password === '') {
        //     setError('Email and password are required.');
        //     setSuccess(''); // Clear success if error happens
        //     return;
        // }
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const success = await authservice.login(email, password);
            if (success) {
                router.replace('/(tabs)');
            } else {
                setError('Invalid email or password.');
            }
        } catch (e) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.container}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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
                            <Text style={styles.title}>Hutang Bayarlah</Text>
                            <Text style={styles.subtitle}>Track your debts with ease</Text>
                        </View>

                        {/* Form Section */}
                        <View style={styles.formContainer}>
                            {/* Error Toast */}
                            {error ? (
                                <View style={styles.errorContainer}>
                                    <Text style={styles.errorIcon}>⚠️</Text>
                                    <Text style={styles.error}>{error}</Text>
                                </View>
                            ) : null}

                            {/* Success Toast */}
                            {success ? (
                                <View style={styles.successContainer}>
                                    <Text style={styles.successIcon}>✅</Text>
                                    <Text style={styles.successText}>{success}</Text>
                                </View>
                            ) : null}

                            {/* Email Input */}
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Email</Text>
                                <View style={[
                                    styles.inputContainer,
                                    emailFocused && styles.inputContainerFocused
                                ]}>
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

                            {/* Password Input */}
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputLabel}>Password</Text>
                                <View style={[
                                    styles.inputContainer,
                                    passwordFocused && styles.inputContainerFocused
                                ]}>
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

                            {/* Login Button */}
                            <TouchableOpacity 
                                style={[styles.loginButton, loading && styles.loginButtonDisabled]}
                                onPress={handleLogin}
                                disabled={loading}
                                activeOpacity={0.8}
                            >
                                {loading ? (
                                    <ActivityIndicator size="small" color="#fff" />
                                ) : (
                                    <Text style={styles.loginButtonText}>Login</Text>
                                )}
                            </TouchableOpacity>

                            {/* Footer Links */}
                            <View style={styles.footerLinks}>
                                <TouchableOpacity>
                                    <Text style={styles.linkText}>Forgot Password?</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Bottom Section */}
                        <View style={styles.bottomSection}>
                            <Text style={styles.bottomText}>Don't have an account?</Text>
                            <TouchableOpacity onPress={() => router.push('/register')}>
                                <Text style={styles.signupText}>Sign Up</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Copyright */}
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
    container: { flex: 1, backgroundColor: '#0a0a0a' },
    scrollContent: { flexGrow: 1 },
    inner: { padding: 24, flex: 1, justifyContent: 'space-between' },
    headerContainer: { alignItems: 'center', marginTop: 60, marginBottom: 40 },
    iconContainer: { 
        width: 80, height: 80, borderRadius: 20, backgroundColor: '#1a1a1a', 
        justifyContent: 'center', alignItems: 'center', marginBottom: 20, 
        borderWidth: 1, borderColor: '#2a2a2a' 
    },
    iconText: { fontSize: 40 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
    subtitle: { fontSize: 16, color: '#888' },
    formContainer: { flex: 1 },
    
    // Error Styles
    errorContainer: { 
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#2a1515', 
        borderRadius: 12, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: '#ff4444' 
    },
    errorIcon: { fontSize: 16, marginRight: 8 },
    error: { color: '#ff6666', fontSize: 14, flex: 1 },

    // Success Styles
    successContainer: { 
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#152a1a', 
        borderRadius: 12, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: '#44ff44' 
    },
    successIcon: { fontSize: 16, marginRight: 8 },
    successText: { color: '#66ff66', fontSize: 14, flex: 1, fontWeight: '600' },

    inputWrapper: { marginBottom: 20 },
    inputLabel: { color: '#aaa', fontSize: 14, marginBottom: 8, fontWeight: '600' },
    inputContainer: { 
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1a', 
        borderRadius: 12, borderWidth: 2, borderColor: '#2a2a2a', paddingHorizontal: 16, height: 56 
    },
    inputContainerFocused: { borderColor: '#4a90e2', backgroundColor: '#1f1f1f' },
    input: { flex: 1, color: '#fff', fontSize: 16 },
    loginButton: { 
        backgroundColor: '#4a90e2', height: 56, borderRadius: 12, 
        justifyContent: 'center', alignItems: 'center', marginTop: 10 
    },
    loginButtonDisabled: { backgroundColor: '#2a5080' },
    loginButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    footerLinks: { alignItems: 'center', marginTop: 20 },
    linkText: { color: '#4a90e2', fontSize: 14 },
    bottomSection: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 16 },
    bottomText: { color: '#888', fontSize: 14, marginRight: 4 },
    signupText: { color: '#4a90e2', fontSize: 14, fontWeight: 'bold' },
    copyrightContainer: { alignItems: 'center', marginBottom: 20 },
    copyrightText: { color: '#555', fontSize: 12 },
});

export default LoginScreen;