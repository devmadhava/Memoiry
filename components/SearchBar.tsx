import { StyleSheet, TextInput, View, ViewStyle } from "react-native";
import { ThemedView } from "./ThemedView";
import { AntDesign, Feather } from "@expo/vector-icons";
import {
    moderateScale,
    moderateVerticalScale,
    verticalScale,
} from "react-native-size-matters";
import { PlatformPressable } from "@react-navigation/elements";
import useAppStore from "@/store/appStore";
import { fetchJournalsWithEntriesOnDate } from "@/services/sqlite/journals";
import { useSQLiteContext } from "expo-sqlite";
import { searchEntriesByTermAndDate } from "@/services/sqlite/search";
import { useState } from "react";
import useLanguageStore from "@/store/languageStore";

type SearchBarProps = {
    style?: ViewStyle;
    onPress?: (searchTerm: string) => Promise<void>;
};
export default function SearchBar({
    style,
    onPress,
}: SearchBarProps) {
    const { colors } = useAppStore();
    const {intl} = useLanguageStore();
    const db = useSQLiteContext();
    const [searchTerm, setSearchTerm] = useState<string>("");

    const handleSearch = async () => {
        if (onPress) {
            await onPress(searchTerm); // Trigger the parent's onSearch logic
        }
    };

    return (
        <View style={[styles.wrapper]}>
            <View style={[styles.container, { backgroundColor: colors.white }]}>
                <TextInput
                    value={searchTerm}
                    onChangeText={(value: string) => setSearchTerm(value)}
                    numberOfLines={1}
                    placeholder={intl("search")}
                    onSubmitEditing={handleSearch}
                    style={[
                        styles.textInput,
                        { color: colors.text, borderBottomColor: colors.text },
                    ]}
                />
                <View
                    style={[
                        styles.searchButtonContainer,
                        { backgroundColor: colors.text },
                    ]}
                >
                    <PlatformPressable
                        onPress={handleSearch}
                        style={styles.searchButton}
                    >
                        <AntDesign
                            size={moderateScale(28)}
                            color={colors.white}
                            name={"search1"}
                        />
                    </PlatformPressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        paddingVertical: 16,
        width: "90%",
        marginHorizontal: "auto",
    },
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        borderRadius: 24,
        paddingRight: 4,
        paddingLeft: 16,
        paddingVertical: 4,
    },
    textInput: {
        flex: 1,
        fontSize: moderateScale(16),
        lineHeight: moderateScale(20),
        fontFamily: "Montserrat_400Regular",
        // borderBottomWidth: 1,
        padding: 0,
    },
    searchButtonContainer: {
        height: verticalScale(40),
        width: verticalScale(40),
        borderRadius: verticalScale(20),
        overflow: "hidden",
    },
    searchButton: {
        alignItems: "center",
        justifyContent: "center",
        height: verticalScale(40),
        width: verticalScale(40),
        borderRadius: verticalScale(20),
    },
});
