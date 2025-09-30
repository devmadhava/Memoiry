import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { ThemedView } from "../ThemedView";
import { moderateScale } from "react-native-size-matters";
import { Entypo } from "@expo/vector-icons";
import useUserStore from "@/store/userStore";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";

type BannerProps = {
    edit?: boolean
}

export default function Banner({ edit = false}: BannerProps) {
    const { username: username } = useUserStore();
    const {colors} = useAppStore();

    return (
        <View style={[styles.container, {backgroundColor: colors.text}]}>
            <Image style={styles.banner} source={require('@/assets/images/banner-pattern.png')}/>
            <View style={styles.avatarContainer}>
                <View style={styles.imageContainer}>
                    <Image style={styles.image} source={require('@/assets/images/user.jpg')}/>
                    {edit && 
                        <Pressable style={styles.editAvatar}>
                            <Entypo color={"#222"} size={16} name="pencil" />
                        </Pressable>
                    }
                </View>
                <Text style={styles.text}>{username}</Text>
            </View>
            {edit && 
                <Pressable style={styles.editBanner}>
                    <Entypo color={"#222"} size={16} name="pencil" />
                </Pressable>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        aspectRatio: 1.62,
        // marginHorizontal: moderateScale(25),
        borderRadius: 25,
        position: 'relative',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    banner: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        opacity: 0.65
    },
    imageContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#FFF'
    },
    avatarContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        backgroundColor: '#FFF',
        // borderRadius: moderateScale(25),
        borderRadius: 16,
        paddingHorizontal: 16,
        // paddingHorizontal: moderateScale(15),
        paddingTop: 8,
        // paddingTop: moderateScale(10),
        paddingBottom: 4,
        // paddingBottom: moderateScale(5),
        marginTop: 8,
        // marginTop: moderateScale(10),
        textTransform: 'uppercase',
        ...textStyles.button
    },

    editAvatar: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#5ae4a7',
        borderRadius: 25,
        padding: 4
    },

    editBanner: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: '#5ae4a7',
        borderRadius: 25,
        padding: 4
    }
});