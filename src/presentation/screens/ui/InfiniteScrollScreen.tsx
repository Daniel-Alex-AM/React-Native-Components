import { useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';
import { CustomView } from '../../components/ui/CustomView';
import { Title } from '../../components/ui/Title';
import { colors } from '../../../config/theme/theme';
import { FadeInImage } from '../../components/ui/FadeInImage';

export const InfiniteScrollScreen = () => {
    const [numbers, setnumbers] = useState([0, 1, 2, 3, 4, 5])
    const loadMore = () => {
        console.log('Loading More')
        const newArray = Array.from({ length: 5 }, (valor, indice) => numbers.length + indice);

        setTimeout(()=>{
            setnumbers([...numbers, ...newArray])
        }, 3000)
    }

    return (
        <View style={{backgroundColor:'black'}}>
            {/* <Title text='Infinite Scroll' safe /> */}

            <FlatList
                data={numbers}
                renderItem={({ item }) =>
                    <ListItem number={item} />
                    }
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                keyExtractor={(item)=>item.toString()}
                ListFooterComponent={ ()=> (
                    <View style={{height: 150, justifyContent: 'center'}}>
                        <ActivityIndicator style={{}} size={40} color={colors.primary} />
                    </View>
                ) }
            />
        </View>)
};

interface ListItemProps {
    number: number;

}
const ListItem = ({number}:ListItemProps) => {
return (
    // <Text
    //     style={{
    //         height: 300,
    //         backgroundColor: colors.primary,
    //         color: 'white',
    //         fontSize: 50
    //     }}>{number}</Text>

    <FadeInImage
        uri={ `https://picsum.photos/id/${number}/200/300`}
        style={{
            height: 300,
            width: '100%'
        }}
    />
    // <Image 
    //     source={{ uri: `https://picsum.photos/id/${number}/200/300`}}
    //     style={{height: 300, width: '100%'}}
    // />
)
}