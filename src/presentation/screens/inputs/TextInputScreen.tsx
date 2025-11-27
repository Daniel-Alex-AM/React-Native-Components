import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import { CustomView } from '../../components/ui/CustomView';
import { Title } from '../../components/ui/Title';
import { Card } from '../../components/ui/Card';
import { globalStyles } from '../../../config/theme/theme';
import { useContext, useState } from 'react';
import { Separator } from '../../components/ui/Separator';
import { MyThemeContext } from '../../context/ThemeContext';

export const TextInputScreen = () => {

    const { colors } = useContext(MyThemeContext);

    const [form, setform] = useState({
        name: '',
        email: '',
        phone: ''
    })

    var cards = []
    for (let i = 0; i < 11; i++) {
        cards.push(
            <Card>
                <Text style={{ color: colors.text }}>
                    {JSON.stringify(form, null, 2)}
                </Text>
            </Card>
        )
    }

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView>
                <CustomView margin>
                    <Title text='Text inputs' safe />


                    <Card>
                        <TextInput
                            style={globalStyles.input}
                            placeholder='Nombre completo'
                            placeholderTextColor="#aaa9a9ff"
                            autoCapitalize={'words'}
                            autoCorrect={false}
                            onChangeText={value => setform({ ...form, name: value })}

                        />


                        <TextInput
                            style={globalStyles.input}
                            placeholder='Email'
                            placeholderTextColor="#aaa9a9ff"
                            autoCapitalize={'none'}
                            autoCorrect={false}
                            keyboardType='email-address'
                            onChangeText={value => setform({ ...form, email: value })}

                        />


                        <TextInput
                            style={globalStyles.input}
                            placeholder='Teléfono'
                            placeholderTextColor="#aaa9a9ff"
                            autoCapitalize={'none'}
                            autoCorrect={false}
                            keyboardType='phone-pad'
                            onChangeText={value => setform({ ...form, phone: value })}

                        />
                    </Card>

                    <Separator showLine={false} />
                    <View style={{ height: 10 }} />


                    {
                        cards
                    }

                    <Card>
                        <Text style={{ color: colors.text }}>
                            {JSON.stringify(form, null, 2)}
                        </Text>
                    </Card>

                    <TextInput
                        style={globalStyles.input}
                        placeholder='Teléfono'
                        placeholderTextColor="#aaa9a9ff"
                        autoCapitalize={'none'}
                        autoCorrect={false}
                        keyboardType='phone-pad'
                        onChangeText={value => setform({ ...form, phone: value })}

                    />

                </CustomView>

                <View style={{height:25, backgroundColor: colors.background}} />
            </ScrollView>
        </KeyboardAvoidingView>


    );
};