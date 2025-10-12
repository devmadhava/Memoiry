import { StyleSheet, ScrollView,  View, Text } from 'react-native';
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
import { router } from 'expo-router';
import useCurrentDate from '@/hooks/useCurrentDate';

export default function TabTwoScreen() {
  const db = SQLite.useSQLiteContext();
  const [postTitle, setPostTitle] = useState<string>('');
  const [postTag, setPostTag] = useState<string>('');
  const {colors} = useAppStore();
  const {intl} = useLanguageStore();
  const {currentDate} = useCurrentDate();

  async function handlePress() {
        if (!postTitle.trim()) {
            alert('Please enter a journal title');
            return;
        }

        try {
            const journalId = await createJournalEntry(db, postTitle.trim(), postTag.trim() || 'General');
            
            // Clear the form
            setPostTitle('');
            setPostTag('');
            
            console.log("Journal saved with ID: " + journalId);
            
            // Navigate to editor with the new journal
            const formattedDate = currentDate.toISOString().slice(0, 10);
            router.push({
                pathname: '/editor',
                params: {
                    journalId: journalId.toString(),
                    date: formattedDate
                }
            });
        } catch (error) {
            console.log(error);
            alert('Failed to create journal. Please try again.');
        }
    }

  return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <HomeScreenHeader style={{marginBottom: 16}}/>
            <ScrollView contentContainerStyle={{...viewStyles.contentContainer}}>
                <View style={styles.scrollContainer}>
                    <View style={[styles.formContainer, {backgroundColor: colors.white}]}>
                        <Text style={styles.formTitle}>{intl("enterTheDetails")}</Text>
                        <CustomInput value={postTitle} setValue={setPostTitle} label='Title' />
                        <CustomInput value={postTag} setValue={setPostTag} label='Tag' />
                    </View>
                    <PrimaryButton onPress={handlePress} style={styles.button} label='Create' />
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

    scrollContainer: {
        paddingTop: 15,
        paddingBottom: 85,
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
        ...textStyles.title,
    },
    button: {
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        alignSelf: 'flex-end',
        marginTop: 24,
    }
});