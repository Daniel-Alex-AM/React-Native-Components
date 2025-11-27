import { Modal, Platform, Text, View } from 'react-native';
import { CustomView } from '../../components/ui/CustomView';
import { Title } from '../../components/ui/Title';
import { Button } from '../../components/ui/Button';
import { useState } from 'react';

export const ModalScreen = () => {
    const [isVisible, setisVisible] = useState(false);

    return (
        <CustomView>
            <Title text='Modal' safe />


            <Button
                text='Abrir modal'
                onPress={() => setisVisible(true)}
            />


            <Modal
                visible={isVisible}
                animationType='slide'
            >
                <View style={{
                    flex: 1,
                    backgroundColor: 'rgba(170, 71, 71, 1)'
                }}>
                    <View style={{
                        paddingHorizontal: 10
                    }}>

                        <Title text='Contenido del Modal' safe />

                    </View>
                    {/**Emuja el contenido a continuacion al fondo */}
                    <View style={{ flex: 1 }} />
                    <Button
                        text='Cerrar modal'
                        onPress={() => setisVisible(false)}
                        myStyles={{
                            height: Platform.OS === 'android' ? 40 : 60,
                            borderRadius: 0
                        }}
                    />

                </View>
            </Modal>
        </CustomView>
    );
};