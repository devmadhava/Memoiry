import { Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import HomeScreenHeader from "@/components/headers/HomeScreenHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import Banner from "@/components/user/Banner";
import CustomInput from "@/components/form/CustomInput";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import { useMemo, useState } from "react";
import viewStyles from "@/styles/views";
import textStyles from "@/styles/text";
import useAppStore from "@/store/appStore";
import useLanguageStore from "@/store/languageStore";
import useUserStore from "@/store/userStore";
import { ImageCard } from "@/components/ImageCard";
import { MasonryFlashList } from "@shopify/flash-list";
import LoadingCard from "@/components/cards/LoadingCard";
import { moderateScale } from "react-native-size-matters";
import { router } from "expo-router";

const data = ["https://picsum.photos/200/300",
"https://picsum.photos/200/500",
"https://picsum.photos/200/400",
"https://picsum.photos/200/250",
"https://picsum.photos/200/410",
"https://picsum.photos/200/320"]

export default function GalleryScreen() {
    const { username: savedUsername, age : savedAge, email: savedEmail } = useUserStore();
    const {colors} = useAppStore();
    const {intl} = useLanguageStore();
    // const [data, setData] = useState<null | string[]>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const {width} = useWindowDimensions();
    const columnWidth = useMemo(() => {
        const createdWidth = width * 0.9;
        const flatListWidth =  (createdWidth) / 2;
        return flatListWidth - 8;
    }, [width]);

    return (
        <SafeAreaView style={[styles.container, {backgroundColor: colors.background}]}>
            <HomeScreenHeader style={{marginBottom: 16}}/>
            <View style={{flex:1, ...viewStyles.contentContainer}}>
                {savedUsername 
                    ? (isLoading ? (
                        <LoadingCard />
                        ) : (
                            data && data.length > 0 ? (
                                <MasonryFlashList
                                    data={data}
                                    numColumns={2}
                                    renderItem={({ item, index }) => {
                                        const isEven = index % 2 === 0;
                                        return (
                                            <ImageCard
                                                width={columnWidth} 
                                                style={{
                                                    marginBottom: 16,
                                                    marginLeft: isEven ? 0 : 8,
                                                    marginRight: isEven ? 8 : 0,
                                                }} 
                                                source={{uri: item}} 
                                            />
                                        )
                                    }}
                                    estimatedItemSize={30}
                                    showsVerticalScrollIndicator={false}
                                />
                            ) : (
                                <View style={[styles.messageContainer, {backgroundColor: 'rgba(0, 0, 0, 0.1)'}]}>
                                    <Text style={{textAlign: 'center', color: colors.text, ...textStyles.headline}}>{intl("noImagesFound")}...</Text>
                                </View>
                            )
                        )
                    ) : (
                        <View style={[styles.messageContainer, {backgroundColor: 'rgba(0, 0, 0, 0.1)'}]}>
                            <Text style={{textAlign: 'center', color: colors.text, ...textStyles.headline}}>{intl("createAnAccountToUseThisFeature")}</Text>
                            <PrimaryButton style={{alignSelf: 'center', marginTop: 16}} onPress={() => router.push("/profile-setup")} label={intl("profileSetup")} />
                        </View>
                    )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    button: {
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        alignSelf: 'flex-end',
        // marginTop: 24,
    },
    messageContainer: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 60 + 25 + 16,
        paddingHorizontal: 16,
        borderRadius: 16,
    }
});
