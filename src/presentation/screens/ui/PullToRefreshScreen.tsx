import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { Title } from '../../components/ui/Title';
import { CustomView } from '../../components/ui/CustomView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useContext, useState } from 'react';
import { colors, globalStyles } from '../../../config/theme/theme';
import { MyThemeContext } from '../../context/ThemeContext';

export const PullToRefreshScreen = () => {
    const { colors } = useContext(MyThemeContext);

    const [isRefreshing, setisRefreshing] = useState(false)

    const { top } = useSafeAreaInsets();
    const onRefresh = () => {
        setisRefreshing(true);

        setTimeout(()=>{
            setisRefreshing(false)
        }, 5000)
    }

    return (
        <ScrollView
            style={[globalStyles.mainContainer, globalStyles.globalMargin, {backgroundColor: colors.background}]}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing}
                    progressViewOffset={top}
                    onRefresh={onRefresh}
                    colors={[colors.primary, 'red', 'orange', 'green']}
                />
            }
        >
            {/* <CustomView margin> */}
                <Title text='Pull to Refresh' safe/>
            {/* </CustomView> */}
        </ScrollView>

    );
};