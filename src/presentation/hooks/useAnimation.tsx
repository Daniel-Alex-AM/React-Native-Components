import React, { useRef } from 'react'
import { Animated, Easing } from 'react-native';

export const useAnimation = () => {
    // Value 0 transparente - 1 totalmente opaco/visible
    const animatedOpacity = useRef(new Animated.Value(0)).current;
    const animatedTop = useRef(new Animated.Value(0)).current;

    const fadeIn = ({ duration = 300, toValue = 1, callback = () => { } }) => {
        // Will change fadeAnim value to 1 in 5 seconds
        // timing, que el cambio se de en cierto intervalo de tiempo
        Animated.timing(animatedOpacity, {
            toValue,
            duration,
            useNativeDriver: true, // acelerado por hardware
            // }).start(() => console.log('animation fadeint ended')); // start: para que la animacion se dispare. Lo que está dentro del start() se disparará cuando la animación termine
        }).start(callback); // start: para que la animacion se dispare. Lo que está dentro del start() se disparará cuando la animación termine
    };

    const fadeOut = ({ duration = 300, toValue = 1, callback = () => { } }) => {
        // Will change fadeAnim value to 0 in 3 seconds
        Animated.timing(animatedOpacity, {
            toValue,
            duration,
            useNativeDriver: true,
            // }).start(() => animatedTop.resetAnimation());
        }).start(callback);
    };

    const startMovingPosition = ({ initialPosition = 0, toValue = 0, duration = 300, easing = Easing.linear, callback = () => { } }) => {
        animatedTop.setValue(initialPosition);
        Animated.timing(animatedTop, {
            toValue,
            duration,
            useNativeDriver: true,
            easing
        }).start(callback)
    }

    return {
        // variables
        animatedOpacity,
        animatedTop,


        // metodos
        fadeIn,
        fadeOut,
        startMovingPosition

    }
}
