import React from 'react';
import { TextInput } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';


const InputLable = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    keyboardType = 'default',
    // mode = 'outlined',
    style,
    ...rest
}) => {
    return (
        <TextInput
            label={label}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            // mode={mode}
            style={[{
                marginVertical: 5,
                backgroundColor: "#fff",

            }, style]}
            {...rest}
        />
    );
};



export default InputLable;
