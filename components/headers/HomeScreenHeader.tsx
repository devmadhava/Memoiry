import { StyleSheet, Text, View, ViewStyle } from "react-native";
import BackButton from "../buttons/BackButton";
import useLanguageStore from "@/store/languageStore";
import useUserStore from "@/store/userStore";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";
import SearchButton from "../buttons/SearchButton";

export default function HomeScreenHeader({style}: {style?: ViewStyle}) {
    const {intl} = useLanguageStore();
    const {username} = useUserStore();
    const {colors} = useAppStore();

    return (
        <View style={[styles.container, style]}>
            <Text style={[textStyles.headline, {color: colors.text}]}>{intl("hi")}, {username || 'John Doe'}</Text>
            <SearchButton />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // padding: 16,
        paddingVertical: 16,
        // backgroundColor: 'pink',
        width: '90%',
        marginHorizontal: 'auto'
    }
});