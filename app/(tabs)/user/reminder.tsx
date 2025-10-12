// import { useState, useEffect } from "react";
// import { View, Text, StyleSheet, Alert } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import * as Notifications from "expo-notifications";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { moderateScale } from "react-native-size-matters";
// import useAppStore from "@/store/appStore";
// import PrimaryButton from "@/components/buttons/PrimaryButton";

// // Key to store notification ID
// const NOTIFICATION_ID_KEY = "DAILY_REMINDER_ID";

// export default function ReminderScreen() {
//     const { colors } = useAppStore();
//     const [notificationId, setNotificationId] = useState<string | null>(null);

//     useEffect(() => {
//         // Load any previously scheduled notification
//         AsyncStorage.getItem(NOTIFICATION_ID_KEY).then(id => {
//             if (id) setNotificationId(id);
//         });

//         // Request permissions
//         (async () => {
//             const { status } = await Notifications.requestPermissionsAsync();
//             if (status !== "granted") {
//                 Alert.alert(
//                     "Permission required",
//                     "Enable notifications in settings to use reminders"
//                 );
//             }
//         })();
//     }, []);

//     const scheduleDailyNotification = async () => {
//         try {
//             if (notificationId) {
//                 await Notifications.cancelScheduledNotificationAsync(notificationId);
//             }

//             const id = await Notifications.scheduleNotificationAsync({
//                 content: {
//                     title: "Daily Reminder",
//                     body: "Don't forget to check your journal!",
//                     sound: true,
//                     priority: Notifications.AndroidNotificationPriority.HIGH,
//                 },
//                 trigger: {
//                     hour: 9,
//                     minute: 0,
//                     repeats: true,
//                 },
//             });

//             setNotificationId(id);
//             await AsyncStorage.setItem(NOTIFICATION_ID_KEY, id);
//             Alert.alert("Reminder Scheduled", "Daily reminder set for 9:00 AM");
//         } catch (err) {
//             console.error(err);
//             Alert.alert("Error", "Failed to schedule notification");
//         }
//     };

//     const cancelNotification = async () => {
//         try {
//             if (!notificationId) return;
//             await Notifications.cancelScheduledNotificationAsync(notificationId);
//             setNotificationId(null);
//             await AsyncStorage.removeItem(NOTIFICATION_ID_KEY);
//             Alert.alert("Reminder Cancelled", "Your daily reminder has been cancelled");
//         } catch (err) {
//             console.error(err);
//             Alert.alert("Error", "Failed to cancel notification");
//         }
//     };

//     return (
//         <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
//             <Text style={[styles.title, { color: colors.text }]}>Daily Reminder</Text>
//             <View style={styles.buttonContainer}>
//                 <PrimaryButton
//                     label="Set Reminder"
//                     onPress={scheduleDailyNotification}
//                     style={styles.button}
//                 />
//                 {notificationId && (
//                     <PrimaryButton
//                         label="Cancel Reminder"
//                         onPress={cancelNotification}
//                         style={[styles.button, { backgroundColor: colors.tint }]}
//                     />
//                 )}
//             </View>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: moderateScale(16),
//     },
//     title: {
//         fontSize: moderateScale(18),
//         fontWeight: "bold",
//         marginBottom: moderateScale(16),
//     },
//     buttonContainer: {
//         marginTop: moderateScale(16),
//         width: "80%",
//         gap: moderateScale(8),
//     },
//     button: {
//         width: "100%",
//     },
// });

import { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    Alert,
    Platform,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { moderateScale } from "react-native-size-matters";
import useAppStore from "@/store/appStore";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import DateTimePicker from "@react-native-community/datetimepicker";

// Key to store notification ID
const NOTIFICATION_ID_KEY = "DAILY_REMINDER_ID";

export default function ReminderScreen() {
    const { colors } = useAppStore();
    const [notificationId, setNotificationId] = useState<string | null>(null);
    const [time, setTime] = useState<Date>(new Date());
    // const [time, setTime] = useState<Date>(new Date().setHours(9, 0, 0, 0) as unknown as Date);
    const [hour, setHour] = useState<number>(9);
    const [minute, setMinute] = useState<number>(0);
    const [showPicker, setShowPicker] = useState(false);

    // Update hour and minute whenever `time` changes
    useEffect(() => {
        const h = time.getHours();
        const m = time.getMinutes();
        setHour(h);
        setMinute(m);
    }, [time]);

    useEffect(() => {
        // Load previously scheduled notification
        AsyncStorage.getItem(NOTIFICATION_ID_KEY).then((id) => {
            if (id) setNotificationId(id);
        });

        // Request notification permissions
        (async () => {
            const { status } = await Notifications.requestPermissionsAsync();
            if (status !== "granted") {
                Alert.alert(
                    "Permission required",
                    "Enable notifications in settings to use reminders"
                );
            }
        })();
    }, []);

    // Update time state when user picks a time
    const onTimeChange = (event: any, selectedTime?: Date) => {
        setShowPicker(Platform.OS === "ios");
        if (selectedTime) setTime(selectedTime);
    };

    const scheduleDailyNotification = async () => {
        try {
            // Cancel previous if exists
            if (notificationId) {
                await Notifications.cancelScheduledNotificationAsync(
                    notificationId
                );
            }

            const id = await Notifications.scheduleNotificationAsync({
                content: {
                    title: "Daily Reminder",
                    body: "Don't forget to check your journal!",
                    sound: true,
                    priority: Notifications.AndroidNotificationPriority.HIGH,
                },
                trigger: {
                    hour: hour,
                    minute: minute,
                    repeats: true,
                    type: "daily",
                },
            });

            setNotificationId(id);
            await AsyncStorage.setItem(NOTIFICATION_ID_KEY, id);
            Alert.alert(
                "Reminder Scheduled",
                `Daily reminder set for ${time.getHours()}:${time
                    .getMinutes()
                    .toString()
                    .padStart(2, "0")}`
            );
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Failed to schedule notification");
        }
    };

    const cancelNotification = async () => {
        try {
            if (!notificationId) return;
            await Notifications.cancelScheduledNotificationAsync(
                notificationId
            );
            setNotificationId(null);
            await AsyncStorage.removeItem(NOTIFICATION_ID_KEY);
            Alert.alert(
                "Reminder Cancelled",
                "Your daily reminder has been cancelled"
            );
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Failed to cancel notification");
        }
    };

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <Text style={[styles.title, { color: colors.text }]}>
                Daily Reminder
            </Text>

            <TouchableOpacity
                onPress={() => setShowPicker(true)}
                style={[styles.timeButton, { backgroundColor: colors.white }]}
            >
                <Text
                    style={{ color: colors.text, fontSize: moderateScale(16) }}
                >
                    {`Reminder Time: ${time.getHours()}:${time
                        .getMinutes()
                        .toString()
                        .padStart(2, "0")}`}
                </Text>
            </TouchableOpacity>

            {showPicker && (
                <DateTimePicker
                    value={time}
                    mode="time"
                    display="spinner"
                    is24Hour={true}
                    onChange={onTimeChange}
                />
            )}

            <View style={styles.buttonContainer}>
                {/* <PrimaryButton label="Set Reminder" onPress={scheduleDailyNotification} style={styles.button} />
                {notificationId && (
                    <PrimaryButton
                        label="Cancel Reminder"
                        onPress={cancelNotification}
                        style={[styles.button, { backgroundColor: colors.tint }]}
                    />
                )} */}
                <View style={styles.buttonContainer}>
                    {/* Only show "Set Reminder" if no notification is scheduled */}
                    {!notificationId && (
                        <PrimaryButton
                            label="Set Reminder"
                            onPress={scheduleDailyNotification}
                            style={styles.button}
                        />
                    )}

                    {/* Always show "Cancel Reminder" if a notification exists */}
                    {notificationId && (
                        <PrimaryButton
                            label="Cancel Reminder"
                            onPress={cancelNotification}
                            style={[
                                styles.button,
                                { backgroundColor: colors.tint },
                            ]}
                        />
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: moderateScale(16),
    },
    title: {
        fontSize: moderateScale(18),
        fontWeight: "bold",
        marginBottom: moderateScale(16),
    },
    timeButton: {
        paddingVertical: moderateScale(12),
        paddingHorizontal: moderateScale(16),
        borderRadius: 12,
        marginBottom: moderateScale(16),
        alignItems: "center",
    },
    buttonContainer: {
        width: "80%",
        gap: moderateScale(8),
        marginTop: moderateScale(16),
    },
    button: {
        width: "100%",
    },
});
