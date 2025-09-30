import { UserStore } from "@/types/store-types";
import { create } from "zustand";

/**
 * Default values for the user store.
 */
const defaultValues: Partial<UserStore> = {
    name: "John Doe",
    username: "johnDoe",
    email: "johndoe@example.com",
    age: "99", // Default age
    userId: "default-uuid", // Default user ID
    language: "en", // Default language (English)
    isLoggedIn: false, // Default logged-in state
    timezone: "UTC", // Default timezone
    hasOnboarded: false,
};

/**
 * Zustand store for managing user-related state.
 * 
 * This store holds information about the user's name, username, email, age, userId, language, logged-in status, and timezone.
 * 
 * @returns The user store state with methods to manipulate user information.
 */
const useUserStore = create<UserStore>((set) => ({
    name: defaultValues.name ?? "",
    username: defaultValues.username ?? "",
    email: defaultValues.email ?? "",
    age: defaultValues.age ?? "",
    userId: defaultValues.userId ?? "",
    language: defaultValues.language ?? "en",
    isLoggedIn: defaultValues.isLoggedIn ?? false,
    timezone: defaultValues.timezone ?? "UTC",
    hasOnboarded: defaultValues.hasOnboarded ?? false,


    setName: (name: string) => set(() => ({ name })),
    setUsername: (username: string) => set(() => ({ username })),
    setEmail: (email: string) => set(() => ({ email })),
    setAge: (age: string) => set(() => ({ age })),
    setUserId: (userId: string) => set(() => ({ userId })),
    setLanguage: (language: string) => set(() => ({ language })),
    setIsLoggedIn: (isLoggedIn: boolean) => set(() => ({ isLoggedIn })),
    setTimezone: (timezone: string) => set(() => ({ timezone })),
    sethasOnboarded: (hasOnboarded: boolean) => set(() => ({hasOnboarded})),
    setAll: (values: Partial<UserStore>) =>
        set((state) => ({
            ...state,
            ...values,
        })),
}));

export default useUserStore;
