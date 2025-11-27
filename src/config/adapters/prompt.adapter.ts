import prompt, { type PromptOptions } from "react-native-prompt-android";

interface Options {
    title?: string;
    message?: string; //subTitle
    buttons: PromptButton[]

    //options: PromptOptions;
    promptType?: 'default' | 'plain-text' | 'secure-text';
    placeholder?: string;
    defaultValue?: string;
}

interface PromptButton {
    text: string;
    onPress: () => void;
    style?: "cancel" | "default" | "destructive" | undefined;
}

export const showPrompt = ({
    title = 'Enter password',
    message = 'Enter your password to claim your $1.5B in lottery winnings',
    buttons,
    promptType = 'default',
    placeholder,
    defaultValue,
    
    // options: {
    //     type = 'secure-text',
    //     cancelable = false,
    //     defaultValue = 'test',
    //     placeholder = 'placeholder' } 
    }: Options) => {

    prompt(
        title,
        message,
        // [
        //     { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
        //     { text: 'OK', onPress: password => console.log('OK Pressed, password: ' + password) },
        // ],
        buttons,
        {
            type: promptType,
            cancelable: false,
            defaultValue,
            placeholder
        }
    );
}