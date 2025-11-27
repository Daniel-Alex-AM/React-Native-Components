import { Pressable, Text, View } from 'react-native';
import { MyStyles } from '../../../config/MyStyles';
import { globalStyles } from '../../../config/theme/theme';
import { useContext } from 'react';
import { MyThemeContext } from '../../context/ThemeContext';

interface Props extends MyStyles {
    text: string;
    onPress: () => void;
}

export const Button = ({ text, myStyles, onPress }: Props) => {
    const { colors } = useContext(MyThemeContext);

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => ([
                globalStyles.btnPrimary,
                myStyles,
                {
                    opacity: pressed ? 0.8 : 1,
                    backgroundColor: colors.primary
                }
            ])}
        >
            <Text style={[
                globalStyles.btnPrimaryText,
                {
                    color: colors.buttonTextColor
                }
            ]}>
                {text}
            </Text>
        </Pressable>
    );
};