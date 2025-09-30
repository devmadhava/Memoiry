import { Pressable, StyleSheet } from "react-native";
import { ThemedView } from "./ThemedView";
import { moderateScale, moderateVerticalScale } from "react-native-size-matters";
import Animated, { useSharedValue, useAnimatedStyle, withTiming, interpolate, Extrapolation, interpolateColor } from "react-native-reanimated";
import { ThemedText } from "./ThemedText";
import { useEffect, useState } from "react";

// type ToggleProps = {
//     text1?: string,
//     text2?: string,
//     color1?: string,
//     color2?: string,
//     onPress?: () => void,
//     onToggleLeft?: () => void,
//     onToggleRight?: () => void,
//     isFocused: boolean
// }

type ToggleProps = {
    text1?: string,
    text2?: string,
    color1?: string,
    color2?: string,
    canToggle?: boolean, // Restricts toggling
    toggleState?: boolean, // Controlled toggle state
    onToggleChange?: (state: boolean) => void, // Unified callback
    isFocused: boolean
}

export default function Toggle({
    // text1 = 'Read', text2 = 'Edit', color1 = '#FFF', color2 = '#222', onToggleLeft, onToggleRight, isFocused
    text1 = 'Read',
    text2 = 'Edit',
    color1 = '#FFF',
    color2 = '#222',
    canToggle = true,
    toggleState,
    onToggleChange,
    isFocused,
}: ToggleProps) {
    const sv = useSharedValue(0);
    const buttonTranslateXValue = moderateScale(70 - 25 - 5);
    const [toggleText, setToggleText] = useState(text1);
    const [textOrientation, setTextOrientation] = useState<'flex-start' | 'flex-end'>('flex-start');

    const animatedContainerStyle = useAnimatedStyle(() => {
        const backgroundColor = interpolateColor(sv.value, [0, 100], [color1, color2]);
        return {
            backgroundColor: backgroundColor
        }
    });

    const animatedButtonStyle = useAnimatedStyle(() => {
        const translateX = interpolate(sv.value, [0, 100], [buttonTranslateXValue, 5], Extrapolation.CLAMP);
        const backgroundColor = interpolateColor(sv.value, [0, 100], [color2, color1]);
        return {
            transform: [{ translateX: translateX }],
            backgroundColor: backgroundColor
        }
    });

    const animatedTextStyle = useAnimatedStyle(() => {
        const color = interpolateColor(sv.value, [0, 100], [color2, color1]);
        return {
            color: color
        }
    });

    useEffect(() => {
        if (!isFocused) {
            sv.value = withTiming(0);
            onToggleChange?.(false); // Reset toggle when not focused
            setToggleText(text1);
            return;
        }
    }, [isFocused]);

    useEffect(() => {
        if (typeof toggleState === "boolean") {
            sv.value = withTiming(toggleState ? 100 : 0);
            setToggleText(toggleState ? text2 : text1)
            setTextOrientation(toggleState ? 'flex-end' : 'flex-start');
        }
    }, [isFocused, toggleState])

    function handleToggle() {
        if (!canToggle) return; // Restrict toggling if not allowed
        const newState = sv.value === 0;
        sv.value = withTiming(newState ? 100 : 0);
        setToggleText(newState ? text2 : text1)
        setTextOrientation(newState ? 'flex-end' : 'flex-start');
        onToggleChange?.(newState); // Notify parent of state change
    }

    return (
        <Pressable onPress={handleToggle}>
            <Animated.View style={[styles.container, animatedContainerStyle]}>
                <Animated.View style={[styles.button, animatedButtonStyle]}></Animated.View>
                <Animated.Text style={[styles.text, animatedTextStyle, {alignSelf: textOrientation}]} >
                    {toggleText}
                    {/* {sv.value === 0 ? text1 : text2} */}
                </Animated.Text>
            </Animated.View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',

        // height: moderateScale(30),
        // width: moderateScale(70),
        // borderRadius: moderateScale(15),


        height: moderateScale(30),
        width: moderateScale(70),
        borderRadius: moderateScale(15),

        justifyContent: 'center',
    },

    button: {
        position: 'absolute',
        // width: moderateScale(25),
        // height: moderateScale(25),
        // borderRadius: moderateScale(15),
        
        width: moderateScale(25),
        height: moderateScale(25),
        borderRadius: moderateScale(15),
    },

    text: {
        marginHorizontal: moderateScale(7),
        fontSize: moderateScale(12),
        lineHeight: 16,
        fontFamily: 'OpenSans_600SemiBold'
    },
});