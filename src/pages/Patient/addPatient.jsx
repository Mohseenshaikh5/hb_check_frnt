import React, { useState } from 'react';
import {
    Modal,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { FAB } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import InputLable from '../../components/inputs/inputs';

const AddPatientModal = ({ setModalVisible, modalVisible }) => {
    console.log("open Model11111")

    // const [modalVisible, setModalVisible] = useState(false);

    const [form, setForm] = useState({
        mobile: '',
        name: '',
        age: '',
        gender: '',
        email: '',
    });

    const handleChange = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    return (
        <View>
            {/* FAB to open modal */}


            {/* Modal */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.overlay}>
                    <View style={styles.modalContainer}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text style={styles.headerTitle}>New Patient</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Icon name="close" size={24} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        {/* Form Fields */}
                        <InputLable
                            style={styles.input}
                            placeholder="Mobile*"
                            keyboardType="phone-pad"
                            value={form.mobile}
                            onChangeText={(text) => handleChange('mobile', text)}
                        />
                        <InputLable
                            style={styles.input}
                            placeholder="Name*"
                            value={form.name}
                            onChangeText={(text) => handleChange('name', text)}
                        />
                        <View style={styles.row}>
                            <InputLable
                                style={[styles.input, { flex: 1, marginRight: 8 }]}
                                placeholder="Age"
                                keyboardType="numeric"
                                value={form.age}
                                onChangeText={(text) => handleChange('age', text)}
                            />
                            <InputLable
                                style={[styles.input, { flex: 1 }]}
                                placeholder="Gender*"
                                value={form.gender}
                                onChangeText={(text) => handleChange('gender', text)}
                            />
                        </View>
                        <InputLable
                            style={styles.input}
                            placeholder="Email"
                            keyboardType="email-address"
                            value={form.email}
                            onChangeText={(text) => handleChange('email', text)}
                        />

                        {/* Add Button */}
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() => {
                                console.log('Form submitted:', form);
                                setModalVisible(false);
                            }}
                        >
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default AddPatientModal;

const styles = StyleSheet.create({
    // fab: {
    //     position: 'absolute',
    //     right: 16,
    //     bottom: 16,
    //     backgroundColor: '#007bff',
    // },
    overlay: {
        flex: 1,
        backgroundColor: '#000000aa',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#007bff',
        padding: 12,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        marginHorizontal: -16,
        marginTop: -16,
    },
    headerTitle: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        marginTop: 16,
        paddingVertical: 4,
        fontSize: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    addButton: {
        backgroundColor: '#007bff',
        paddingVertical: 12,
        borderRadius: 6,
        marginTop: 24,
        alignItems: 'center',
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
