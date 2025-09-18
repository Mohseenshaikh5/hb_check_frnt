import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LeoutCard from '../../components/card/card';

const DoctorCard = ({ name, city, phone, date, onPress, p }) => {
    return (
        <LeoutCard
            style={styles.listCard}
        >
            <View style={styles.card}>
                <View>
                    <Text style={styles.name}>{p === true ? "Name:-" : <Icon name="account" size={16} />} {name}</Text>
                    <Text>{p === true ? "Gender:-" : <Icon name="map-marker" size={16} />} {city}</Text>
                    <Text>{p === true ? "Mobile:-" : <Icon name="phone" size={16} />} {phone}</Text>
                    <Text>{p === true ? "UUID:-" : <Icon name="calendar" size={16} />} {date}</Text>
                </View>
                {p === true ?
                    ""
                    :
                    <TouchableOpacity style={styles.button} onPress={onPress} >
                        <Text style={styles.btnText}>ReCamp</Text>
                    </TouchableOpacity>
                }

            </View>
        </LeoutCard>
    );
};

const styles = StyleSheet.create({
    card: {
        // backgroundColor: '#eee',
        padding: 7,
        marginVertical: 5,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: { fontWeight: 'bold', fontSize: 16 },
    button: {
        backgroundColor: '#4e73df',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 6,
    },
    btnText: { color: '#fff' },
    listCard: {
        // backgroundColor: '#fff', // Required for shadow to be visible
        // borderRadius: 8,
        // marginVertical: 8,

        // iOS shadow


        // Android shadow
        // elevation: 4,
    },
});

export default DoctorCard;
