import { Pressable, StyleSheet, Text, useColorScheme, View, ViewStyle } from "react-native";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import { Entypo } from "@expo/vector-icons";
import RNDateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import useAppStore from "@/store/appStore";
import { PlatformPressable } from "@react-navigation/elements";
import textStyles from "@/styles/text";
import { formatDate } from "@/services/dates";

type DatePickerProps = {
    value: Date;
    setValue: any;
    style?: ViewStyle;
    contentContainerStyle?: ViewStyle;
    onDateChange?: (value: any) => void;
    backgroundColor?: string;
}

export default function DatePicker({ value, setValue, style, contentContainerStyle, backgroundColor, onDateChange } : DatePickerProps) {
    const [showPicker, setShowPicker] = useState(false);
    const {colors} = useAppStore();
    
    const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
        // setShowPicker(false);
        // if (selectedDate) {
        //     setValue(selectedDate);
        // }
        setShowPicker(false);
        if (!selectedDate) return;

        const formattedDate = formatDate(value);
        const formattedSelectedDate = formatDate(selectedDate);
        
        if (formattedDate !== formattedSelectedDate) {
            // setValue(selectedDate)
            onDateChange && onDateChange(selectedDate);
        }
    }

    const handlePress = () => {
        setShowPicker(true)
    }

    const handleCancel = () => {
        setShowPicker(false)
    }

    return (
        <View style={[styles.wrapper, {backgroundColor: backgroundColor || colors.background}, style]}>
            <PlatformPressable onPress={handlePress} style={[styles.container, contentContainerStyle]}>
                <Text style={[styles.text, {color: colors.text}]}>
                    {value?.toLocaleDateString('en-GB', {day: '2-digit', month: 'short', year: 'numeric'})}
                </Text>
                <Entypo size={16} name="chevron-down" color={colors.text} />
            </PlatformPressable>
            {showPicker && <RNDateTimePicker mode="date" value={value} onPointerCancel={handleCancel} onTouchCancel={handleCancel} onChange={handleChange}/>}
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        // alignSelf: 'flex-start',
        overflow: 'hidden',
        // borderRadius: 55,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        padding: 16,
        alignSelf: 'flex-start',
    },
    text: {
        ...textStyles.date
    }
});