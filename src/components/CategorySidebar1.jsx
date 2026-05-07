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

export default function CategorySidebar1({ onSelect, selected }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 8 }} // Add vertical padding
        renderItem={({ item }) => {
          const isActive = item.label === selected;
          return (
            <TouchableOpacity
              onPress={() => onSelect && onSelect(item.label)}
              activeOpacity={0.8} // Changed opacity
              style={[styles.item, isActive && styles.itemActive]}
            >
              <View style={[styles.thumb, isActive && styles.thumbActive]}>
                <Text style={[styles.thumbEmoji, isActive && styles.thumbEmojiActive]}>
                  {item.icon}
                </Text>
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

// --- (MODIFIED STYLES) ---
const styles = StyleSheet.create({
  container: {
    width: 96,
    backgroundColor: '#FFFFFF', // Changed to white
    // Removed border, added shadow for separation
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 5,
  },
  item: {
    alignItems: 'center',
    paddingVertical: 12, // Increased padding
    paddingHorizontal: 4,
    marginVertical: 4, // Added margin
    marginHorizontal: 8, // Added horizontal margin
    borderRadius: 12,
  },
  itemActive: {
    // Active state no longer needs a different background or shadow
    // The active state is now just the text and thumb color
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF1E0', // Inactive beige
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  thumbActive: {
    backgroundColor: '#E4331F', // Active red (matches "Add +")
  },
  thumbEmoji: {
    fontSize: 22,
    color: '#000', // Default emoji color
  },
  thumbEmojiActive: {
    color: '#FFFFFF', // White emoji on red background
  },
  label: {
    fontSize: 12,
    textAlign: 'center',
    color: '#6B6B6B', // Inactive grey
    fontFamily: 'Poppins-Regular',
    lineHeight: 16,
    paddingHorizontal: 4,
  },
  labelActive: {
    color: '#E4331F', // Active red
    fontFamily: 'Poppins-Bold', // Bolder for active state
  },
});