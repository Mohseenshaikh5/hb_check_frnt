import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import InputLable from '../../components/inputs/inputs';
import { useState } from 'react';
import LeoutCard from '../../components/card/card';
import ButtonLable from '../../components/button/button';
import AppBarHeder from '../../components/appBar/appBarHedar';

const LoginPage = ({ navigation }) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    console.log("email>>", email)

    const onLogin = () => {
        navigation.navigate('Home')
        console.log("login User", email, password)

    }

    return (
        <>

            {/* Your screen content here */}


            <View style={styles.container}>


                <View style={{ flex: 1, justifyContent: 'center' }}>


                    <LeoutCard
                    >
                        <View>
                            <Text style={styles.text}> Biosense HbCheck Demo </Text>
                        </View>
                        <View>
                            <InputLable
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                placeholder="Enter Employee Id"


                            />
                            <InputLable
                                value={password}
                                onChangeText={setPassword}
                                keyboardType="password"
                                placeholder="Enter PassWord"
                                style={styles.input}

                            />
                        </View>
                        <View style={{ padding: 20 }}>
                            <ButtonLable
                                title="Login"
                                onPress={onLogin}
                                mode="contained"
                            />
                        </View>

                    </LeoutCard>
                </View>
            </View >
        </>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10
    },
    text: {
        fontSize: 20,
        textAlign: "center",
        marginTop: 20,
        marginBottom: 20,
        color: "blue",
        fontWeight: "bold",
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        marginTop: 16,
        paddingVertical: 4,
        fontSize: 16,
    },

});

export default LoginPage;
