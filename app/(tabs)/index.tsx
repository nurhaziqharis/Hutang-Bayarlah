import { useAuth } from '@/services/authcontextservice';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    const { user } = useAuth();

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome Home</Text>
                
                <Text style={styles.subtitle}>
                    Logged in as: {user?.email || 'Guest'}
                </Text>
                <Text style={styles.body}>Your user ID is: {user?.email}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 5, // Added a little space
    },
    // ADDED THIS KEY:
    body: {
        fontSize: 14,
        color: '#888',
    },
});