import useAppStore from "@/store/appStore";
import textStyles from "@/styles/text";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { moderateScale } from "react-native-size-matters";

type CustomInputProps = {
    label: string,
    style?: object,
    value?: string,
    setValue: (val :  string) => void;
    readonly?: boolean;
    labelBackgroundColor?: string,
}

export default function CustomInput({ label, style, value, setValue, readonly = false, labelBackgroundColor }: CustomInputProps) {
    const {colors} = useAppStore();
    labelBackgroundColor = labelBackgroundColor ? labelBackgroundColor : colors.white;
    function handleChange(val : string) {
        setValue(val);
    }

    return (
        <View style={[styles.wrapper, style]} >
            <TextInput readOnly={readonly} value={value || ''} onChangeText={handleChange} style={styles.container}/>
            <View style={[styles.labelContainer, {backgroundColor: labelBackgroundColor}]}>
            {/* <View style={[styles.labelContainer, {backgroundColor: colors.white}]}> */}
                <Text style={[styles.text, {color: colors.text}]}>{label || 'Label'}</Text>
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
    }
});