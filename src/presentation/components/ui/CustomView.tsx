import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { globalStyles } from '../../../config/theme/theme';
import { ReactNode, useContext } from 'react';
import { MyStyles } from '../../../config/MyStyles';
import { MyThemeContext } from '../../context/ThemeContext';

interface Props extends MyStyles {
    // style?: StyleProp<ViewStyle>;
    children?: ReactNode;
    margin?: boolean;
}

export const CustomView = ({ myStyles, children, margin }: Props) => {

    const { colors } = useContext(MyThemeContext);

    return (
        <View style={[globalStyles.mainContainer, margin ? globalStyles.globalMargin : null, myStyles, { backgroundColor: colors.background }]}>
            {children}
        </View>
    );
};