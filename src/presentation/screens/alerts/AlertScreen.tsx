import { Text, View, Alert } from 'react-native';
import { CustomView } from '../../components/ui/CustomView';
import { Title } from '../../components/ui/Title';
import { globalStyles } from '../../../config/theme/theme';
import { Button } from '../../components/ui/Button';
import { Separator } from '../../components/ui/Separator';
import prompt from 'react-native-prompt-android';
import { showPrompt } from '../../../config/adapters/prompt.adapter';
import { useContext } from 'react';
import { MyThemeContext } from '../../context/ThemeContext';

export const AlertScreen = () => {

    const { colors, isDark } = useContext(MyThemeContext);


    const createTwoButtonAlert = () => {
        Alert.alert('Alert Title', 'My Alert Msg', [
            {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'destructive',

            },
            { text: 'OK', onPress: () => console.log('OK Pressed') },
        ],
        { userInterfaceStyle: isDark? 'dark': 'light'}
    );
    }

    const createThreeButtonAlert = () =>
        Alert.alert('Alert Title', 'My Alert Msg', [
            {
                text: 'Ask me later',
                onPress: () => console.log('Ask me later pressed'),
            },
            {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',

            },
            { text: 'OK', onPress: () => console.log('OK Pressed') },
        ], {
            cancelable: true,
            onDismiss() {
                console.log('On dismiss')
            },
        });

    const showRNPrompt = () => {
        Alert.prompt(
            '¿Cual es tu correo?',
            'Lorem Ipsum',
            (valor: string) => console.log(valor),
            'secure-text',
            'Valor por defecto',
            'number'
        )
    }

    const onShowCustomPrompt = () => {

        // showPrompt({ options: {} });
        // ------------------------
        // prompt(
        //     'Enter password',
        //     'Enter your password to claim your $1.5B in lottery winnings',
        //     [
        //         { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
        //         { text: 'OK', onPress: password => console.log('OK Pressed, password: ' + password) },
        //     ],
        //     {
        //         type: 'secure-text',
        //         cancelable: false,
        //         defaultValue: 'test',
        //         placeholder: 'placeholder'
        //     }
        // );

        showPrompt({ 
            title: "Lorem", 
            message: "Ipsum", 
            buttons: [{ text: 'OK', onPress: () => console.log('OK Pressed ') }],
            promptType: 'plain-text',
            placeholder: 'place holder',
            defaultValue: 'default value'
        });
    }


    return (
        <CustomView myStyles={globalStyles.globalMargin}>
            <Title safe text='Alertas' />


            <Button text='Alerta - 2 botones'
                onPress={() => { createTwoButtonAlert() }} />

            <Separator showLine={false} />


            <Button text='Alerta - 3 botones'
                onPress={() => { createThreeButtonAlert() }} />

            <Separator showLine={false} />

            <Button text='Alerta - Prompt Input (RN iOS)'
                onPress={showRNPrompt} />

            <Separator showLine={false} />

            <Button text='Alerta - Prompt Input ()'
                onPress={onShowCustomPrompt} />
        </CustomView>
    );
};