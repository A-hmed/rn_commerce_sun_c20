import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useState} from "react";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import AppTextField from "@/components/AppTextField.tsx";
import {appColors} from "@/core/AppColors.ts";


type LoginErrors = { email?: string, password?: string }

///useState - useEffect - useContext - useRef - useMemo - useReducer [React hooks]
export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [formErrors, setFormErrors] = useState<LoginErrors>({});
    const [loading, setLoading] = useState(true);

    return (
        <SafeAreaView style={styles.screenContainer}>
            <View style={{gap: 12}}>
                <Image style={styles.logo} source={require('@assets/img_route_large.png')}/>
                <View style={{height: '10%'}}/>
                <Text style={appTextStyles.whiteSemiBold24}>Welcome Back To Route</Text>
                <Text style={appTextStyles.whiteLight16}>Please sign in with your mail</Text>
                <View style={{height: 12}}/>
                <AppTextField label={"Email"}
                              onChangeText={setEmail} value={email}
                              error={formErrors.email}/>
                <View style={{height: 12}}/>
                <AppTextField label={"Passowrd"}
                              onChangeText={setPassword}
                              value={password}
                              error={formErrors.password}
                />
                <Text style={[appTextStyles.whiteNormal18, {alignSelf: 'flex-end'}]}>Forgot password</Text>
                <View style={{height: 12}}/>
                <Pressable style={{
                    backgroundColor: appColors.white,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: 16,
                    borderRadius: 16,
                }}>
                    {loading ? <ActivityIndicator/> : <Text style={appTextStyles.blueSemiBold20}>
                        Login
                    </Text>}

                </Pressable>
                <Pressable>
                    <Text style={appTextStyles.whiteNormal18}>
                        Do not have an account? SignUp
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    screenContainer: {
        padding: 16,
        backgroundColor: appColors.blue,
        flex: 1,
    },
    logo: {alignSelf: "center",}
})
/*
Class {
int counter = 5

build()
}
 */