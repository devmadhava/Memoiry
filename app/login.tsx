import { StyleSheet, ScrollView,  View, Text, Image } from 'react-native';
import { moderateScale, verticalScale } from "react-native-size-matters";
import * as SQLite from 'expo-sqlite';
import { useState } from 'react';
import CustomInput from '@/components/form/CustomInput';
import textStyles from '@/styles/text';
import useAppStore from '@/store/appStore';
import PrimaryButton from '@/components/buttons/PrimaryButton';
import HomeScreenHeader from '@/components/headers/HomeScreenHeader';
import viewStyles from '@/styles/views';
import { createJournalEntry } from '@/services/sqlite/journals';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLanguageStore from '@/store/languageStore';
import CustomPasswordInput from '@/components/form/CustomPasswordInput';


export default function TabTwoScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const {intl} = useLanguageStore();
    const {colors} = useAppStore();

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            {/* <HomeScreenHeader style={{marginBottom: 16}}/> */}
            {/* <ScrollView contentContainerStyle={{...viewStyles.contentContainer}}>
                <View style={styles.scrollContainer}>
                    <View style={[styles.formContainer, {backgroundColor: colors.white}]}>
                        <Text style={styles.formTitle}>Enter the details</Text>
                        <CustomInput value={postTitle} setValue={setPostTitle} label='Title' />
                        <CustomInput value={postTag} setValue={setPostTag} label='Tag' />
                    </View>
                    <PrimaryButton onPress={handlePress} style={styles.button} label='Create' />
                </View>
            </ScrollView> */}

            <ScrollView>
            <View style={styles.imageContainer}>
                <Image style={{width: 'auto', height: '100%', aspectRatio: 0.89}} source={require('@/assets/images/blob.png')} />
            </View>

            <View style={{...viewStyles.contentContainer}}>
                <View style={[styles.formContainer]}>
                    <Text style={styles.formTitle}>{intl("login")}</Text>
                    <CustomInput labelBackgroundColor={colors.background} label={intl('email')} value={email} setValue={setEmail} />
                    <CustomPasswordInput labelBackgroundColor={colors.background} label={intl('password')} value={password} setValue={setPassword} />
                </View>
            </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
      flex: 1,
    //   backgroundColor: '#C1D9D7',
    //   paddingTop: moderateScale(45) 
    },
    imageContainer: {
        width:'auto',
        backgroundColor: 'red',
        aspectRatio: 0.89
    },
    formContainer: {
        // paddingHorizontal: 24,
        paddingVertical: 24,
        borderRadius: 16,
        borderCurve: 'continuous',
        gap: 16,
        // ...viewStyles.shadow,
    },
    formTitle: {
        marginBottom: 4,
        ...textStyles.title,
    },
});