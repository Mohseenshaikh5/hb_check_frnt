import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { FAB, Portal, PaperProvider } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchBar from '../../components/searchBar';
import DoctorCard from '../doctors/doctorCard';
import AddPatientModal from './addPatient';


const dummyDoctors = [
    { name: 'Shubham Singh', city: 'Male', phone: '8369201920', date: '12323234343' },
    { name: 'Shubham Singh', city: 'Female', phone: '8369201929', date: '12323234343' },
    { name: 'Sham Test', city: 'Male', phone: '8527531333', date: '12323234343' },
    { name: 'Tests One', city: 'Female', phone: '8527491616', date: '12323234343' },
    { name: 'Salim Shaikh', city: 'Male', phone: '8524316166', date: '12323234343' },
    { name: 'Tests One', city: 'Female', phone: '8527491616', date: '12323234343' },
    { name: 'Salim Shaikh', city: 'Male', phone: '8524316166', date: '12323234343' },


];


const PatientList = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const [search, setSearch] = useState('');

    const filteredDoctors = dummyDoctors.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase())
    );

    const [openModel, setOpenModel] = useState(false);

    const handleAddModel = () => {
        setOpenModel(true)
        console.log("open Model>>>")
    }
        ;

    // const { open } = state;


    return (
        <>
            <View style={[styles.container,]}>

                <Text style={styles.loginText}>Logged in as : SIDDHARTH SHARMA</Text>

                <View style={{ flex: 1 }}>
                    <SearchBar value={search} onChangeText={setSearch} p={true} />

                    <FlatList
                        data={filteredDoctors}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (

                            <DoctorCard
                                name={item.name}
                                city={item.city}
                                phone={item.phone}
                                date={item.date}
                                onPress={() => console.log('ReCamp pressed for', item.name)}
                                p={true}

                            />
                        )}
                        contentContainerStyle={styles.list}
                    />
                </View>

                {/* <View style={{ flex: 1 }}> */}

                <FAB
                    icon="plus"
                    style={styles.fab}
                    onPress={handleAddModel}
                />
                {/* </View> */}

            </View>
            <AddPatientModal
                setModalVisible={setOpenModel}
                modalVisible={openModel}
            />
        </>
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
    fab: {
        position: 'absolute',
        // margin: 16,
        right: 16,
        bottom: 16,
        backgroundColor: '#007bff', // optional: override FAB color
    },
});

export default PatientList;
