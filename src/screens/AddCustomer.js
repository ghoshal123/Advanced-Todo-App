import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { getCustomers, saveCustomers } from '../utils/storage';

const AddCustomer = ({ navigation, route }) => {
  const editCustomer = route?.params?.customer;

  const [form, setForm] = useState({
    id: editCustomer?.id || Date.now(),
    name: editCustomer?.name || '',
    mobile: editCustomer?.mobile || '',
    gender: editCustomer?.gender || '',
    email: editCustomer?.email || '',
    pan: editCustomer?.pan || '',
  });

  const onChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
    const customers = await getCustomers();

    if (editCustomer) {
      // UPDATE
      const updated = customers.map((item) =>
        item.id === form.id ? form : item
      );
      await saveCustomers(updated);
    } else {
      // ADD
      await saveCustomers([...customers, form]);
    }

    navigation.navigate('CustomerList');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {editCustomer ? 'Edit Customer' : 'Add Customer'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={form.name}
        onChangeText={(t) => onChange('name', t)}
      />

      <TextInput
        style={styles.input}
        placeholder="Mobile Number"
        keyboardType="number-pad"
        maxLength={10}
        value={form.mobile}
        onChangeText={(t) => onChange('mobile', t)}
      />

      <TextInput
        style={styles.input}
        placeholder="Gender"
        value={form.gender}
        onChangeText={(t) => onChange('gender', t)}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={form.email}
        onChangeText={(t) => onChange('email', t)}
      />

      <TextInput
        style={styles.input}
        placeholder="PAN"
        autoCapitalize="characters"
        maxLength={10}
        value={form.pan}
        onChangeText={(t) => onChange('pan', t.toUpperCase())}
      />

      <TouchableOpacity style={styles.submit} onPress={handleSubmit}>
        <Text style={styles.submitText}>
          {editCustomer ? 'Update' : 'Submit'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddCustomer;

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  submit: {
    backgroundColor: '#4F46E5',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
