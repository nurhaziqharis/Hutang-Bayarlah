import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { LoginResponseDTO } from '../dtos/loginresponsedto';

const api = axios.create({
    baseURL: 'http://192.168.1.73:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

class AuthService {
    private sleep(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async checkUserLoggedIn(): Promise<boolean> {
        try {
            // 1. Actually wait for 3 seconds
            await this.sleep(3000);

            // 2. Access the EXPO_PUBLIC variable
            const isLoggedIn = process.env.EXPO_PUBLIC_ISLOGGEDIN;
            
            console.log("is LoggedIn env:", isLoggedIn);

            // 3. Check the value (Note: env values are always strings)
            return isLoggedIn === "true";
        } catch (error) {
            console.error('Error checking user login status:', error);
            return false;
        }
    }

    async login(email: string, password: string): Promise<boolean> {
    try {
        const response = await api.post<LoginResponseDTO>('/users/login', {
            email,
            password,
        });

        const { issuccess, access_token, user } = response.data;

        if (issuccess && access_token) {
            await SecureStore.setItemAsync('user_token', access_token);
            if (user) {
                await SecureStore.setItemAsync('user_info', JSON.stringify(user));
            }

            return true;
        }
        return false;
    } catch (error) {
        console.error('Login failed:', error);
        return false;
    }
}

    async register(fullname: string, email: string, password: string): Promise<boolean> {
        try {
            
            const response = await api.post('/users/create', {
                fullname: fullname,
                email: email,
                password: password,
                role: 'user'
            });

            await this.sleep(2000);

            console.log("Registration response:", response.data);

            if (response.status === 201 || response.status === 200) {
                return true;
            }
            
            return false;
        } catch (error: any) {
            if (error.response) {
                console.error('Backend Error:', error.response.data.message);
            } else if (error.request) {
                console.error('Network Error: No response from server');
            } else {
                console.error('Error:', error.message);
            }
            return false;
        }
    }

    async logout(): Promise<void> {
        try {
            await SecureStore.deleteItemAsync('user_token');
            await SecureStore.deleteItemAsync('user_info');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    }
}

export default new AuthService();