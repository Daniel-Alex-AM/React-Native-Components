import { Animated, PanResponder, Text, View } from 'react-native';
import { globalStyles } from '../../../config/theme/theme';
import { useContext, useRef } from 'react';
import { MyThemeContext } from '../../context/ThemeContext';

export const Animation102Screen = () => {
    const pan = useRef(new Animated.ValueXY()).current;
    const { colors } = useContext(MyThemeContext);


    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: Animated.event([
            null,
            {
                dx: pan.x, // x,y are Animated.Value
                dy: pan.y,
            },
        ]),

        onPanResponderRelease: () => {
            Animated.spring(
                pan, // Auto-multiplexed
                { toValue: { x: 0, y: 0 }, useNativeDriver: false }, // Back to zero
            ).start();
        },
    });


    return (
        <View style={[{ backgroundColor: colors.background }, globalStyles.container]}>
            <Animated.View 
                {...panResponder.panHandlers}
                style={[globalStyles.purpleBox, pan.getLayout(), {backgroundColor: colors.primary}]}
            />
        </View>
    );
};