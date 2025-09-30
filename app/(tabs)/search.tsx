// import SearchBar from "@/components/SearchBar";
import JournalCard from "@/components/cards/JournalCard";
import LoadingCard from "@/components/cards/LoadingCard";
import DatePicker from "@/components/DateFilter";
import HomeScreenHeader from "@/components/headers/HomeScreenHeader";
import SearchBar from "@/components/SearchBar";
import useCurrentDate from "@/hooks/useCurrentDate";
import { searchEntriesByTermAndDate } from "@/services/sqlite/search";
import useAppStore from "@/store/appStore";
import useLanguageStore from "@/store/languageStore";
import textStyles from "@/styles/text";
import viewStyles from "@/styles/views";
import { HomeScreenData } from "@/types/crud-types";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale } from "react-native-size-matters";

export default function SearchScreen() {
    const [date, setDate] = useState(new Date());
    const [results, setResults] = useState<null | HomeScreenData[]>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const {date : currentDate, month : currentMonth, year : currentYear} = useCurrentDate();
    const {colors} = useAppStore();
    const {intl} = useLanguageStore();
    const db = useSQLiteContext();  

    const onSearch = async (searchTerm: string) => {
        const formattedDate = date.toISOString().slice(0, 10);
        setIsLoading(true); // Start loading
        try {
            const result = await searchEntriesByTermAndDate(db, searchTerm, formattedDate);
            console.log(result)
            setResults(result);
        } catch (error) {
            console.error(error);
            setResults(null);
        } finally {
            setIsLoading(false); // Stop loading
        }
    };

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <SearchBar onPress={onSearch} style={{width: '90%', marginHorizontal: 'auto'}} />
            <ScrollView contentContainerStyle={viewStyles.contentContainer}>
                    <DatePicker
                        style={styles.dateFilter}
                        value={date}
                        setValue={setDate}
                    />

                    {isLoading ? (
                        <LoadingCard color={colors.background} />
                    ) : (

                        results && results?.length > 0 ? (
                            results.map((journal) => {
                                return (
                                    <JournalCard
                                        title={journal.Title || intl("Please enter a title...")}
                                        description={journal.Entry?.Title || intl("diaryEntryIsEmptyForTheDay")}
                                        name={journal.Tags.join(' ')}
                                        date={date}
                                        id={journal.JournalID}
                                        key={journal.JournalID}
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
    container: {
        flex: 1,
        backgroundColor: "#C1D9D7",
        paddingTop: moderateScale(45),
    },

    scrollContainer: {
        paddingTop: 15,
        paddingBottom: 85,
    },

    highlightCard: {
        // marginBottom: scale(25)
    },

    dateFilter: {
        // marginVertical: moderateScale(25),
    },

    card: {
        // marginBottom: moderateScale(20),
    },

    titleContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    stepContainer: {
        gap: 8,
        marginBottom: 8,
    },
    reactLogo: {
        height: 178,
        width: 290,
        bottom: 0,
        left: 0,
        position: "absolute",
    },
});
