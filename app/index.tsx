import { StyleSheet, View, Text, Image, ActivityIndicator } from 'react-native';
import useAppStore from '@/store/appStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLanguageStore from '@/store/languageStore';
import useUserStore from '@/store/userStore';
import { Redirect, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { hasUserProfile, getCurrentUserProfile } from '@/services/sqlite/users';
import { useSQLiteContext } from 'expo-sqlite';
import { moderateScale } from 'react-native-size-matters';

export default function LoadingScreen() {
    const {intl} = useLanguageStore();
    const {colors} = useAppStore();
    const {hasOnboarded, setAll, sethasOnboarded} = useUserStore();
    const [isLoading, setIsLoading] = useState(true);
    const db = useSQLiteContext();

    useEffect(() => {
        const checkUserProfile = async () => {
            try {
                // Check if user profile exists in SQLite
                const profileExists = await hasUserProfile(db);
                
                if (profileExists) {
                    // Load user profile from SQLite
                    const userProfile = await getCurrentUserProfile(db);
                    if (userProfile) {
                        setAll({
                            name: userProfile.Username,
                            username: userProfile.Username.toLowerCase().replace(/\s+/g, '_'),
                            email: userProfile.Email || '',
                            userId: userProfile.UserID.toString(),
                            hasOnboarded: true,
                            isLoggedIn: true,
                        });
                    }
                }
            } catch (error) {
                console.error('Error checking user profile:', error);
            } finally {
                setIsLoading(false);
            }
        };

        checkUserProfile();
    }, []);

    if (isLoading) {
        return (
            <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
                <View style={styles.loadingContainer}>
                    <Image 
                        style={styles.blobImage} 
                        source={require('@/assets/images/blob.png')} 
                    />
                    <ActivityIndicator 
                        size={moderateScale(45)} 
                        color={colors.accent} 
                        style={styles.loader}
                    />
                </View>
            </SafeAreaView>
        );
    }

    if (hasOnboarded) {
        return <Redirect href={'/(tabs)'} />
    }

    if (!hasOnboarded) {
        return <Redirect href={'/profile-setup'} />
    }

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <View style={styles.imageContainer}>
                <Image style={styles.blobImage} source={require('@/assets/images/blob.png')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
    },
    imageContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    blobImage: {
        width: '80%',
        height: '60%',
        resizeMode: 'contain',
    },
    loader: {
        marginTop: 20,
    },
});