import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchBar from '../../components/searchBar';
import DoctorCard from './doctorCard';


const dummyDoctors = [
    { name: 'Shubham Singh', city: 'Mumbai', phone: '8369201920', date: '2021-12-21' },
    { name: 'Shubham Singh', city: 'Thane', phone: '8369201929', date: '2020-05-27' },
    { name: 'Sham Test', city: 'Mumbai', phone: '8527531333', date: '2020-07-13' },
    { name: 'Tests One', city: 'Thane', phone: '8527491616', date: '2020-03-21' },
    { name: 'Salim Shaikh', city: 'Parel', phone: '8524316166', date: '2020-01-30' },
];


const DoctorList = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const [search, setSearch] = useState('');

    const filteredDoctors = dummyDoctors.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase())
    );
    const onNavigetToPatient = () => {
        navigation.navigate("Patient List")

    }

    return (
        <View style={[styles.container,]}>

            <Text style={styles.loginText}>Logged in as : SIDDHARTH SHARMA</Text>

            <View style={{ flex: 1 }}>
                <SearchBar value={search} onChangeText={setSearch} />

                <FlatList
                    data={filteredDoctors}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (

                        <DoctorCard
                            name={item.name}
                            city={item.city}
                            phone={item.phone}
                            date={item.date}
                            onPress={onNavigetToPatient}
                        />
                    )}
                    contentContainerStyle={styles.list}
                />
            </View>


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eee',
    },
    loginText: {
        padding: 10,
        fontWeight: 'bold',
        textAlign: 'center',
        borderBottomWidth: 1,
        borderRadius: 100,
        borderBottomColor: 'blue', // or any color you like
    },
    list: {
        padding: 10,
    },
});

export default DoctorList;
