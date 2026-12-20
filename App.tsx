/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StatusBar, useColorScheme} from 'react-native';
import {
    SafeAreaProvider, SafeAreaView,
} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {NavigationContainer} from "@react-navigation/native";
import RootNavigation from "@/RootNavigation.tsx";

// jsx -> java script xml

function App() {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <GestureHandlerRootView>
            <SafeAreaProvider>
                <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}/>
                <AppContent/>
            </SafeAreaProvider>
        </GestureHandlerRootView>

    );
}

function AppContent() {
    return (
        <SafeAreaView style={{flex: 1}}>
                <RootNavigation/>
        </SafeAreaView>
    );
}
export default App;