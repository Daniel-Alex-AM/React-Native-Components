import { Pressable, StyleSheet, Text, View, Animated, Easing } from 'react-native';
import { globalStyles } from '../../../config/theme/theme';
import { useAnimation } from '../../hooks/useAnimation';
import { useContext } from 'react';
import { MyThemeContext } from '../../context/ThemeContext';
import { CustomView } from '../../components/ui/CustomView';

export const Animation101Screen = () => {
    const { animatedOpacity, animatedTop, fadeIn, fadeOut, startMovingPosition } = useAnimation();
    const { colors } = useContext(MyThemeContext);


    return (
        <View style={[{backgroundColor: colors.background},globalStyles.container]}>

            <Animated.View
                style={[
                    globalStyles.purpleBox,
                    { backgroundColor: colors.primary },
                    {
                        opacity: animatedOpacity,
                        transform: [{
                            translateY: animatedTop
                        }]
                    }]} />


            <Pressable
                onPress={() => {
                    fadeIn({}),
                    startMovingPosition({ initialPosition: -100, easing: Easing.elastic(2), duration: 4000 })
                }}
                style={({ pressed }) => [
                    styles.pressable,
                    pressed && styles.buttonPressed
                ]}            >
                <Text style={{ color: 'white' }}>FADE IN</Text>
            </Pressable>

            <Pressable
                onPress={() => fadeOut({toValue: 0, duration: 2000})}
                style={({ pressed }) => [
                    styles.pressable,
                    pressed && styles.buttonPressed
                ]}            >
                <Text style={{ color: 'white' }}>FADE OUT</Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    
    pressable: {
        backgroundColor: '#5856D6',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
        marginTop: 15,
    },
    buttonPressed: {
        backgroundColor: '#4746AB'
    }
});