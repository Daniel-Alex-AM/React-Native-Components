import React, { createContext, PropsWithChildren, useEffect, useRef, useState } from 'react'
import { darkColors, lightColors, ThemeColors } from '../../config/theme/theme';
import { Appearance, AppState, useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';

type ThemeColor = 'light' | 'dark'

interface ThemeContextProps {
    currentTheme: ThemeColor;
    colors: ThemeColors;

    setTheme: (theme: ThemeColor) => void;
    isDark?: boolean;
}

export const MyThemeContext = createContext({} as ThemeContextProps);

export const ThemeProvider = ({ children }: PropsWithChildren) => {
    const colorScheme = useColorScheme();
    const [currentTheme, setcurrentTheme] = useState<ThemeColor>('light')
    const isDark = currentTheme === 'dark';
    const colors = isDark? darkColors: lightColors
    
    useEffect(() => {
        if (colorScheme === 'dark') {
            setcurrentTheme('dark')
        } else {
            setcurrentTheme('light')
        }
    }, [colorScheme]);

    // useEffect(() => {
    //     const subscription = AppState.addEventListener('change', nextAppState => {
    //         console.log('AppState', nextAppState); //status actual de la aplicacion: active/background...

    //         const colorSchema = Appearance.getColorScheme();
    //         setcurrentTheme(colorSchema === 'dark'? 'dark': 'light')
    //     });

    //     return () => {
    //         subscription.remove();
    //     };
    // }, []);


    const setTheme = (theme: ThemeColor) => {
        //console.log(theme)
        setcurrentTheme(theme)
    }

    return (

        <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
            {/* <ThemeProvider> */}
            {/* {children} */}

            <MyThemeContext.Provider value={{
                currentTheme: currentTheme,
                colors: colors,
                setTheme: setTheme,
                isDark: isDark,
            }}>

                {children}
            </MyThemeContext.Provider>
            {/* </ThemeProvider> */}
        </NavigationContainer>


    )
}
