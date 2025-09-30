import { Pressable, StyleSheet, useColorScheme, View, ViewStyle } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { ThemedText } from "../ThemedText";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";
import { PlatformPressable } from "@react-navigation/elements";

type CustomButtonProps = {
    label: string;
    style?: ViewStyle;
    onPress: () => void;
    backgroundColor?: string;
    color?: string;
}

export default function PrimaryButton({ label, style, onPress, backgroundColor, color } : CustomButtonProps) {
    const {colors} = useAppStore();
    color = color || colors.white;
    backgroundColor = backgroundColor || colors.text;

    return (
        <View style={[styles.wrapper, style, {backgroundColor}]}>
            <PlatformPressable onPress={onPress} style={[styles.container]}>
                <ThemedText color={color} style={{...textStyles.button}}>
                    {label || 'Button'}
                </ThemedText>
            </PlatformPressable>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        // alignSelf: 'flex-end',
        borderRadius: 55,
        overflow: 'hidden',
    },

    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 32,
        paddingVertical: 16,
        // alignSelf: 'flex-end',
        borderRadius: 55,
    }
});