

import { StyleSheet, type ViewStyle } from "react-native";
import { moderateScale } from "react-native-size-matters";

/**
 * Styles for Views (Shared Styles) elements in the application.
 * 
 * These styles are used to define the appearance of views, such as shadow, border,
 * and outline. They help ensure consistent styling across the app.
 * 
 * @constant
 * @property {ViewStyle} shadow - The style for the Shadow of Views. 
 * @property {ViewStyle} outline - The style for the Outine of Views. 
 */
const viewStyles = StyleSheet.create({
    shadow: {
        shadowColor: "#000",
        shadowOffset: {
        	width: 0,
        	height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,

        elevation: 4,
    },
    outline: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    contentContainer: {
        width: '90%',
        marginHorizontal: 'auto',
        gap: 24,
        paddingBottom: 60 + 25 + 16,
    }
});

export default viewStyles;
