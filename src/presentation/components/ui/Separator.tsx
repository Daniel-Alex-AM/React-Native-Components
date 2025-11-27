import { View } from 'react-native';
import { MyStyles } from '../../../config/MyStyles';
import { MyThemeContext } from '../../context/ThemeContext';
import { useContext } from 'react';

interface Props extends MyStyles {
    showLine?: boolean;
    followCard?: boolean;
}

export const Separator = ({ myStyles, showLine = true, followCard = false }: Props) => {
    const { colors } = useContext(MyThemeContext);

    return (
        <View style={
            { backgroundColor: followCard? colors.cardBackground : colors.background }
        }>
            <View style={[
                {
                    alignSelf: 'center',
                    width: '95%',
                    height: showLine ? 2 : 0,
                    backgroundColor: colors.text,
                    opacity: 0.2,
                    marginVertical: 8
                },
                myStyles
            ]}>
            </View>

        </View>

    );
};

