import { StyleSheet, Text, View, ViewStyle } from "react-native";
import { PlatformPressable } from "@react-navigation/elements";
import { moderateScale, moderateVerticalScale, verticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";
import HomeScreenCard from "./HomeScreenCard";
import { formatDate, isDateCurrentDate } from "@/services/dates";
import React from "react";
import useLanguageStore from "@/store/languageStore";
import viewStyles from "@/styles/views";
import useCurrentDate from "@/hooks/useCurrentDate";

type CardProps = {
    title: string;
    description: string | undefined | null;
    name: string;
    color?: string;
    style?: ViewStyle;
    contentContainerStyle?: ViewStyle;
    id: number;
    date: Date;
    hasEntry?: boolean;
}

export default function JournalCard({
    title, 
    description, 
    name, 
    color = "#e4fff6", 
    style, 
    id, 
    date,
    hasEntry,
    contentContainerStyle 
}: CardProps) {
    const {colors} = useAppStore();
    const {intl} = useLanguageStore();
    const {currentDate} = useCurrentDate();

    const isDateCurrent = isDateCurrentDate({selected: date, current: currentDate});

    function handlePress() {
        const formattedDate : string = date.toISOString().slice(0, 10);
        const currentDate : Date = new Date();
        const formattedCurrentDate = formatDate(currentDate);

        router.push({pathname: '/editor', params: {
            journalId: id,
            date: formattedDate
        }})
    }

    return (
        <View style={[styles.wrapper, {backgroundColor: color} , style]}>
            <PlatformPressable onPress={handlePress} style={styles.container}>
                {description ? (
                    <>
                        <View style={styles.content}>
                            <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
                            <Text style={[styles.description, {color: colors.text}]} numberOfLines={3}>
                                {description}
                            </Text>
                        </View>
                        <View style={[styles.name, {backgroundColor: colors.white}]}>
                            <Text style={[styles.journalName, {color: colors.text}]}>{name}</Text>
                        </View>
                    </>
                ) : (
                    isDateCurrent ? (
                        <>
                            <View style={styles.content}>
                                <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
                                <Text style={[styles.description, {color: colors.text}]} numberOfLines={3}>
                                    {intl("startYourJournalEntry")}
                                </Text>
                            </View>
                            <View style={[styles.name, {backgroundColor: colors.white}]}>
                                <Text style={[styles.journalName, {color: colors.text}]}>{name}</Text>
                            </View>
                        </>
                    ) : (
                        <>
                            <Text style={{color: colors.text, padding: 16, ...textStyles.headline}}>{intl("noEntryForThisDate")}...</Text>
                            <View style={[styles.name, {backgroundColor: colors.white}]}>
                                <Text style={[styles.journalName, {color: colors.text}]}>{title}</Text>
                            </View>
                        </>
                    )
                )}
            </PlatformPressable>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        overflow: 'hidden',
        borderRadius: 16,
    },

    container: {
        minHeight: verticalScale(125),
        position: 'relative',
        borderRadius: 16,
    },

    content: {
        padding: 16,
        paddingBottom: 16 + moderateScale(20),
    },

    title: {
        marginBottom: 4,
        ...textStyles.headline,
    },
    description: {
        marginBottom: 4,
        ...textStyles.small,
    },
    journalName: {
        ...textStyles.journalName,
    },
    name: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        paddingHorizontal: moderateScale(25),
        paddingVertical: moderateVerticalScale(5),
        borderBottomRightRadius: 16,
        borderTopLeftRadius: 25,
    }
})