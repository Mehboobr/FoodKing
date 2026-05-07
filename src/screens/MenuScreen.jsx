import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Dimensions, Text, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';
import CategorySidebar from '../components/CategorySidebar';
import MenuCard from '../components/MenuCard';

const { width } = Dimensions.get('window');

// sample items include a simple category flag for veg/nonveg for demo filtering
const sample = Array.from({ length: 8 }).map((_, i) => ({
  id: String(i),
  title: `Big Yummy Chicken Meal (${i + 1})`,
  subtitle: 'Indulge in double the delight',
  price: `₹${425 + i * 10}`,
  // alternate veg/nonveg for demo
  category: i % 2 === 0 ? 'nonveg' : 'veg',
}));

export default function MenuScreen() {
  const [selected, setSelected] = useState('Big Yummy');
  const [filter, setFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'

  const filtered = filter === 'all' ? sample : sample.filter((s) => s.category === filter);

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.header}>Our Menu</Text>

      {/* Veg / Non-Veg toggle */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilter(filter === 'veg' ? 'all' : 'veg')}
          style={[styles.filterBtn, filter === 'veg' ? styles.filterBtnActive : null]}
        >
          <Image source={VegPng} style={styles.filterIcon} resizeMode="contain" />
          <Text style={[styles.filterLabel, filter === 'veg' ? styles.filterLabelActive : null]}>Veg</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilter(filter === 'nonveg' ? 'all' : 'nonveg')}
          style={[styles.filterBtn, filter === 'nonveg' ? styles.filterBtnActive : null]}
        >
          <Image source={NonVegPng} style={styles.filterIcon} resizeMode="contain" />
          <Text style={[styles.filterLabel, filter === 'nonveg' ? styles.filterLabelActive : null]}>Non-Veg</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <CategorySidebar selected={selected} onSelect={setSelected} />
        <View style={styles.listWrap}>
          <FlatList
            data={filtered}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => <MenuCard item={item} />}
            contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 120 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF7F0' },
  header: { 
    fontSize: 30, 
    paddingTop: 6, 
    paddingHorizontal: 16, 
    color: '#222',
    fontFamily: 'Speedee_A_Bd',
  },
  filterRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 10, alignItems: 'center' },
  filterBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, backgroundColor: 'transparent', marginRight: 8 },
  filterBtnActive: { backgroundColor: '#FFF1E0' },
  filterLabel: { 
    marginLeft: 8, 
    color: '#6B6B6B', 
    fontFamily: 'Speedee_A_Rg',
  },
  filterLabelActive: { 
    color: '#F5A524',
    fontFamily: 'Speedee_A_Bd',
  },
  filterIcon: { width: 18, height: 18 },
  body: { flex: 1, flexDirection: 'row', marginTop: 12 },
  listWrap: { flex: 1, paddingLeft: 8 },
});
