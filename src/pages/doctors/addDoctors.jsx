import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppBarHeder from '../../components/appBar/appBarHedar';
import ButtonLable from '../../components/button/button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LeoutCard from '../../components/card/card';
import { Icon, MD3Colors } from 'react-native-paper';
import InputLable from '../../components/inputs/inputs';
import DatePickerInput from '../../components/datePicker/datePicker';


const AddDoctors = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const [selectedDate, setSelectedDate] = useState(new Date());

    const onLogin = () => {
        navigation.navigate('Doctors List')

    }

    return (
        <View style={[styles.container,]}>
            {/* <AppBarHeder
                title="Add Doctors"
                onBackPress={() => navigation.goBack()}
            /> */}
            <Text style={styles.loginText}>Logged in as : SIDDHARTH SHARMA</Text>

            <View style={styles.form}>
                <InputLable
                    style={styles.input}
                    // value={email}
                    // onChangeText={setEmail}
                    keyboardType="email-address"
                    placeholder="Enter First Name"
                />
                <InputLable
                    style={styles.input}
                    // value={email}
                    // onChangeText={setEmail}
                    keyboardType="email-address"
                    placeholder="Enter Last Name"
                />
                <InputLable
                    style={styles.input}
                    // value={email}
                    // onChangeText={setEmail}
                    keyboardType="email-address"
                    placeholder="Enter Clinic Address"
                />
                <InputLable
                    style={styles.input}
                    // value={email}
                    // onChangeText={setEmail}
                    keyboardType="email-address"
                    placeholder="Enter Doctor Mobile Number"
                />
                <View style={styles.input}
                >
                    <DatePickerInput
                        label="Date of Birth"
                        date={selectedDate}
                        setDate={setSelectedDate}
                    />
                </View>
            </View>
            <View style={{ padding: 40 }}>

                <ButtonLable
                    title="Add Doctor"
                    onPress={onLogin}
                    mode="contained"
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
    form: {
        padding: 16,
        marginTop: 20
    },
    input: {
        marginTop: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        marginTop: 16,
        paddingVertical: 4,
        fontSize: 16,
    }
});

export default AddDoctors;
