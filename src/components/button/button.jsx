import React from 'react';
import { Button } from 'react-native-paper';

const ButtonLable = ({
    title = "Press me",
    onPress,
    mode = "contained",
    icon,
    disabled = false,
    loading = false,
    style,
    contentStyle,
    labelStyle,
    ...rest
}) => {
    return (
        <Button
            icon={icon}
            mode={mode}
            onPress={onPress}
            disabled={disabled}
            loading={loading}
            style={style}
            contentStyle={contentStyle}
            labelStyle={labelStyle}
            {...rest}
        >
            {title}
        </Button>
    );
};

export default ButtonLable;
