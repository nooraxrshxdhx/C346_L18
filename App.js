import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import AddBookScreen from './screens/AddBookScreen';
import UpdateDeleteScreen from './screens/UpdateDeleteScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: '#fdf6e3' },
                    headerTitleStyle: {
                        fontFamily: 'Georgia',
                        color: '#5c4033',
                        fontWeight: 'bold',
                    },
                }}
            >
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="AddBook" component={AddBookScreen} />
                <Stack.Screen name="UpdateDelete" component={UpdateDeleteScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}