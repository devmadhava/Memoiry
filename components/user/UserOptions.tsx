import { AntDesign } from "@expo/vector-icons";
import { ThemedView } from "../ThemedView";
import { ThemedText } from "../ThemedText";
import { PlatformPressable } from "@react-navigation/elements";
import { Alert, StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";
import * as FileSystem from "expo-file-system";
import * as SQLite from "expo-sqlite";
import { resetDatabase } from "@/services/sqlite/search";
import useUserStore from "@/store/userStore";

type OptionsProps = {
    style?: object;
};

type OptionProps = {
    icon: "user" | "deleteuser" | "minus" | "export" | "logout" | "clockcircle";
    name:
        | "Profile"
        | "Export Data"
        | "Reminder"
        | "Reset Data"
        | "Delete Account";
    style?: object;
    onPress?: () => void;
};

export default function UserOptions({ style }: OptionsProps) {
    const { colors } = useAppStore();
    const db = SQLite.useSQLiteContext();
    const { setName, setUsername, setUserId, sethasOnboarded } = useUserStore();

    function handleProfile() {
        router.push("/(tabs)/user/edit");
        // console.log("Clicked");
    }

    async function handleExportData() {
        try {
            const dbName = "journals.db"; // your DB name
            const dbPath = FileSystem.documentDirectory + "SQLite/" + dbName;
            const exportedPath =
                FileSystem.documentDirectory + `exported_${dbName}`;

            // Check if DB file exists
            const fileInfo = await FileSystem.getInfoAsync(dbPath);
            if (!fileInfo.exists) {
                console.error("Database file not found at", dbPath);
                Alert.alert("Export Failed", "Database file not found.");
                return;
            }

            await FileSystem.copyAsync({ from: dbPath, to: exportedPath });

            console.log("Database exported successfully to", exportedPath);
            Alert.alert(
                "Export Successful",
                `Database saved to:\n${exportedPath}`
            );
        } catch (error) {
            console.error("Failed to export database:", error);
            Alert.alert("Export Failed", "Unable to export the database.");
        }
    }

    async function handleResetData() {
        try {
            await resetDatabase(db);
            console.log("All journal data cleared successfully");
            // Reset Zustand user store
            setName("");
            setUsername("");
            setUserId("");
            sethasOnboarded(false);

            // Navigate to onboarding
            router.replace("/profile-setup");
        } catch (err) {
            console.error(err);
        }
    }

    function handleReminder() {
        router.push("/(tabs)/user/reminder");
    }

    return (
        <View style={[styles.container, style]}>
            <Option
                onPress={handleProfile}
                style={styles.optionBorder}
                name="Profile"
                icon="user"
            />
            <Option
                onPress={handleExportData}
                style={styles.optionBorder}
                name="Export Data"
                icon="export"
            />
            <Option
                onPress={handleReminder}
                style={styles.optionBorder}
                name="Reminder"
                icon="clockcircle"
            />
            <Option
                onPress={handleResetData}
                style={styles.optionBorder}
                name="Reset Data"
                icon="minus"
            />
            {/* <Option
                style={styles.optionBorder}
                name="Logout"
                icon="logout"
            /> */}
            {/* <Option name="Delete Account" icon="deleteuser" /> */}
        </View>
    );
}

function Option({ icon, name, style, onPress }: OptionProps) {
    return (
        <PlatformPressable onPress={onPress} style={[styles.option, style]}>
            <AntDesign size={moderateScale(22)} color={"#222"} name={icon} />
            <Text style={[{ ...textStyles.option }]}>{name}</Text>
        </PlatformPressable>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        overflow: "hidden",
    },
    option: {
        flexDirection: "row",
        backgroundColor: "#FFF",
        width: "100%",
        aspectRatio: 6.1,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingHorizontal: 16,
        gap: 16,
    },
    optionBorder: {
        borderBottomWidth: 1,
        borderColor: "#E1E1E1",
    },
});
