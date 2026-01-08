import authservice from '@/services/authservice'; // Note: Ensure casing matches your file
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Button,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableWithoutFeedback,
    View
} from 'react-native';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false); // New loading state

    const handleLogin = async () => {
        if (email === '' || password === '') {
            setError('Email and password are required.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // 1. Wait for the service to check credentials
            const success = await authservice.login(email, password);

            if (success) {
                // 2. If successful, redirect to the Home screen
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
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.inner}>
                    <Text style={styles.title}>Hutang Bayarlah</Text>
                    
                    {error ? <Text style={styles.error}>{error}</Text> : null}
                    
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!loading} // Disable input while loading
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        editable={!loading} // Disable input while loading
                    />
                    
                    <View style={styles.buttonContainer}>
                        {loading ? (
                            <ActivityIndicator size="small" color="#0000ff" />
                        ) : (
                            <Button title="Login" onPress={handleLogin} />
                        )}
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
};

// ... styles remain the same

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    inner: {
        padding: 24,
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 40,
        textAlign: 'center',
        color: '#1a1a1a',
    },
    input: {
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 16,
        paddingHorizontal: 15,
        backgroundColor: '#f9f9f9',
    },
    error: {
        color: 'red',
        marginBottom: 12,
        textAlign: 'center',
    },
    buttonContainer: {
        marginTop: 10,
    }
});

export default LoginScreen;