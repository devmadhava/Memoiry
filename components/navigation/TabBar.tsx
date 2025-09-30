import viewStyles from "@/styles/views";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { KeyboardAvoidingViewComponent, KeyboardAvoidingView, StyleSheet, Text, View, Keyboard } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { PlatformPressable } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import useAppStore from "@/store/appStore";
import { useEffect, useState } from "react";
import { useNavigation } from "expo-router";

type IconName = 'home' | 'plus' | 'user' | 'search' | 'image';

const iconMapping: Record<string, IconName> = {
    index: 'home',
    create: 'plus',
    user: 'user',
    search: 'search',
    gallery: 'image'
};

export default function TabBar({state, descriptors, navigation}: BottomTabBarProps) {
    const {colors} = useAppStore();

    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  
    useEffect(() => {
      const showListener = Keyboard.addListener("keyboardDidShow", () => {
        setKeyboardVisible(true);
      });
  
      const hideListener = Keyboard.addListener("keyboardDidHide", () => {
        setKeyboardVisible(false);
      });
  
      return () => {
        showListener.remove();
        hideListener.remove();
      };
    }, []);

    return (
        <KeyboardAvoidingView style={[styles.wrapper, {display: isKeyboardVisible ? 'none': 'flex'}]}>
            {state.routes
              .filter((route) => Object.keys(iconMapping).includes(route.name))
              .map((route, index) => {
              const { options } = descriptors[route.key];
              const iconName = iconMapping[route.name]
              const isFocused = state.index === index;
            
              const onPress = () => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
            
                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              };
          
              const onLongPress = () => {
                navigation.emit({
                  type: 'tabLongPress',
                  target: route.key,
                });
              };

              return (route.name === 'create' ? (
                <PlatformPressable
                  accessibilityState={isFocused ? { selected: true } : {}}
                  accessibilityLabel={options.tabBarAccessibilityLabel}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  style={styles.tabBarItemCenter}
                  key={route.name}
                >
                  <View style={[styles.tabBarItemCircle, {backgroundColor: isFocused ? colors.tabIconSelected : colors.tabIconDefault}]}>
                  {/* <View style={[styles.tabBarItemCircle, {backgroundColor: isFocused ? '#488bff' : '#222'}]}> */}
                    <Feather size={32} color={'#FFF'} name={iconName} />
                  </View>
                </PlatformPressable>
              ) : (
                <PlatformPressable
                  accessibilityState={isFocused ? { selected: true } : {}}
                  accessibilityLabel={options.tabBarAccessibilityLabel}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  style={styles.tabBarItem}
                  key={route.name}
                >
                  <Feather size={28} color={isFocused ? colors.tabIconSelected : colors.tabIconDefault} name={iconName} />
                  {/* <Feather size={28} color={isFocused ? '#488bff' : '#222222'} name={iconName} /> */}
                </PlatformPressable>
              ))

            })}
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        bottom: 25,
        left: '50%',
        transform: [{translateX : moderateScale(-150)}],
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
        width: moderateScale(300),
        // height: 60,

        backgroundColor: '#FFF',
        marginHorizontal: 'auto',
        borderRadius: 50,
        borderCurve: 'continuous',
        ...viewStyles.shadow,
    },
    
    tabBarItem: {
        flex: 1,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center'
    },
    tabBarItemCenter: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
        // width: 60,
    },
    tabBarItemCircle: {
        height: 50,
        width: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    }
});