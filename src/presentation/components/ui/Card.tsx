import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { PropsWithChildren, useContext } from 'react';
import { MyStyles } from '../../../config/MyStyles';
import { MyThemeContext } from '../../context/ThemeContext';

interface Props extends PropsWithChildren, MyStyles {
    // style?: StyleProp<ViewStyle>,
}

export const Card = ({ myStyles, children }: Props) => {
    const { colors } = useContext(MyThemeContext);

    return (
        <View style={
            [
                {
                    backgroundColor: colors.cardBackground,
                    borderRadius: 10,
                    padding: 10
                },
                myStyles
            ]
        }>
            {children}
        </View>
    );
};