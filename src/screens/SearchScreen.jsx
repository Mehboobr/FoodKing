// //by copilot
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';

export default function SearchScreen() {
  const [searchText, setSearchText] = useState('');

  const popularSearches = [
    { id: '1', label: 'Veg Whopper' },
    { id: '2', label: 'Chicken Whopper' },
  ];

  const menuItems = [
    {
      id: '1',
      title: 'Crispy Chicken Regular Meal',
      subtitle: 'Our best-selling burger with crispy...',
      price: '129',
      oldPrice: '247',
      calories: '690.2 kcal',
      category: 'nonveg',
      isNew: true,
      image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '2',
      title: 'Veg Whopper Deluxe',
      subtitle: 'Reg. Size glaze bun with 7 layers',
      price: '99',
      oldPrice: '136',
      calories: '',
      category: 'veg',
      image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    // Add more items as needed
  ];

  return (
    <View style={styles.container}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <TextInput 
          placeholder="Search here..." 
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <ScrollView style={styles.content}>
        {/* Popular Searches Section */}
        <Text style={styles.sectionTitle}>POPULAR SEARCHES</Text>
        <View style={styles.tagsContainer}>
          {popularSearches.map(item => (
            <TouchableOpacity key={item.id} style={styles.tagButton}>
              <Text style={styles.tagText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Menu Items */}
        <View style={styles.menuList}>
          {menuItems.map(item => (
            <View key={item.id} style={styles.menuCard}>
              <View style={styles.cardImageContainer}>
                {item.isNew && (
                  <View style={styles.newBadge}>
                    <Text style={styles.newBadgeText}>NEW</Text>
                  </View>
                )}
                <Image 
                  source={{ uri: item.image }} 
                  style={styles.itemImage}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.itemContent}>
                <View style={styles.titleRow}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Image 
                    source={item.category === 'veg' ? VegPng : NonVegPng}
                    style={styles.categoryIcon}
                  />
                </View>
                <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                {item.calories && (
                  <Text style={styles.calories}>{item.calories}</Text>
                )}
                <View style={styles.priceRow}>
                  <View style={styles.priceContainer}>
                    <Text style={styles.oldPrice}>₹{item.oldPrice}/-</Text>
                    <Text style={styles.price}>₹{item.price}/-</Text>
                  </View>
                  <TouchableOpacity style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add +</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#67231F',
  },
  backButton: {
    marginRight: 12,
  },
  backIcon: {
    color: '#fff',
    fontSize: 24,
    fontFamily: 'Roboto-Regular',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#222',
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  tagButton: {
    backgroundColor: '#EAEAEA',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontFamily: 'Poppins-Medium',
    color: '#444',
  },
  menuList: {
    gap: 16,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImageContainer: {
    position: 'relative',
    backgroundColor: '#4A0907',
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  newBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFC700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    zIndex: 1,
  },
  newBadgeText: {
    color: '#000',
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
  },
  itemImage: {
    width: '80%',
    height: '80%',
  },
  itemContent: {
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#222',
    flex: 1,
    marginRight: 8,
  },
  categoryIcon: {
    width: 20,
    height: 20,
  },
  itemSubtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginBottom: 4,
  },
  calories: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  oldPrice: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    textDecorationLine: 'line-through',
  },
  price: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: '#222',
  },
  addButton: {
    backgroundColor: '#E4331F',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
  },
});
  