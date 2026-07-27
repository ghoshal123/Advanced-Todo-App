import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Customer Management</Text>
        <Text style={styles.subtitle}>
          Manage customer records easily
        </Text>

        {/* Get Customer List */}
        <TouchableOpacity
          style={[styles.card, styles.listCard]}
          onPress={() => navigation.navigate('CustomerList')}
        >
          <Text style={styles.cardTitle}>Get Customer List</Text>
          <Text style={styles.cardDesc}>
            View, search, and manage existing customers
          </Text>
        </TouchableOpacity>

        {/* Add Customer */}
        <TouchableOpacity
          style={[styles.card, styles.addCard]}
          onPress={() => navigation.navigate('AddCustomer')}
        >
          <Text style={styles.cardTitle}>Add Customer</Text>
          <Text style={styles.cardDesc}>
            Add new customer details securely
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F5F7FB',
    },
    content: {
      flex: 1,
      padding: 20,
      justifyContent: 'center',
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: '#111827',
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: '#6B7280',
      textAlign: 'center',
      marginBottom: 30,
    },
    card: {
      borderRadius: 16,
      padding: 22,
      marginBottom: 20,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    },
    listCard: {
      backgroundColor: '#EEF2FF',
    },
    addCard: {
      backgroundColor: '#4F46E5',
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 6,
      color: '#111827',
    },
    cardDesc: {
      fontSize: 14,
      color: '#374151',
    },
  });
  