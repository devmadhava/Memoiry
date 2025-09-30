import { AntDesign } from "@expo/vector-icons";
import { ThemedView } from "../ThemedView";
import { ThemedText } from "../ThemedText";
import { PlatformPressable } from "@react-navigation/elements";
import { StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";

type OptionsProps = {
    style?: object;
};

type OptionProps = {
    icon: "user" | "deleteuser" | "minus" | "export" | "logout";
    name: "Profile" | "Sync Data" | "Reset Data" | "Logout" | "Delete Account";
    style?: object;
    onPress?: () => void;
};

export default function UserOptions({ style }: OptionsProps) {
    const {colors} = useAppStore();

    function handleProfile() {
        router.push("/(tabs)/user/edit");
        // console.log("Clicked");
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
                style={styles.optionBorder}
                name="Sync Data"
                icon="export"
            />
            <Option
                style={styles.optionBorder}
                name="Reset Data"
                icon="minus"
            />
            <Option
                style={styles.optionBorder}
                name="Logout"
                icon="logout"
            />
            <Option name="Delete Account" icon="deleteuser" />
        </View>
    );
}

function Option({ icon, name, style, onPress }: OptionProps) {
    return (
        <PlatformPressable onPress={onPress} style={[styles.option, style]}>
            <AntDesign size={moderateScale(22)} color={"#222"} name={icon} />
            <Text style={[{...textStyles.option}]}>{name}</Text>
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
