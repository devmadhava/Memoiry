/**
 * Defines the available theme options.
 * @type {'dark' | 'light'}
 */
export type Themes = 'dark' | 'light';

/**
 * Describes the color scheme used for the theme.
 * Contains color properties used for various UI elements.
 */
export type ThemeColors = {
    /**
     * The color used for text elements.
     * @type {string}
     */
    text: string;

    /**
     * The background color for the UI.
     * @type {string}
     */
    background: string;

    /**
     * The color used for tint effects (like highlights).
     * @type {string}
     */
    tint: string;

    /**
     * The color used for icons.
     * @type {string}
     */
    icon: string;

    /**
     * The default color for tab icons.
     * @type {string}
     */
    tabIconDefault: string;

    /**
     * The selected color for tab icons.
     * @type {string}
     */
    tabIconSelected: string;

    /**
     * The selected shade of White.
     * @type {string}
     */
    white: string;

    accent: string;
    cardColors: string[];
    danger: string;
}

// /**
//  * Represents the user-related state.
//  * Contains information about the user's name and username.
//  */
// export interface UserStore {
//     /**
//      * The name of the user.
//      * @type {string}
//      */
//     name: string;

//     /**
//      * The username of the user.
//      * @type {string}
//      */
//     username: string;
// }


/**
 * Represents the user-related state.
 * Contains information about the user's name, username, email, age, userId, language, login status, and timezone.
 */
export interface UserStore {
    /**
     * The name of the user.
     * @type {string}
     */
    name: string;

    /**
     * The username of the user.
     * @type {string}
     */
    username: string;

    /**
     * The email address of the user.
     * @type {string}
     */
    email: string;

    /**
     * The age of the user.
     * @type {string}
     */
    age: string;

    /**
     * The unique identifier for the user.
     * @type {string}
     */
    userId: string;

    /**
     * The preferred language of the user.
     * @type {string}
     */
    language: string;

    /**
     * Indicates whether the user is logged in.
     * @type {boolean}
     */
    isLoggedIn: boolean;

    /**
     * The timezone of the user.
     * @type {string}
     */
    timezone: string;

    /**
     * The onboarding has been done or not.
     * @type {boolean}
     */
    hasOnboarded: boolean,

    /**
     * Sets the name of the user.
     * @param name The new name to set.
     */
    setName(name: string): void;

    /**
     * Sets the username of the user.
     * @param username The new username to set.
     */
    setUsername(username: string): void;

    /**
     * Sets the email of the user.
     * @param email The new email to set.
     */
    setEmail(email: string): void;

    /**
     * Sets the age of the user.
     * @param age The new age to set.
     */
    setAge(age: string): void;

    /**
     * Sets the user ID.
     * @param userId The new user ID to set.
     */
    setUserId(userId: string): void;

    /**
     * Sets the preferred language of the user.
     * @param language The new language to set.
     */
    setLanguage(language: string): void;

    /**
     * Sets the login status of the user.
     * @param isLoggedIn The new login status to set.
     */
    setIsLoggedIn(isLoggedIn: boolean): void;

    /**
     * Sets the timezone of the user.
     * @param timezone The new timezone to set.
     */
    setTimezone(timezone: string): void;

    /**
     * Sets the onboarding.
     * @param hasOnboarded Has the user Onboarded.
     */
        sethasOnboarded(hasOnboarded: boolean): void;

    /**
     * Updates multiple properties of the user.
     * Only updates the provided values, keeping others unchanged.
     * @param values An object containing the values to update.
     */
    setAll(values: Partial<UserStore>): void;
}
