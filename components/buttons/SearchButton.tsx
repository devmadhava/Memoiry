import { AntDesign, Feather } from "@expo/vector-icons";
import { StyleSheet, View, ViewStyle } from "react-native";
import { PlatformPressable } from "@react-navigation/elements";
import { moderateScale, moderateVerticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import useAppStore from "@/store/appStore";

type BackButtonProps = {
    style?: ViewStyle;
    contentContainerStyle?: ViewStyle;
}

/**
 * A button component that navigates the user back to the search screen.
 * 
 * @component
 * @example
 * // Usage example
 * 
 * @param {Object} props - The props for the SearchButton component.
 * @param {Object} [props.style] - Additional styles for the wrapper view.
 * @param {Object} [props.contentContainerStyle] - Additional styles for the button container.
 * 
 * @returns {JSX.Element} The SearchButton component.
 */
export default function SearchButton({style, contentContainerStyle} : BackButtonProps)  : JSX.Element {
    const {colors} = useAppStore();

    return (
        <View style={[styles.wrapper, style]}>
            <PlatformPressable onPress={() => router.push('/(tabs)/search')} style={[{ backgroundColor: colors.white }, styles.container, contentContainerStyle]}>
                <AntDesign size={moderateScale(28)} color={colors.text} name={'search1'}/>
            </PlatformPressable>
        </View>
    )
}

/**
 * Styles for the BackButton component.
 * 
 * @property {ViewStyle} wrapper - The style for the wrapper view of the button.
 * @property {ViewStyle} container - The style for the button container.
 */
const styles = StyleSheet.create({
    wrapper: {
        width: moderateVerticalScale(46),
        height: moderateVerticalScale(46),
        borderRadius: moderateVerticalScale(23),
        overflow: 'hidden'
    },

    container: {
        width: moderateVerticalScale(46),
        height: moderateVerticalScale(46),
        borderRadius: moderateVerticalScale(23),
        justifyContent: 'center',
        alignItems: 'center'
    }
});