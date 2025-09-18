import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SearchBar = ({ value, onChangeText, p }) => (
    <View style={styles.container}>
        <TextInput
            placeholder={p === true ? "Search by Patient Name..." : "Search by Doctor Name..."}
            value={value}
            onChangeText={onChangeText}
            style={styles.input}
        // right={<TextInput.Icon icon="calendar" onPress={() => setOpen(true)} />}

        />
        <Icon name="search" size={20} style={styles.icon} />
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#ccc',
        borderWidth: 1,
        margin: 10,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    input: {
        flex: 1,
        padding: 8,

    },
    icon: {
        paddingHorizontal: 10,
        color: '#888',
    },
});

export default SearchBar;
