import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserStore } from "@/types/store-types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/**
 * Default values for the user store.
 */
const defaultValues: Partial<UserStore> = {
    name: "",
    username: "",
    email: "",
    age: "",
    userId: "",
    language: "en", // Default language (English)
    isLoggedIn: false, // Default logged-in state
    timezone: "UTC", // Default timezone
    hasOnboarded: false,
};

/**
 * Zustand store for managing user-related state with persistence.
 * 
 * This store holds information about the user's name, username, email, age, userId, language, logged-in status, and timezone.
 * The state is persisted across app reloads using AsyncStorage.
 * 
 * @returns The user store state with methods to manipulate user information.
 */
const useUserStore = create<UserStore>()(
    persist(
        (set) => ({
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
            sethasOnboarded: (hasOnboarded: boolean) => set(() => ({ hasOnboarded })),
            setAll: (values: Partial<UserStore>) =>
                set((state) => ({
                    ...state,
                    ...values,
                })),
        }),
        {
            name: "user-storage", // Name of the storage key
            storage: createJSONStorage(() => AsyncStorage), // Storage method using AsyncStorage
        }
    )
);

export default useUserStore;
