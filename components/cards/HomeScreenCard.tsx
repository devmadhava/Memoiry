import useAppStore from "@/store/appStore";
import viewStyles from "@/styles/views";
import { Image, StyleSheet, Text, View } from "react-native";
import { moderateScale } from "react-native-size-matters";

type HighlightCardProps = {
    date: string;
    month: string;
    year: string;
    style?: object;
}

export default function HomeScreenCard({ date, month, year, style }: HighlightCardProps) {
    const {colors} = useAppStore();

    console.log(date, month, year)

    return (
        <View style={[styles.container, {backgroundColor: colors.white}, style]}>
            <View style={styles.dateContainer}>
                <Text style={[styles.text, {fontSize: moderateScale(16)}]}>{month}</Text>
                <Text style={[styles.text, {fontSize: moderateScale(112), lineHeight: moderateScale(125), height: moderateScale(100)}]}>{date}</Text>
                <Text style={[styles.text, {fontSize: moderateScale(22)}]}>{year}</Text>
            </View>
            <Image style={styles.image} source={require('@/assets/images/index-hero.png')} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        borderRadius: 16,
        aspectRatio: 1.6,
        flexDirection: 'row',
        overflow: 'hidden',
    },

    dateContainer: {
        position: 'relative',
        zIndex: 1,
        width: '50%',
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        backgroundColor: '#5ae4a7',
        alignItems: 'center',
        justifyContent: 'center'
    },

    text: {
        fontFamily: 'OpenSans_700Bold',
        color: '#FFF',
        textTransform: 'uppercase',
        textAlignVertical: 'center',
    },

    image: {
        position: 'absolute',
        padding: 0,
        bottom: 0,
        right: 0
    }
});