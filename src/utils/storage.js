import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'CUSTOMERS';

export const saveCustomers = async (customers) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
};

export const getCustomers = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};


