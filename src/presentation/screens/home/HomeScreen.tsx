import { Text, View } from 'react-native';
import { AirplaneIcon } from '../../icons/Icons';
import { globalStyles } from '../../../config/theme/theme';
import { ScrollView } from 'react-native';
import { Title } from '../../components/ui/Title';
import { MenuItem } from '../../components/ui/MenuItem';
import type ionicGlyphmap from '../../../../node_modules/@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json';
import { CustomView } from '../../components/ui/CustomView';

interface menuItem {
    name: string;
    icon: keyof typeof ionicGlyphmap;
    component: string;
}

const animationMenuItems: menuItem[] = [
    // 01-animationMenuItems
    {
        name: 'Animation 101',
        icon: 'cube-outline',
        component: 'Animation101Screen',
    },
    {
        name: 'Animation 102',
        icon: 'albums-outline',
        component: 'Animation102Screen',
    },
]

const uiMenuItems: menuItem[] = [
    // 03- uiMenuItems
    {
        name: 'Switches',
        icon: 'toggle-outline',
        component: 'SwitchScreen',
    },
    {
        name: 'Alerts',
        icon: 'alert-circle-outline',
        component: 'AlertScreen',
    },
    {
        name: 'TextInputs',
        icon: 'document-text-outline',
        component: 'TextInputScreen',
    },
]

export const menuItems: menuItem[] = [
    // 02-menuItems
    {
        name: 'Pull to refresh',
        icon: 'refresh-outline',
        component: 'PullToRefreshScreen',
    },
    {
        name: 'Section List',
        icon: 'list-outline',
        component: 'CustomSectionListScreen',
    },
    {
        name: 'Modal',
        icon: 'copy-outline',
        component: 'ModalScreen',
    },
    {
        name: 'InfiniteScroll',
        icon: 'download-outline',
        component: 'InfiniteScrollScreen',
    },
    {
        name: 'Slides',
        icon: 'flower-outline',
        component: 'SlidesScreen',
    },
    {
        name: 'Themes',
        icon: 'flask-outline',
        component: 'ChangeThemeScreen',
    },
];


export const HomeScreen = () => {
    return (
        // <View style={globalStyles.mainContainer}>
        //     <View style={globalStyles.globalMargin}>
        <CustomView margin >
            <ScrollView>
                <Title text='Opciones del menú' safe />

                {
                    animationMenuItems.map((item, index) => {
                        // return <Text key={item.component}>{item.name}</Text>
                        return <MenuItem key={item.component} {...item} isFirst={index === 0} isLast={index === animationMenuItems.length - 1} />
                    })
                }
                <View style={{ marginTop: 30 }} />

                {
                    uiMenuItems.map((item, index) => {
                        // return <Text key={item.component}>{item.name}</Text>
                        return <MenuItem key={item.component} {...item} isFirst={index === 0} isLast={index === uiMenuItems.length - 1} />
                    })
                }
                <View style={{ marginTop: 30 }} />

                {
                    menuItems.map((item, index) => {
                        // return <Text key={item.component}>{item.name}</Text>
                        return <MenuItem key={item.component} {...item} isFirst={index === 0} isLast={index === menuItems.length - 1} />
                    })
                }
                <View style={{ marginTop: 30 }} />


            </ScrollView>



            {/* </View>

        </View> */}
        </CustomView >
    );
};