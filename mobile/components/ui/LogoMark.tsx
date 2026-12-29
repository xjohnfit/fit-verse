import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/hooks/useTheme';

// The shapes come from design/brand/logo-mark.svg
export default function LogoMark({ size }: { size: number }) {
    const { colors } = useTheme();

    return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
            {/* Check mark */}
            <Path
                d="M7.14172 108.608L53.6417 149.142L101.208 10.8583H74.7751L42.0751 105.908L23.5751 89.775L7.14172 108.608Z"
                fill={colors.link}
            />

            {/* The two arms of the F */}
            <Path
                d="M107.875 10.8583H152.858L144.258 35.8583H99.275L107.875 10.8583Z"
                fill={colors.foreground}
            />
            <Path
                d="M90.675 60.8583H131.192L122.592 85.8583H82.075L90.675 60.8583Z"
                fill={colors.foreground}
            />
        </Svg>
    );
}
