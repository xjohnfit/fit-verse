import { useState } from 'react';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { getInitials } from '@/lib/getInitials';
import { radius, textStyles } from '@/lib/theme';

type AvatarProps = {
    name: string | undefined;
    photo?: string;
    size?: 'small' | 'large';
};

const pixels = { small: 40, large: 88 };

export default function Avatar({ name, photo, size = 'small' }: AvatarProps) {
    const { colors } = useTheme();
    // Remembers which photo failed, so a new photo gets its own try
    const [failedPhoto, setFailedPhoto] = useState<string>();

    const showPhoto = !!photo && photo !== failedPhoto;

    return (
        // Hidden from screen readers, because the name is always next to it
        <View
            aria-hidden
            style={[
                styles.circle,
                { width: pixels[size], height: pixels[size], backgroundColor: colors.muted },
            ]}
        >
            {showPhoto ? (
                <Image
                    testID="avatar-photo"
                    source={photo}
                    onError={() => setFailedPhoto(photo)}
                    contentFit="cover"
                    style={styles.photo}
                />
            ) : (
                // The circle can't grow, so its text doesn't either
                <Text
                    allowFontScaling={false}
                    style={[
                        size === 'large' ? textStyles.h1 : textStyles.smallStrong,
                        { color: colors.foreground },
                    ]}
                >
                    {getInitials(name)}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    circle: {
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: radius.full,
    },
    photo: { width: '100%', height: '100%' },
});
