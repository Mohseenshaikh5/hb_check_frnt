import React from 'react';
import { Appbar } from 'react-native-paper';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';

const AppBarHeder = ({
    title,
    onBackPress,
    actions = [], // [{ icon: 'calendar', onPress: () => {} }]
}) => {
    return (
        <Appbar.Header style={styles.color}>
            {onBackPress && <Appbar.BackAction onPress={onBackPress} />}
            <Appbar.Content title={title} />
            {actions.map((action, index) => (
                <Appbar.Action key={index} icon={action.icon} onPress={action.onPress} />
            ))}
        </Appbar.Header>
    );
};

export default AppBarHeder;

const styles = StyleSheet.create({
    color: {
        backgroundColor: "blue",
        height: "auto"
    }
})