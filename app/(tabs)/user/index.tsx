import { ScrollView, StyleSheet, View } from "react-native";
import { moderateScale, verticalScale } from "react-native-size-matters";
import Banner from "@/components/user/Banner";
import HomeScreenHeader from "@/components/headers/HomeScreenHeader";
import UserOptions from "@/components/user/UserOptions";
import viewStyles from "@/styles/views";
import useAppStore from "@/store/appStore";
import { SafeAreaView } from "react-native-safe-area-context";

export default function UserScreen() {
    const {colors} = useAppStore();
    
    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <HomeScreenHeader style={{marginBottom: 16}} />
            <ScrollView contentContainerStyle={{...viewStyles.contentContainer}}>
                <Banner />
                <UserOptions style={styles.options} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    formContainer: {
        marginHorizontal: moderateScale(25),
        backgroundColor: '#FFF',
        paddingHorizontal: moderateScale(10),
        paddingVertical: moderateScale(25),
        borderRadius: moderateScale(25),
    },
    options: {
        // marginTop: moderateScale(25)
    }
});