import { Text, View } from 'react-native';
import { CustomView } from '../../components/ui/CustomView';
import { Title } from '../../components/ui/Title';
import { Button } from '../../components/ui/Button';
import { Separator } from '../../components/ui/Separator';
import { useContext } from 'react';
import { MyThemeContext } from '../../context/ThemeContext';

export const ChangeThemeScreen = () => {

    const { setTheme, currentTheme, colors } = useContext(MyThemeContext);

    return (
        <CustomView margin>
            <Title text={`Cambiar tema (current: ${currentTheme})`} safe />

            <Button text='Light' onPress={() => { setTheme('light') }} />

            <Separator />

            <Button text='Dark' onPress={() => { setTheme('dark') }} />

            <Separator />

            <Text style={{color: colors.text}}>
                {JSON.stringify(colors, null, 2)}
            </Text>

        </CustomView>
    );
};