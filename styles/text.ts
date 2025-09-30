import { StyleSheet, type TextStyle } from "react-native";
import { moderateScale } from "react-native-size-matters";

/**
 * Styles for text elements in the application.
 * 
 * These styles are used to define the appearance of text, such as font size, line height,
 * and font family. They help ensure consistent typography across the app.
 * 
 * @constant
 * @property {TextStyle} headline - The style for the headline text. 
 * Includes font size, line height, and font family properties.
 */
const textStyles = StyleSheet.create({
    headline: {
        fontSize: moderateScale(20),
        lineHeight: moderateScale(24),
        fontFamily: 'OpenSans_700Bold'
    },
    date: {
        fontSize: moderateScale(16),
        lineHeight: moderateScale(20),
        fontFamily: 'OpenSans_500SemiBold'
    },
    dateMontserrat: {
      fontSize: moderateScale(16),
      lineHeight: moderateScale(20),
      fontFamily: 'Montserrat_400Regular'
    },
    small: {
        fontSize: moderateScale(16),
        lineHeight: moderateScale(20),
        fontFamily: 'Montserrat_400Regular'
    },
    journalName: {
        fontSize: moderateScale(14),
        lineHeight: moderateScale(18),
        fontFamily: 'OpenSans_700Bold'
    },
    label: {
        fontSize: moderateScale(14),
        lineHeight: 18,
        fontFamily: 'OpenSans_600SemiBold'
    },
    para: {
      fontSize: moderateScale(22),
      lineHeight: moderateScale(26),
      fontFamily: 'Montserrat_400Regular',
    },

    journalHeadline: {
      fontSize: moderateScale(22),
      lineHeight: moderateScale(26),
      fontFamily: 'Montserrat_500Medium'
    },

    default: {
        fontSize: 16,
        lineHeight: 24,
      },
      defaultSemiBold: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
      },
      title: {
        // fontSize: 28,
        // fontWeight: 'bold',
        // lineHeight: 28,
        fontSize: moderateScale(20),
        lineHeight: moderateScale(24),
        fontFamily: 'OpenSans_600SemiBold'
      },
      subtitle: {
        fontSize: 20,
        fontWeight: 'bold',
      },
      link: {
        lineHeight: 30,
        fontSize: 16,
        color: '#0a7ea4',
      },
      subHeadline: {
        fontSize: moderateScale(16),
        lineHeight: 20,
        fontFamily: 'OpenSans_500SemiBold'
      },
      button: {
        fontSize: moderateScale(16),
        lineHeight: 18,
        fontFamily: 'OpenSans_600SemiBold'
      },
      option: {
        fontSize: moderateScale(16),
        lineHeight: 20,
        fontFamily: 'OpenSans_600SemiBold'
      },
});

export default textStyles;
