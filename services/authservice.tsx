
class AuthService {
    /**
     * Helper to simulate network delay
     */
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
            // Simulate network delay
            await this.sleep(2000);

            // Dummy login logic
            if (email === "admin@example.com" && password === "password") {
                return true;
            }
            return false;       
        } catch (error) {
            console.error('Error during login:', error);
            return false;
        }
    }

    async register(fullname: string,email: string, password: string): Promise<boolean> {
        try {
            // Simulate network delay
            await this.sleep(2000);

            // Dummy registration logic
            if (email && password) {
                return true;
            }
            return false;       
        } catch (error) {
            console.error('Error during registration:', error);
            return false;
        }
    }
}

export default new AuthService();