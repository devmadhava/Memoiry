import { StyleSheet, ScrollView,  View, Text, Image } from 'react-native';
import useAppStore from '@/store/appStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLanguageStore from '@/store/languageStore';
import useUserStore from '@/store/userStore';
import { Redirect, router } from 'expo-router';
import { useEffect } from 'react';


export default function LoadingScreen() {
    const {intl} = useLanguageStore();
    const {colors} = useAppStore();
    const {hasOnboarded} = useUserStore();

    if (hasOnboarded) {
        return <Redirect href={'/(tabs)'} />
    }

    if (!hasOnboarded) {
        return <Redirect href={'/login'} />
    }

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <View style={styles.imageContainer}>
                <Image style={{width: 'auto', height: '100%', aspectRatio: 0.89}} source={require('@/assets/images/blob.png')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    imageContainer: {
        width:'auto',
        backgroundColor: 'red',
        aspectRatio: 0.89
    }
});