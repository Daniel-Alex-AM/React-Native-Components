import { useState } from 'react';
import { ActivityIndicator, Animated, ImageStyle, StyleProp, Text, View } from 'react-native';
import { useAnimation } from '../../hooks/useAnimation';

interface Props {
    uri: string;
    style?: StyleProp<ImageStyle>;

}

export const FadeInImage = ({ uri, style }: Props) => {

    const [isLoading, setisLoading] = useState(true)
    const { animatedOpacity, fadeIn } = useAnimation()

    return (
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            {isLoading && (
                <ActivityIndicator
                    style={{ position: 'absolute' }}
                    color='grey'
                    size={30}
                />
            )}


            <Animated.Image
                source={{ uri }}
                onLoadEnd={() => {
                    fadeIn({ duration: 1000 });
                    setisLoading(false)
                }}
                style={[style, { opacity: animatedOpacity }]}

            />
        </View>
    );
};