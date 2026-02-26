import * as React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/home';
import Settings from '../screens/settings';


const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{ headerShown: false }}/>
      <Stack.Screen name="Settings" component={Settings} options={{headerTintColor: "blue"}} />
    </Stack.Navigator>
  );
}