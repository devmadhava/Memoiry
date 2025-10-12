import { StyleSheet, ScrollView, View, Text, Image, Alert } from 'react-native';
import { moderateScale, verticalScale } from "react-native-size-matters";
import { useState } from 'react';
import CustomInput from '@/components/form/CustomInput';
import textStyles from '@/styles/text';
import useAppStore from '@/store/appStore';
import PrimaryButton from '@/components/buttons/PrimaryButton';
import viewStyles from '@/styles/views';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLanguageStore from '@/store/languageStore';
import useUserStore from '@/store/userStore';
import { createUserProfile } from '@/services/sqlite/users';
import { useSQLiteContext } from 'expo-sqlite';
import { router } from 'expo-router';

export default function ProfileSetupScreen() {
    const [name, setName] = useState('');
    const {colors} = useAppStore();
    const {intl} = useLanguageStore();
    const {setName: setUserName, setUsername, setUserId, sethasOnboarded} = useUserStore();
    const db = useSQLiteContext();

    async function handleContinue() {
        if (!name.trim()) {
            Alert.alert(intl("profileSetup"), intl("nameRequired"));
            return;
        }

        try {
            // Create user profile in SQLite
            const userId = await createUserProfile(db, name.trim(), '', '');
            
            // Update user store
            setUserName(name.trim());
            setUsername(name.trim().toLowerCase().replace(/\s+/g, '_'));
            setUserId(userId.toString());
            sethasOnboarded(true);

            // Navigate to main app
            router.replace('/(tabs)');
        } catch (error) {
            console.error('Error creating user profile:', error);
            Alert.alert('Error', 'Failed to create profile. Please try again.');
        }
    }

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.imageContainer}>
                    <Image 
                        style={styles.blobImage} 
                        source={require('@/assets/images/blob.png')} 
                    />
                </View>

                <View style={styles.contentContainer}>
                    <View style={styles.textContainer}>
                        <Text style={[styles.welcomeTitle, {color: colors.text}]}>
                            {intl("welcomeToMemoiry")}
                        </Text>
                        <Text style={[styles.subtitle, {color: colors.text}]}>
                            {intl("setUpYourProfile")}
                        </Text>
                    </View>

                    <View style={[styles.formContainer, {backgroundColor: colors.white}]}>
                        <Text style={[styles.formTitle, {color: colors.text}]}>
                            {intl("whatShouldWeCallYou")}
                        </Text>
                        <CustomInput 
                            labelBackgroundColor={colors.background}
                            label={intl('enterYourName')} 
                            value={name} 
                            setValue={setName}
                            // placeholder={intl('enterYourName')}
                        />
                    </View>

                    <PrimaryButton 
                        onPress={handleContinue} 
                        style={styles.button} 
                        label={intl('continue')} 
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
    },
    imageContainer: {
        width: '100%',
        height: verticalScale(200),
        alignItems: 'center',
        justifyContent: 'center',
    },
    blobImage: {
        width: '80%',
        height: '100%',
        resizeMode: 'contain',
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        gap: 24,
    },
    textContainer: {
        alignItems: 'center',
        gap: 8,
    },
    welcomeTitle: {
        ...textStyles.title,
        fontSize: moderateScale(28),
        textAlign: 'center',
    },
    subtitle: {
        ...textStyles.para,
        textAlign: 'center',
        opacity: 0.7,
    },
    formContainer: {
        paddingHorizontal: 24,
        paddingVertical: 24,
        borderRadius: 16,
        borderCurve: 'continuous',
        gap: 16,
        ...viewStyles.shadow,
    },
    formTitle: {
        marginBottom: 4,
        ...textStyles.headline,
        textAlign: 'center',
    },
    button: {
        marginTop: 16,
    },
});
