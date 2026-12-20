import MainTabsScreen from "@/features/commerce/screen/main_tabs/MainTabs.tsx";
import LoginScreen from "@/features/auth/screens/login/LoginScreen.tsx";
import {createStaticNavigation} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";

export type RootStackParams = {
    Login: undefined;
    MainTabs: undefined
}
export default function RootNavigation() {
    const Stack = createNativeStackNavigator<RootStackParams>({
        initialRouteName: 'MainTabs',
        screenOptions: {
            headerShown: false
        },
        screens: {
            Login: {
                screen: LoginScreen,
            },
            MainTabs: {
                screen: MainTabsScreen,
            },
        },
    });
    const Navigation = createStaticNavigation(Stack);

    return (<Navigation/>);
    // return (
    // );
}