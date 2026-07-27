import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddCustomer from '../screens/AddCustomer';
import HomeScreen from '../screens/HomeScreen';
import CustomerList from '../screens/CustomerLists';



const Stack = createNativeStackNavigator();

const ScreenNavigation = () => {
  return (

    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={() => ({
          title: 'Home',
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: '700',
            color: '#111827',
          },
          headerTitleAlign: 'center',
          headerShadowVisible: true,
        })}
      />
      <Stack.Screen
        name="AddCustomer"
        component={AddCustomer}
        options={() => ({
          title: 'Add Customer',
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: '700',
            color: '#111827',
          },
          headerTitleAlign: 'center',
          headerShadowVisible: true,
        })}
      />
      <Stack.Screen
        name="CustomerList"
        component={CustomerList}
        options={() => ({
          title: 'Customer List',
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: '700',
            color: '#111827',
          },
          headerTitleAlign: 'center',
          headerShadowVisible: true,
        })}
      />


    </Stack.Navigator>
  );
};

export default ScreenNavigation;
