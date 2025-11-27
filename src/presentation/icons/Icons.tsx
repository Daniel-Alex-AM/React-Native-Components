import Icon from "@react-native-vector-icons/ionicons";
import type ionicGlyphmap from '../../../node_modules/@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json';


interface Props {
    name?: keyof typeof ionicGlyphmap;
    size?: number;
    color?: string;
}

// export const AirplaneIcon = ({ name = "airplane-outline", size = 20, color = "black" }: Props) => {
//     <Icon name={name} size={size} color={color}></Icon>
// }

export const AirplaneIcon = () => {
    return <Icon name="airplane-outline" size={20}></Icon>
}