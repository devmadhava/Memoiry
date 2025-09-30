import useAppStore from "@/store/appStore";
import textStyles from "@/styles/text";
import { Entypo } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { PlatformPressable } from "@react-navigation/elements";

type CustomInputProps = {
    label: string,
    style?: object,
    value?: string,
    setValue: (val :  string) => void;
    readonly?: boolean;
    labelBackgroundColor?: string,
}

export default function CustomPasswordInput({ label, style, value, setValue, readonly = false, labelBackgroundColor }: CustomInputProps) {
    const {colors} = useAppStore();
    labelBackgroundColor = labelBackgroundColor ? labelBackgroundColor : colors.white;
    const [hideText, setHideText] = useState<boolean>(true);

    function handleChange(val : string) {
        setValue(val);
    }

    return (
        <View style={[styles.wrapper, style]} >
            <TextInput secureTextEntry={hideText} readOnly={readonly} value={value || ''} onChangeText={handleChange} style={styles.container}/>
            <View style={[styles.labelContainer, {backgroundColor: labelBackgroundColor}]}>
                <Text style={[styles.text, {color: colors.text}]}>{label || 'Label'}</Text>
            </View>

            <View style={styles.iconContainer}>
                <PlatformPressable style={styles.icon}>
                    <Entypo color={colors.text} name={hideText ? 'eye-with-line' : 'eye'} size={moderateScale(18)} />
                </PlatformPressable>
            </View>
            
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'relative',
        paddingVertical: moderateScale(10),
    },
    labelContainer: {
        position: 'absolute',
        top: 2,
        // left: moderateScale(25),
        left: 16,
        paddingHorizontal: 4
    },
    container: {
        borderRadius: moderateScale(15),
        paddingHorizontal: moderateScale(20),
        paddingVertical: moderateScale(5),
        borderColor: '#222',
        borderWidth: 2,
        fontSize: moderateScale(16),
        color: '#222',
        fontFamily: 'Montserrat_400Regular'
    },
    text: {
        ...textStyles.label
    },
    iconContainer: {
        position: 'absolute',
        top: '50%',
        transform: [{translateX: '-50%'}],
        right: 16,
        borderRadius: 8,
        overflow: 'hidden'
    },
    icon: {
        // position: 'absolute',
        // top: '50%',
        // transform: [{translateX: '-50%'}],
        // right: 16,
        // paddingHorizontal: 4
        padding: 2
    }
});