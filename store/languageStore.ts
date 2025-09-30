import i18n from "@/configs/i18n";
import { create } from "zustand";

/**
 * Default values for the language store.
 * This can be used for reference or initialization.
 */
const defaultValues = {
    language: 'en',
}

/**
 * Interface for the LanguageStore.
 */
interface LanguageStore {
    /**
     * Current language setting.
     */
    language: string;

    /**
     * Sets the language to the specified value.
     * @param value - The language code to set.
     */
    setLanguage: (value: string) => void;

    /**
     * Translates a string using the provided language.
     * @param value - The key for the translation.
     * @param params - Additional parameters to pass to the translation function.
     * @returns The translated string.
     */
    intl: (value: string, ...params: any[]) => any;
}

/**
 * Language store created using Zustand.
 * Provides access to the current language and methods to set the language and get translations.
 * @returns The language store state and methods.
 */
const useLanguageStore = create<LanguageStore>((set) => ({
    language: 'en',
    /**
     * Updates the current language and sets the new language in the i18n configuration.
     * @param value - The language code to set.
     */
    setLanguage: (value: string) => {
        i18n.locale = value;
        set({language: value});
    },
    /**
     * Translates a string using the current language settings.
     * @param value - The key for the translation.
     * @param params - Additional parameters to pass to the translation function.
     * @returns The translated string.
     */
    intl: (value: string, ...params: any[]) => i18n.t(value, ...params),
}));

export default useLanguageStore;
