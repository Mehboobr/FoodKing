import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Dimensions, Text, SafeAreaView, TouchableOpacity, Image } from 'react-native';
// Assuming you have these assets
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';
// Components
import CategorySidebar from '../components/CategorySidebar';
import MenuCard1 from '../components/MenuCard1';

const { width } = Dimensions.get('window');

// --- (MODIFIED) ---
// Updated sample data to include images and background prop
const sample = Array.from({ length: 8 }).map((_, i) => ({
  id: String(i),
  title: `Big Yummy Chicken Meal (${i + 1})`,
  subtitle: 'Indulge in double the delight',
  price: `₹${425 + i * 10}`,
  category: i % 2 === 0 ? 'nonveg' : 'veg',
  // Add image and bg props
  image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png', // Using placeholder
  hasImageBg: i % 2 === 0, // Alternate backgrounds for demo
}));
// --- (END MODIFIED) ---

export default function MenuScreen() {
  const [selected, setSelected] = useState('Big Yummy');
  const [filter, setFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'

  const filtered = filter === 'all' ? sample : sample.filter((s) => s.category === filter);

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.header}>Our Menu</Text>
      
      {/* --- (MODIFIED) --- */}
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
      {/* --- (END MODIFIED) --- */}

      <View style={styles.body}>
        <CategorySidebar selected={selected} onSelect={setSelected} />
        <View style={styles.listWrap}>
          <FlatList
            data={filtered}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => <MenuCard1 item={item} />}
            contentContainerStyle={{ paddingHorizontal: 1, paddingBottom: 120 }}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// --- (MODIFIED STYLES) ---
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF7F0' }, // Use SearchScreen background
  header: {
    fontSize: 30,
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 6, // Added padding
    color: '#222',
    fontFamily: 'Poppins-Bold', // Use Poppins
  },
  filterRow: { 
    flexDirection: 'row', 
    paddingHorizontal: 16, 
    marginTop: 10, 
    alignItems: 'center' 
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#EAEAEA', // Inactive tag style from SearchScreen
    marginRight: 10,
  },
  filterBtnActive: {
    backgroundColor: '#D9534F', // Active color (Red)
  },
  filterLabel: {
    marginLeft: 8,
    color: '#444', // Dark text for inactive
    fontFamily: 'Poppins-Medium', // Use Poppins
    fontSize: 14,
  },
  filterLabelActive: {
    color: '#FFFFFF', // White text for active
    fontFamily: 'Poppins-Bold', // Use Poppins
  },
  filterIcon: { width: 18, height: 18 },
  body: { flex: 1, flexDirection: 'row', marginTop: 12 },
  listWrap: { flex: 1, paddingLeft: 0 },
});
// --- (END MODIFIED STYLES) ---