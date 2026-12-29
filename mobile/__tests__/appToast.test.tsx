import { act, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import Toast from 'react-native-toast-message';
import AppToast from '@/components/ui/AppToast';

describe('AppToast', () => {
    afterEach(() => jest.restoreAllMocks());

    it.each(['success', 'error', 'info'])('shows and announces a %s message', async (type) => {
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
        await render(<AppToast />);

        await act(async () => Toast.show({ type, text1: 'Workout saved', text2: 'Nice work' }));

        expect(screen.getByText('Workout saved')).toBeOnTheScreen();
        expect(screen.getByText('Nice work')).toBeOnTheScreen();
        expect(announce).toHaveBeenCalledWith('Workout saved. Nice work');
    });
});
