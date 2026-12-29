import type { TextStyle } from 'react-native';
import type { FontName } from './fonts';

// Dark colors
const dark = {
    // Surfaces
    background: '#0D0F0E',
    card: '#161A18',
    muted: '#1F2522',
    border: '#262C29',
    overlay: 'rgba(0, 0, 0, 0.6)',

    // Text
    foreground: '#F1F4EF',
    mutedForeground: '#8C968F',
    link: '#C6F135',

    // Actions
    primary: '#C6F135',
    primaryForeground: '#0D0F0E',
    secondary: '#8CCBFF',
    destructive: '#FF6467',
    destructiveForeground: '#0D0F0E',

    // Workout folders
    folder: {
        blue: '#8CCBFF',
        purple: '#C7A6FF',
        pink: '#FF9AD0',
        red: '#FF8A7A',
        orange: '#FFB061',
        yellow: '#FFE15C',
        green: '#C6F135',
        teal: '#5FE3C8',
        indigo: '#9DA8FF',
        gray: '#A9B3AC',
    },
};

export type ThemeColors = typeof dark;

// Light colors: the type makes sure none is missing
const light: ThemeColors = {
    // Surfaces
    background: '#F4F6F2',
    card: '#FFFFFF',
    muted: '#E9EDE6',
    border: '#E1E6DE',
    overlay: 'rgba(0, 0, 0, 0.4)',

    // Text
    foreground: '#101410',
    mutedForeground: '#5C665F',
    link: '#4A6600',

    // Actions
    primary: '#C6F135',
    primaryForeground: '#0D0F0E',
    secondary: '#1E6FA8',
    destructive: '#C8000A',
    destructiveForeground: '#FFFFFF',

    // Workout folders
    folder: {
        blue: '#1E6FA8',
        purple: '#7A4BC2',
        pink: '#B83280',
        red: '#C2402E',
        orange: '#A85400',
        yellow: '#806200',
        green: '#4A6600',
        teal: '#0F7A68',
        indigo: '#4B56C9',
        gray: '#5C665F',
    },
};

export const colors = { dark, light };

// Gaps and padding
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

// Corner radii
export const radius = { sm: 8, md: 12, lg: 16, full: 999 } as const;

// Text styles: the weight is part of the font name, so never add fontWeight
type AppTextStyle = TextStyle & { fontFamily: FontName };

export const textStyles = {
    // Headings and big numbers
    display: { fontFamily: 'BarlowCondensed_700Bold', fontSize: 56, lineHeight: 64 },
    h1: { fontFamily: 'BarlowCondensed_700Bold', fontSize: 32, lineHeight: 40 },
    h2: { fontFamily: 'BarlowCondensed_700Bold', fontSize: 24, lineHeight: 28 },
    h3: { fontFamily: 'BarlowCondensed_600SemiBold', fontSize: 20, lineHeight: 24 },
    stat: { fontFamily: 'BarlowCondensed_700Bold', fontSize: 28, lineHeight: 36 },

    // Text
    body: { fontFamily: 'Inter_400Regular', fontSize: 16, lineHeight: 24 },
    bodyStrong: { fontFamily: 'Inter_600SemiBold', fontSize: 16, lineHeight: 24 },
    small: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20 },
    smallStrong: { fontFamily: 'Inter_600SemiBold', fontSize: 14, lineHeight: 20 },
    caption: { fontFamily: 'Inter_500Medium', fontSize: 12, lineHeight: 16 },
} satisfies Record<string, AppTextStyle>;
