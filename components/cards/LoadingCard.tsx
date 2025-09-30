import { ActivityIndicator, StyleSheet, Text, View, ViewStyle } from "react-native";
import { PlatformPressable } from "@react-navigation/elements";
import { moderateScale, moderateVerticalScale, verticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";

type CardProps = {
    color?: string;
    style?: ViewStyle;
    contentContainerStyle?: ViewStyle;
}

export default function LoadingCard({
    color = "#ffe4f6", 
    style, 
}: CardProps) {
    const {colors} = useAppStore();

    return (
        <View style={[styles.wrapper, {backgroundColor: color} , style]}>
            <PlatformPressable style={styles.container}>
                <ActivityIndicator size={moderateScale(55)} color={colors.tabIconSelected} />
            </PlatformPressable>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        overflow: 'hidden',
        borderRadius: 16,
    },

    container: {
        minHeight: verticalScale(125),
        position: 'relative',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center'
    },
})