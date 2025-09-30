import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import i18n from "@/configs/i18n";
import { ThemeColors, Themes } from "@/types/store-types";
import { Colors } from "@/constants/Colors";

/**
 * Interface for the CourseStore state.
 */
interface CourseStore {
    /**
     * Stores the language preference of the user.
     */
    storeLanguagePreference: string; 

    /**
     * Sets the language preference for the store and updates the i18n locale.
     * @param value - The language code to set.
     */
    setStoreLanguagePreference: (value: string) => void;

    /**
     * Tracks whether the user has completed onboarding.
     */
    hasOnboarded: boolean;

    /**
     * Sets the onboarding completion status.
     * @param value - The onboarding status.
     */
    setHasOnboarded: (value: boolean) => void;

    /**
     * Tracks the current app theme.
     */
    theme: Themes;

    /**
     * The associated colors for the selected theme.
     */
    colors: ThemeColors;

    /**
     * Sets the theme and associated color.
     * @param value - The Themes status.
     */
    setTheme: (value: Themes) => void;
}

/**
 * App store created using Zustand and persisted with AsyncStorage.
 * Stores the language preference and onboarding status.
 * The state is persisted across app reloads.
 * @returns The app store state and methods.
 */
const useAppStore = create<CourseStore>()(
  persist(
    (set, get) => ({
        storeLanguagePreference: 'en',
        setStoreLanguagePreference: (value: string) => {
            i18n.locale = value;
            set({storeLanguagePreference: value});
        },
        hasOnboarded: false,
        setHasOnboarded: (value: boolean) => set({ hasOnboarded: value }),
        theme: 'light',
        colors: Colors.light,
        setTheme: (value: Themes) => set({
            theme: value,
            colors: Colors[value],
        }),
    }),
    {
        name: "app-storage", // Name of the storage key
        storage: createJSONStorage(() => AsyncStorage), // Storage method using AsyncStorage
    }
  )
);

export default useAppStore;
