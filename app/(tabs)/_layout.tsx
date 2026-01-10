import Feather from '@expo/vector-icons/Feather';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    // 1. Position & Floating Spacing
                    position: 'absolute',
                    bottom: insets.bottom > 0 ? insets.bottom : 20, // Lift it off the bottom
                    // left: 20,
                    // right: 20,
                    marginRight: 15,
                    marginLeft: 15,
                    
                    // 2. Shape & Appearance
                    height: 60,
                    borderRadius: 30, // Make it a rounded pill
                    backgroundColor: '#1C1C1E', // Solid color if not using BlurView
                    borderTopWidth: 0,
                    
                    // 3. Shadow/Elevation for floating effect
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.3,
                    shadowRadius: 20,
                    elevation: 10,
                    
                    // 4. Content alignment
                    paddingBottom: 0, 
                },
                // Add the glass effect to the floating shape
                tabBarBackground: () => (
                    <BlurView
                        intensity={80}
                        tint="dark"
                        style={{
                            ...StyleSheet.absoluteFillObject,
                            borderRadius: 30, // Must match tabBarStyle borderRadius
                            overflow: 'hidden',
                            backgroundColor: 'rgba(28, 28, 30, 0.8)', // Semi-transparent overlay
                        }}
                    />
                ),
                tabBarActiveTintColor: '#ddff00',
                tabBarInactiveTintColor: '#ffffff',
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '600',
                    marginBottom: 8,
                },
                tabBarIconStyle: {
                    marginTop: 8,
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <Feather name="home" size={22} color={color} />,
                }}
            />
            <Tabs.Screen
                name="Profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <FontAwesome5 name="user" size={20} color={color} />,
                }}
            />
        </Tabs>
    );
}