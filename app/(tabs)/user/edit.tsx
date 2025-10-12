// import { ScrollView, StyleSheet, Text, View } from "react-native";
// import HomeScreenHeader from "@/components/headers/HomeScreenHeader";
// import { SafeAreaView } from "react-native-safe-area-context";
// import Banner from "@/components/user/Banner";
// import CustomInput from "@/components/form/CustomInput";
// import PrimaryButton from "@/components/buttons/PrimaryButton";
// import { useState } from "react";
// import viewStyles from "@/styles/views";
// import textStyles from "@/styles/text";
// import useAppStore from "@/store/appStore";
// import useLanguageStore from "@/store/languageStore";
// import useUserStore from "@/store/userStore";
// import BackScreenHeader from "@/components/headers/BackScreenHeader";

// export default function UserScreen() {
//     const { username: savedUsername, age : savedAge, email: savedEmail } = useUserStore();
//     const {colors} = useAppStore();
//     const {intl} = useLanguageStore();

//     const [username, setUserame] = useState<string>(savedUsername);
//     const [age, setAge] = useState<string>(savedAge);
//     const [email, setEmail] = useState<string>(savedEmail);
//     const [alert, setAlert] = useState<null | string>(null);
//     const [isLoading, setIsLoading] = useState<boolean>(false);

//     async function onSave() {
//         console.log("DATA")
//         setAlert(null);

//         if (age.trim() === '') {
//             setAlert('Please fill all the fields')
//         }
//     }

//     return (
//         <SafeAreaView style={[styles.container, {backgroundColor: colors.background}]}>
//             <BackScreenHeader style={{marginBottom: 16}}/>
//             <ScrollView contentContainerStyle={{...viewStyles.contentContainer}}>
//                 <Banner edit={true} />
//                 <View style={[styles.formContainer, {backgroundColor: colors.white}]}>
//                     {alert && (
//                         <Text style={{marginBottom: 16, color: colors.tint, ...textStyles.label}}>{alert}</Text>
//                     )}
//                     <CustomInput setValue={setUserame} value={username} label={intl("username")} />
//                     <CustomInput setValue={setAge} value={age} label={intl("age")} />
//                     <CustomInput readonly setValue={setEmail} value={email} label={intl("email")} />
//                 </View>
//                 <PrimaryButton onPress={onSave} style={styles.button} label="Save" />
                
//             </ScrollView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         // backgroundColor: "#C1D9D7",
//         // paddingTop: moderateScale(45),
//     },
//     scrollContainer: {
//         paddingTop: 15,
//         paddingBottom: 85,
//     },
//     options: {
//         // marginTop: moderateScale(25),
//     },
//     formContainer: {
//         // marginHorizontal: moderateScale(25),
//         // backgroundColor: "#FFF",
//         // paddingHorizontal: moderateScale,
//         // paddingVertical: moderateScale(25),
//         // borderRadius: moderateScale(25),
//         // borderCurve: "continuous",
//         // shadowColor: "#000",
//         // shadowOffset: {
//         //     width: 0,
//         //     height: 3,
//         // },
//         // shadowOpacity: 0.27,
//         // shadowRadius: 4.65,
//         // elevation: 6,
//         // gap: moderateScale(10),
//         // marginTop: moderateScale(25),

//         paddingHorizontal: 24,
//         paddingVertical: 24,
//         borderRadius: 16,
//         borderCurve: 'continuous',
//         gap: 16,
//         ...viewStyles.shadow,
//     },

//     // button: {
//     //     marginTop: moderateScale(25),
//     //     alignItems: "flex-end",
//     //     justifyContent: "flex-end",
//     // },
//     button: {
//         alignItems: 'flex-end',
//         justifyContent: 'flex-end',
//         alignSelf: 'flex-end',
//         // marginTop: 24,
//     }
// });


import { ScrollView, StyleSheet, Text, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomInput from "@/components/form/CustomInput";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import { useState } from "react";
import viewStyles from "@/styles/views";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";
import useLanguageStore from "@/store/languageStore";
import useUserStore from "@/store/userStore";
import { updateUserProfile, getCurrentUserProfile } from "@/services/sqlite/users";
import { useSQLiteContext } from "expo-sqlite";
import BackScreenHeader from "@/components/headers/BackScreenHeader";
import Banner from "@/components/user/Banner";

export default function EditUserScreen() {
    const { colors } = useAppStore();
    const { intl } = useLanguageStore();
    const { username: savedUsername, setName, setUsername } = useUserStore();
    const db = useSQLiteContext();

    const [name, setNameLocal] = useState<string>(savedUsername || "");
    const [isSaving, setIsSaving] = useState(false);

    async function handleSave() {
        if (!name.trim()) {
            Alert.alert(intl("profileSetup"), intl("nameRequired"));
            return;
        }

        setIsSaving(true);
        try {
            // Update user in SQLite (we only update name)
            const user = await getCurrentUserProfile(db);
            if (!user) throw new Error("No user found to update");

            await updateUserProfile(db, name.trim(), user.Email || "", user.Avatar || "");

            // Update Zustand store
            setName(name.trim());
            setUsername(name.trim().toLowerCase().replace(/\s+/g, "_"));

            Alert.alert("Success", "Profile updated successfully");
        } catch (err) {
            console.error("Error updating user:", err);
            Alert.alert("Unable to Save", "Failed to update profile. Please try again.");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <BackScreenHeader style={{ marginBottom: 16 }} />
            <ScrollView contentContainerStyle={{ ...viewStyles.contentContainer }}>
                <Banner/>
                <View style={[styles.formContainer, { backgroundColor: colors.white }]}>
                    <CustomInput
                        label={intl("username")}
                        value={name}
                        setValue={setNameLocal}
                    />
                </View>
                <PrimaryButton
                    onPress={handleSave}
                    style={styles.button}
                    label={"Save"}
                    // disabled={isSaving}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: "#C1D9D7",
        // paddingTop: moderateScale(45),
    },
    scrollContainer: {
        paddingTop: 15,
        paddingBottom: 85,
    },
    options: {
        // marginTop: moderateScale(25),
    },
    formContainer: {
        // marginHorizontal: moderateScale(25),
        // backgroundColor: "#FFF",
        // paddingHorizontal: moderateScale,
        // paddingVertical: moderateScale(25),
        // borderRadius: moderateScale(25),
        // borderCurve: "continuous",
        // shadowColor: "#000",
        // shadowOffset: {
        //     width: 0,
        //     height: 3,
        // },
        // shadowOpacity: 0.27,
        // shadowRadius: 4.65,
        // elevation: 6,
        // gap: moderateScale(10),
        // marginTop: moderateScale(25),

        paddingHorizontal: 24,
        paddingVertical: 24,
        borderRadius: 16,
        borderCurve: 'continuous',
        gap: 16,
        ...viewStyles.shadow,
    },

    // button: {
    //     marginTop: moderateScale(25),
    //     alignItems: "flex-end",
    //     justifyContent: "flex-end",
    // },
    button: {
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        alignSelf: 'flex-end',
        // marginTop: 24,
    }
});