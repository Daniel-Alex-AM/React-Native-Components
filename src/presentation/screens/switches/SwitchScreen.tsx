import { Switch, Text, View } from 'react-native';
import { CustomView } from '../../components/ui/CustomView';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useContext, useState } from 'react';
import { CustomSwitch } from '../../components/ui/CustomSwitch';
import { Separator } from '../../components/ui/Separator';
import { MyThemeContext } from '../../context/ThemeContext';

export const SwitchScreen = () => {
    // const [isEnabled, setIsEnabled] = useState(false);
    // const toggleSwitch = () => setIsEnabled(previousState => !previousState);

    const [state, setState] = useState({
        isActive: true,
        isHungry: false,
        isHappy: true
    })

    return (
        <CustomView myStyles={{ marginTop: 150, paddingHorizontal: 20 }}>
            {/* <Card> */}
            {/* <Text>Hello Card</Text> */}
            {/* <Button text='Click Me' onPress={() => { }} /> */}
            {/* </Card> */}

            <Card>
                <CustomSwitch
                    isOn={state.isActive}
                    onChange={(value) => setState({ ...state, isActive: value })}
                    text={state.isActive ? 'Activo' : 'Apagado'} />
                <Separator followCard/>

                <CustomSwitch
                    isOn={state.isHungry}
                    onChange={(value) => setState({ ...state, isHungry: value })}
                    text='¿Tiene hambre?' />
                <Separator followCard/>

                <CustomSwitch
                    isOn={state.isHappy}
                    onChange={(value) => setState({ ...state, isHappy: value, isActive: !state.isHungry && value })}
                    text='¿Es feliz?' />
            </Card>
        </CustomView>
    );
};