import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getCustomers, saveCustomers } from '../utils/storage';

const PAGE_SIZE = 2;

const CustomerList = ({ navigation }) => {
  const [allCustomers, setAllCustomers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('ASC');
  const [page, setPage] = useState(1);

  const debounceRef = useRef(null);

  /* ---------------- LOAD DATA ---------------- */
  const loadCustomers = async () => {
    const data = await getCustomers();
    setAllCustomers(data);
    setCustomers(data);
    setDisplayed(data.slice(0, PAGE_SIZE));
    setPage(1);
  };

  useFocusEffect(
    useCallback(() => {
      loadCustomers();
    }, [])
  );

  /* ---------------- SEARCH (DEBOUNCE) ---------------- */
  const handleSearch = (text) => {
    setSearch(text);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      if (!text.trim()) {
        setCustomers(allCustomers);
        setDisplayed(allCustomers.slice(0, PAGE_SIZE));
        setPage(1);
        return;
      }

      const filtered = allCustomers.filter(
        (item) =>
          item.name.toLowerCase().includes(text.toLowerCase()) ||
          item.mobile.includes(text)
      );

      setCustomers(filtered);
      setDisplayed(filtered.slice(0, PAGE_SIZE));
      setPage(1);
    }, 300);
  };

  /* ---------------- SORT ---------------- */
  const handleSort = () => {
    const sorted = [...customers].sort((a, b) =>
      sortOrder === 'ASC'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

    setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    setCustomers(sorted);
    setDisplayed(sorted.slice(0, PAGE_SIZE));
    setPage(1);
  };

  /* ---------------- PAGINATION ---------------- */
  const loadMore = () => {
    if (displayed.length >= customers.length) return;

    const nextPage = page + 1;
    const nextData = customers.slice(0, nextPage * PAGE_SIZE);

    setDisplayed(nextData);
    setPage(nextPage);
  };

  /* ---------------- DELETE ---------------- */
  const deleteCustomer = (id) => {
    Alert.alert(
      'Delete Customer',
      'Are you sure you want to delete this customer?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updated = allCustomers.filter((c) => c.id !== id);
            await saveCustomers(updated);
            setAllCustomers(updated);
            setCustomers(updated);
            setDisplayed(updated.slice(0, PAGE_SIZE));
            setPage(1);
          },
        },
      ]
    );
  };

  /* ---------------- RENDER ITEM ---------------- */
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>📞 {item.mobile}</Text>
        <Text style={styles.text}>👤 {item.gender}</Text>
        <Text style={styles.text}>📧 {item.email}</Text>
        <Text style={styles.text}>🆔 {item.pan}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() =>
            navigation.navigate('AddCustomer', { customer: item })
          }
        >
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteCustomer(item.id)}
        >
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  /* ---------------- UI ---------------- */
  return (
    <View style={{ flex: 1 }}>
      {/* SEARCH + SORT */}
      <View style={styles.topBar}>
        <TextInput
          placeholder="Search by Name or Mobile"
          value={search}
          onChangeText={handleSearch}
          style={styles.searchInput}
        />

        <TouchableOpacity style={styles.sortBtn} onPress={handleSort}>
          <Text style={styles.sortText}>
            {sortOrder === 'ASC' ? 'A-Z' : 'Z-A'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={displayed}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={styles.empty}>No customers found</Text>
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
      />
    </View>
  );
};

export default CustomerList;

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sortBtn: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  sortText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
  },
  details: {
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    color: '#111827',
  },
  text: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 2,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 12,
  },
  editBtn: {
    flex: 1,
    backgroundColor: '#16A34A',
    paddingVertical: 12,
    borderRadius: 10,
    marginRight: 10,
    alignItems: 'center',
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  empty: {
    textAlign: 'center',
    marginTop: 80,
    fontSize: 16,
    color: '#9CA3AF',
  },
});