import { createContext, useState } from "react";
import { account } from "../lib/appwrite";
import { ID } from "react-native-appwrite";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    async function login(email, password) {
        try {
            const currentUser = await account.get();
            setUser(currentUser);
            console.log("Already logged in");
            return;
        } catch {
            // 没有 session，继续登录
        }

        try {
            await account.createEmailPasswordSession(email, password);
            const response = await account.get();
            setUser(response);
            console.log("Login success");
        } catch (error) {
            console.error("Login error:", error);
        }
    }

    async function register(email, password) {
        try {
            await account.create(ID.unique(), email, password);
            await login(email, password);
        } catch (error) {
            console.error("Registration error:", error);
        }
    }

    return (
        <UserContext.Provider value={{ user, login, register }}>
            {children}
        </UserContext.Provider>
    )
}