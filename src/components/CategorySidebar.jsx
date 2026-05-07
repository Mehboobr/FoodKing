import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';

const categories = [
  { id: 1, label: 'Big Yummy', icon: '🍔' },
  { id: 2, label: 'Saver Combos', icon: '💰' },
  { id: 3, label: 'Protein Plus', icon: '🥩' },
  { id: 4, label: 'Group Sharing', icon: '👨‍👩‍👧‍👦' },
  { id: 5, label: 'Burgers & Wraps', icon: '🌯' },
  { id: 6, label: 'Fries & Sides', icon: '🍟' },
  { id: 7, label: 'Pizzas', icon: '🍕' },
  { id: 8, label: 'Pastas', icon: '🍝' },
  { id: 9, label: 'Burgers', icon: '🍔' },
  { id: 10, label: 'Wraps', icon: '🌯' },
  { id: 11, label: 'Beverages', icon: '🥤' },
  { id: 12, label: 'Desserts', icon: '🍨' },
  { id: 13, label: 'Snacks', icon: '🍿' },
  { id: 14, label: 'Salads', icon: '🥗' },
];

export default function CategorySidebar({ onSelect, selected }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isActive = item.label === selected;
          return (
            <TouchableOpacity
              onPress={() => onSelect && onSelect(item.label)}
              activeOpacity={0.9}
              style={[styles.item, isActive && styles.itemActive]}
            >
              <View style={[styles.thumb, isActive && styles.thumbActive]}>
                <Text style={styles.thumbEmoji}>{item.icon}</Text>
              </View>
              <Text
                style={[styles.label, isActive && styles.labelActive]}
                numberOfLines={2}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 96,
    backgroundColor: '#FFF7F0',
    // paddingVertical: 8,
    borderRightWidth: 1,
    borderRightColor: '#E6DDD6',
  },
  item: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 12,
    marginVertical: 2,
  },
  itemActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#E4331F', // highlight color same as “Add +”
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF1E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  thumbActive: {
    backgroundColor: '#FFE3D6',
  },
  thumbEmoji: {
    fontSize: 22,
  },
  label: {
    fontSize: 12,
    textAlign: 'center',
    color: '#6B6B6B',
    fontFamily: 'Poppins-Regular',
    lineHeight: 16,
    paddingHorizontal: 4,
  },
  labelActive: {
    color: '#E4331F',
    fontFamily: 'Poppins-SemiBold',
  },
});
