import { Image, StyleSheet, Platform, ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeScreenHeader from '@/components/headers/HomeScreenHeader';
import useAppStore from '@/store/appStore';
import HomeScreenCard from '@/components/cards/HomeScreenCard';
import { useEffect, useState } from 'react';
import DatePicker from '@/components/DateFilter';
import useCurrentDate from '@/hooks/useCurrentDate';
import JournalCard from '@/components/cards/JournalCard';
import LoadingCard from '@/components/cards/LoadingCard';
import useLanguageStore from '@/store/languageStore';
import textStyles from '@/styles/text';
import { moderateScale } from 'react-native-size-matters';
import { fetchJournalsWithEntriesOnDate, fetchJournalsWithEntriesOrEmptyForDate } from '@/services/sqlite/journals';
import { useSQLiteContext } from 'expo-sqlite';
import { HomeScreenData } from '@/types/crud-types';
import { isDateCurrentDate, isValidDateBetweenCreatedJournalAndCurrent } from '@/services/dates';

export default function HomeScreen() {
    const [date, setDate] = useState(new Date());
    const [data, setData] = useState<null | HomeScreenData[]>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const {currentDate, date : currentNumericDate, month : currentMonth, year : currentYear} = useCurrentDate();
    const {colors} = useAppStore();
    const {intl} = useLanguageStore();
    const db = useSQLiteContext();
    

    useEffect(() => {
        if (isLoading) return;
        const runFetch = async () => {
            const formattedDate = date.toISOString().slice(0, 10);
            const currenFormattedtDate = new Date().toISOString().slice(0, 10);

            try {
                const result = await fetchJournalsWithEntriesOnDate(db, formattedDate);
                const refinedResult = result.filter((journal) => {
                    const journalCreatedAt = new Date(journal.CreatedAt);
                    journalCreatedAt.setHours(0, 0, 0, 0);
                    const givenDate = date;
                    givenDate.setHours(0, 0, 0, 0);
                    return givenDate >= journalCreatedAt;
                })

                setData(refinedResult);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        }
        
        setIsLoading(true);
        runFetch();
    }, [date, currentNumericDate, currentDate]);

    async function requestDateChange(selectedDate: Date) {
        setDate(selectedDate);
    }

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <HomeScreenHeader style={{marginBottom: 16}} />
            <ScrollView contentContainerStyle={styles.contentContainer}>
                <HomeScreenCard date={currentNumericDate} year={currentYear} month={currentMonth}/>
                <DatePicker onDateChange={requestDateChange}  value={date} setValue={setDate}/>
                {isLoading ? (
                    <LoadingCard color={colors.background} />
                ) : (
                    
                    data && data?.length > 0 ? (
                        data.map((journal, index) => {
                            const cardColor = colors.cardColors[index % data.length];
                            return (
                                <JournalCard
                                    title={journal.Title}
                                    description={journal.Entry?.Title}
                                    name={journal.Tags.join(' ')}
                                    date={date}
                                    id={journal.JournalID}
                                    key={journal.JournalID}
                                    color={cardColor}
                                />
                            )
                        })
                    ) : (
                        <Text style={{textAlign: 'center', color: colors.text, marginVertical: moderateScale(25), ...textStyles.headline}}>No Journal Found...</Text>
                    )

                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    contentContainer: {
        width: '90%',
        marginHorizontal: 'auto',
        gap: 24,
        paddingBottom: 60 + 25 + 16,
    }
});
