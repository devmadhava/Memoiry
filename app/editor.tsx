import React, { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { actions, RichEditor, RichToolbar } from "react-native-pell-rich-editor";
import * as ImagePicker from 'expo-image-picker';
// import * as RNImgToBase64 from 'react-native-image-base64';
import * as FileSystem from 'expo-file-system';
import { router, useLocalSearchParams } from "expo-router";
import * as SQLite from 'expo-sqlite';
import { SafeAreaView } from "react-native-safe-area-context";
import useAppStore from "@/store/appStore";
import useLanguageStore from "@/store/languageStore";
import useUserStore from "@/store/userStore";
import { moderateScale } from "react-native-size-matters";
import { EntryData } from "@/types/crud-types";
import { fetchEntryByJournalIdAndEntryDate, saveEntryByJournalIdAndDate } from "@/services/sqlite/entries";
import { fetchJournalById } from "@/services/sqlite/journals";
import { formatDate } from "@/services/dates";
import textStyles from "@/styles/text";
import DatePicker from "@/components/DateFilter";
import { WebViewErrorEvent, WebViewNavigationEvent } from "react-native-webview/lib/WebViewTypes";
import { StylinFontFamily } from "@/constants/HTML";
import viewStyles from "@/styles/views";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import BaseDatePicker from "@/components/BaseDatePicker";
import Toggle from "@/components/Toggle";
import { useIsFocused } from "@react-navigation/native";
import useCurrentDate from "@/hooks/useCurrentDate";

const boldIcon = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="bold" />
const italicIcon = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="italic" />
const keyboardIcon = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="keyboard-o" />
const underlineIcon = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="underline" />
const orderedList = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="list-ol" />
const unorderedList = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="list-ul" />
const paperclipIcon = ({tintColor} : {tintColor: string}) => <FontAwesome size={18} color={tintColor} name="paperclip" />

export default function EditorScreen() {
    const {journalId, date: entryDate} : {journalId: string, date: string} = useLocalSearchParams();
    const {currentDate, formattedCurrentDate} = useCurrentDate();

    const editorRef = useRef<RichEditor>(null);
    const {colors} = useAppStore();
    const {intl} = useLanguageStore();
    const tagline = intl("startYourJournalEntry");
    const {} = useUserStore();

    const isFocused = useIsFocused();

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [data, setData] = useState<null | EntryData>(null);
    const [date, setDate] = useState(new Date(entryDate));

    const db = SQLite.useSQLiteContext();
    const [entryTitle, setEntryTitle] = useState<string>(intl("pleaseEnterATitleForToday"));
    const [editorContent, setEditorContent] = useState<any>(`<div>${tagline}<div>`);

    const {width: screenWidth} = useWindowDimensions();
    const marginRequired = (screenWidth * 0.1) / 2;

    const [inEditMode, setInEditMode] = useState<boolean>(false);
    
    useEffect(() => {
        if (!journalId || !entryDate) return;
        const formattedSelectedDate = formatDate(date);

        // Always allow edit mode - no date restrictions
        setInEditMode(true);
        
        const fetchEntry = async () => {
            try {
                const result = await fetchEntryByJournalIdAndEntryDate(db, Number(journalId), formattedSelectedDate);
                if (!result) {
                    console.log("No such Entry and Journal Exists");
                    // Fetch the journal data to get the creation date
                    const journalData = await fetchJournalById(db, Number(journalId));
                    if (!journalData) {
                        console.error("Journal not found");
                        return;
                    }

                    // Allow entry creation if the selected date is on or after the journal creation date
                    const selectedDateObj = new Date(formattedSelectedDate);
                    const journalDateObj = new Date(journalData.CreatedAt.slice(0, 10));
                    
                    // if (selectedDateObj < journalDateObj) {
                    //     console.error("You can not create the entry for this journal - entry date is before journal creation");
                    //     return;
                    // }

                    // Set up data for new entry
                    setData({
                        JournalID: journalData.JournalID,
                        JournalTitle: journalData.Title,
                        CreatedAt: journalData.CreatedAt,
                        EntryID: null,
                        Date: null,
                        Title: null,
                        Content: null,
                    });
                    setEntryTitle(intl("pleaseEnterATitleForToday"));
                    setEditorContent(`<div>${tagline}<div>`);
                    editorRef.current?.setContentHTML(`<div>${tagline}<div>`);
                    return;
                }

                // No date restrictions - allow editing any entry

                setData(result);
                if (result?.Title) {
                    setEntryTitle(result.Title)
                } else {
                    setEntryTitle(intl("pleaseEnterATitleForToday"))
                }

                if (result?.Content && result?.Content.trim() !== '') {
                    setEditorContent(result.Content);
                    editorRef.current?.setContentHTML(result.Content);
                } else {
                    setEditorContent(`<div>${tagline}<div>`);
                    editorRef.current?.setContentHTML(`<div>${tagline}<div>`);

                }

            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false);
            }
        }

        setIsLoading(true);
        fetchEntry();
    }, [date]);

    async function onEditorLoaded(value: WebViewNavigationEvent | WebViewErrorEvent) {
        if (editorRef?.current) {
            editorRef.current.setContentHTML(editorContent);
            editorRef.current.injectJavascript(StylinFontFamily);
        }
    }

    async function onPressAddImage() {
        try {

            editorRef.current?.insertImage('../assets/images/react-logo.png')
            editorRef.current?.insertImage('@/assets/images/react-logo.png')

            let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images', 'videos'],
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            });

            if (result.assets && result.assets.length > 0 ) {
                const mimeType = result.assets[0].mimeType;
                const uri = result.assets[0].uri;
                // const base64 = await FileSystem.readAsStringAsync(uri, {
                //     encoding: FileSystem.EncodingType.Base64,
                // });
                // const str = `data:${mimeType};base64,${base64}`
                // editorRef.current?.insertImage(str);
                editorRef.current?.insertImage(uri)
            }

            
        } catch (error) {
            console.log(error);
        }


        return;
    }

    async function onSave() {
        if (!data || !entryTitle.trim() || entryTitle === intl("pleaseEnterATitleForToday")) {
            alert("Please enter a title for your entry");
            return;
        }

        try {
            const formattedDate = formatDate(date);
            const entryId = await saveEntryByJournalIdAndDate(
                db, 
                data.JournalID, 
                formattedDate, 
                entryTitle.trim(), 
                editorContent
            );
            
            if (entryId) {
                alert("Entry saved successfully!");
                // Update the data to reflect the saved entry
                setData({
                    ...data,
                    EntryID: entryId,
                    Date: formattedDate,
                    Title: entryTitle.trim(),
                    Content: editorContent,
                });
            } else {
                alert("Failed to save entry");
            }
        } catch (error) {
            console.error("Error saving entry:", error);
            alert("Failed to save entry. Please try again.");
        }
    }

    async function requestDateChange(selectedDate: Date) {
        // No date restrictions - allow changing to any date
        
        if (
            (data?.Title !== entryTitle && entryTitle !== intl("pleaseEnterATitleForToday")) 
            || (data?.Content !== editorContent && editorContent !== `<div>${tagline}<div>`)
        ) {
            Alert.alert('Alert Title', intl("saveChangesAlert"), [
                {
                  text: 'yes',
                  onPress: () => console.log('Saved'),
                  style: 'cancel',
                },
                {text: intl("no"), onPress: () => setDate(selectedDate), style: 'cancel'},
            ]);
            return;
        }

        setDate(selectedDate);
    }

    function handleEditorChange(content: any) {
        setEditorContent(content);
    }

    const saveIcon = () => <MaterialIcons size={18} color={colors.tabIconSelected} name="save" />

    return (
        <SafeAreaView style={[styles.wrapper, {backgroundColor: colors.background}]}>
            <View style={{flex: 1, display: isLoading ? 'flex' : 'none', alignItems:'center', justifyContent: 'center'}}>
                <ActivityIndicator size={moderateScale(45)} color={colors.accent} />
            </View>

            {data ? (
                <View style={{display: isLoading ? 'none' : 'flex', flex: 1}}>
                    <View style={styles.dateToggleContainer}>
                        <BaseDatePicker onDateChange={requestDateChange} value={date} setValue={setDate} backgroundColor={colors.background} />
                        <Toggle
                            text1={intl("read")} 
                            text2={intl("edit")} 
                            isFocused={isFocused} 
                            color1={colors.text}
                            color2={colors.white}
                            toggleState={inEditMode}
                            onToggleChange={(state) => setInEditMode(state)} // Handle toggle change
                        />
                    </View>
                    
                    <View style={[styles.titleContainer, {marginHorizontal: marginRequired, padding: 0}]}>
                        <TextInput 
                            value={entryTitle}
                            numberOfLines={1}
                            placeholder={intl("pleaseEnterATitleForToday")}
                            onChangeText={(value) => setEntryTitle(value)}
                            style={[styles.title, {color: colors.text, borderBottomColor: colors.text,  paddingLeft: 0}]}
                        />
                    </View>

                    <RichEditor
                        ref={editorRef}
                        style={{flex: 1, backgroundColor: colors.background, paddingHorizontal: 0,}}
                        containerStyle={{paddingHorizontal: marginRequired}}
                        editorStyle={{
                            backgroundColor: colors.background, color: colors.text, ...textStyles.para,
                            contentCSSText: `font-size: ${moderateScale(20)}px; line-height: ${moderateScale(24)}px; padding: 0; font-family: "Montserrat", serif;`,
                        }}
                        allowFileAccess={true}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        originWhitelist={['*']}
                        onChange={handleEditorChange}
                        onLoadEnd={onEditorLoaded}
                        disabled={inEditMode ? false : true}
                        
                    />
                    <RichToolbar
                        editor={editorRef}
                        selectedIconTint={colors.text}
                        actions={[
                            // actions.keyboard,
                            actions.setBold,
                            actions.setItalic,
                            actions.insertBulletsList,
                            actions.insertOrderedList,
                            actions.setUnderline,
                            actions.insertImage,
                            'save'
                        ]}
                        style={styles.toolbar}
                        flatContainerStyle={styles.flatToolBar}
                        iconMap={{
                            // [actions.keyboard]: keyboardIcon,
                            [actions.setBold]: boldIcon,
                            [actions.setItalic]: italicIcon,
                            [actions.insertBulletsList]: unorderedList,
                            [actions.insertOrderedList]: orderedList,
                            [actions.setUnderline]: underlineIcon,
                            [actions.insertImage]: paperclipIcon,
                            save: saveIcon,
                        }}
                        onPressAddImage={onPressAddImage}
                        save={onSave}
                    />
                </View>
            ) : (
                <View style={[styles.messageContainer, {backgroundColor: 'rgba(0, 0, 0, 0.1)', display: isLoading ? 'none' : 'flex'}]}>
                    <Text style={{textAlign: 'center', color: colors.text, ...textStyles.headline}}>{intl("noEntryFound")}</Text>
                    <DatePicker style={{marginTop: 8}} backgroundColor="transparent" value={date} setValue={setDate} />
                </View>
            )}

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    messageContainer: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 60 + 25 + 16,
        paddingHorizontal: 16,
        borderRadius: 16,
    },
    titleContainer: {
    },
    title: {
        ...textStyles.journalHeadline,
    },
    toolbar: {
        position: 'absolute',
        bottom: 25,
        left: '50%',
        transform: [{translateX : moderateScale(-150)}],
        flexDirection: 'row',
        overflow: 'hidden',
        width: moderateScale(300),
        height: 60,

        marginHorizontal: 'auto',
        borderRadius: 50,
        borderCurve: 'continuous',
        ...viewStyles.shadow,
        paddingHorizontal: 8,
    },
    flatToolBar: {
        margin: 'auto',
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    tabBarItem: {
        flex: 1,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center'
    },
    dateToggleContainer: {
        flexDirection: 'row', 
        width: '90%', 
        marginHorizontal: 'auto', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 16,
    }
});