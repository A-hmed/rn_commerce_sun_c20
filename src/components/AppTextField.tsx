import {StyleSheet, Text, TextInput, TextInputProps, View} from "react-native";
import {appTextStyles} from "../core/AppTextStyles.ts";
import {appColors} from "../core/AppColors.ts";

type AppTextFieldProps = {
    label: string,
    error?: string
} & TextInputProps

export default function AppTextField({label, error, ...inputProps}: AppTextFieldProps) {
    return (<View>
        <Text style={appTextStyles.whiteNormal18}>{label}</Text>
        <TextInput {...inputProps}
                   style={[styles.textInput, error ? {borderColor: appColors.red, borderWidth: 1} : null]}/>
        {error && <Text style={[appTextStyles.redNormal12, {marginTop: 4}]}>{error}</Text>}
    </View>)
}

const styles = StyleSheet.create({
    textInput: {
        backgroundColor: appColors.white,
        borderRadius: 16,
        paddingVertical: 20,
        marginTop: 8,
    }
})