import React from 'react';
import { Card, Text } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';

const LeoutCard = ({ title, content, children, style, onPress, ...rest }) => {
    return (
        <Card style={[styles.card, style]} onPress={onPress} {...rest}>
            {title && <Card.Title title={title} />}
            <Card.Content>
                {content ? <Text>{content}</Text> : children}
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 12,
        elevation: 3,
        backgroundColor: '#fff'
    },
});

export default LeoutCard;
