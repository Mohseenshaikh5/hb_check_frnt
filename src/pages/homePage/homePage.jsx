import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppBarHeder from '../../components/appBar/appBarHedar';
import ButtonLable from '../../components/button/button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LeoutCard from '../../components/card/card';
import { Icon, MD3Colors } from 'react-native-paper';
import CommanModel from '../../components/commanModel';

const HomeScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [open, setOpen] = useState(false)

    const buttonData = [
        { title: 'Add Doctor', icon: 'account-plus', onPress: () => { navigation.navigate("Add Doctors") } },
        { title: 'Doctor List', icon: 'account-multiple', onPress: () => { navigation.navigate("Doctors List") } },
        { title: 'History', icon: 'history', onPress: () => { } },
        { title: 'Check Update', icon: 'download', onPress: () => { } },
        { title: 'Logout', icon: 'logout', onPress: () => { setOpen(true) } },
    ];


    return (
        <>
            <View style={[styles.container,]}>
                {/* <AppBarHeder title="Biosense HbChek Demo" /> */}
                <Text style={styles.loginText}>Logged in as : SIDDHARTH SHARMA</Text>

                <View style={styles.buttonGrid}>
                    {buttonData.map((btn, index) => (
                        <View key={index} style={styles.buttonWrapper}>
                            <LeoutCard
                                onPress={btn.onPress}
                                children={
                                    <View style={styles.cardContent}>
                                        <Icon
                                            source={btn.icon}
                                            color="blue"
                                            size={35}
                                        />
                                        {/* < Text name=size={32} color="#333" /> */}
                                        <Text style={styles.cardText}>{btn.title}</Text>
                                    </View>
                                }
                            />
                        </View>
                    ))}
                </View>
            </View>
            <CommanModel
                open={open}
                setOpen={setOpen}
                title={"LogOut"}
                body={"Do You Want LogOut ?"}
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
        marginTop: 5,
        fontWeight: 'bold',
        textAlign: 'center',
        borderBottomWidth: 1,
        borderRadius: 100,
        borderBottomColor: 'blue', // or any color you like
    },
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        paddingTop: 16,
        marginTop: 20
    },
    buttonWrapper: {
        width: '50%',
        marginVertical: 10,



    },
    cardWrapper: {
        width: '40%',
        marginVertical: 10,
    },
    cardContent: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 100,
    },
    cardText: {
        marginTop: 12,
        fontWeight: 'bold',
        textAlign: "center",
        fontSize: 13
    },
});

export default HomeScreen;
