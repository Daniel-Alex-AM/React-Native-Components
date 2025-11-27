import { StackNavigator } from './presentation/navigator/StackNavigator';
import { ThemeProvider } from './presentation/context/ThemeContext';

export const ComponentsApp = () => {
    return (
        <ThemeProvider>
            <StackNavigator />
        </ThemeProvider>
        // <NavigationContainer>
        // </NavigationContainer>
    );
};