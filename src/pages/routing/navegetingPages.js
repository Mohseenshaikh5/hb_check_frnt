import * as React from 'react';
import { enableScreens } from 'react-native-screens';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../homePage/homePage';
import AddDoctors from '../doctors/addDoctors';
import LoginPage from '../AuthLogin/login';
import DoctorList from '../doctors/doctorList';
import PatientList from '../Patient/PatientList';

const Stack = createNativeStackNavigator();

export default function NavigationPages() {

    enableScreens()


    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen name="Login"
                    component={LoginPage}
                    options={{ headerShown: false }}
                />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Add Doctors" component={AddDoctors} />
                <Stack.Screen name="Doctors List" component={DoctorList} />
                <Stack.Screen name="Patient List" component={PatientList} />


            </Stack.Navigator>
        </NavigationContainer>
    );
}
