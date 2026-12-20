import {Image, StyleSheet, TextInput, View} from "react-native";
import {appColors} from "@/core/AppColors.ts";

export default function SearchBarAndCartRow() {
    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Image source={require('@assets/ic_search.png')}/>
                <TextInput style={styles.textInput} placeholder={"What do u search for?"} placeholderTextColor={appColors.blue}/>
            </View>
            <Image source={require('@assets/ic_cart.png')}/>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginTop: 20,
        alignItems: "center",
        paddingHorizontal: 16,
    },
    searchContainer: {
        borderColor: appColors.blue,
        borderWidth: 1,
        flexDirection: 'row',
        flex: 1,
        borderRadius: 24,
        paddingVertical: 8,
        alignItems: 'center',
        paddingHorizontal: 24,
        marginEnd: 8
    },
    textInput: {
        flex: 1,
    }
})


// <View arg1 = {} arg2 ={} />