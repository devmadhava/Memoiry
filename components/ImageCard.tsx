import useAppStore from "@/store/appStore";
import { Entypo } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";

type ImageCardProps = {
    source: ImageSourcePropType;
    width?: number;
    style?: ViewStyle;
}

type ImageSizeData = {
    width: number;
    aspectRatio: number;
    height: number;
}

export function ImageCard({source, width = 150, style}: ImageCardProps) {
    const [nativeImageSize, setNativeImageSize] = useState<null | ImageSizeData>(null);
    const [imageSize, setImageSize] = useState({ width, height: 0 });
    const isFocused = useIsFocused();
    const {colors} = useAppStore();

    useEffect(() => {
        if (!nativeImageSize || !isFocused) return;

        setImageSize({
            width,
            height: width * nativeImageSize.aspectRatio,
        });
    }, [isFocused])

    const onImageLoad = (event: any) => {
        const { width: imgWidth, height: imgHeight } = event.nativeEvent.source;
        const aspectRatio = imgHeight / imgWidth;

        setNativeImageSize({
            width: imgWidth,
            height: imgHeight,
            aspectRatio: aspectRatio,
        });

        setImageSize({
            width,
            height: width * aspectRatio,
        });
    };

    return (
        <View style={[styles.container, {width: imageSize.width, height: imageSize.height}, style]}>
            <Image 
                source={source} 
                resizeMode="contain" 
                onLoad={onImageLoad} 
                style={{ width: '100%', height: '100%' }}
                // style={{ width: imageSize.width, height: imageSize.height }}
            />
            <TouchableOpacity style={[styles.touchable, {backgroundColor: colors.danger}]}>
                <Entypo color={colors.white} size={16} name="minus" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        // position: 'relative'
    },
    touchable: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#5ae4a7',
        borderRadius: 25,
        padding: 4
    },

});