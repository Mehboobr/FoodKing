//by gemini
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
// Make sure you have these images in your assets folder
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';


export default function SearchScreen1() {
  const [searchText, setSearchText] = useState('');

  const popularSearches = [
    { id: '1', label: 'Veg Whopper' },
    { id: '2', label: 'Chicken Whopper' },
  ];

  // --- (MODIFIED) ---
  // Updated menuItems array to match the screenshot
  const menuItems = [
    {
      id: '1',
      title: 'Crispy Chicken Regular Meal',
      subtitle: 'Our best-selling burger with crispy...',
      price: '129',
      oldPrice: '247',
      calories: '690.2 Kcal',
      category: 'nonveg',
      isNew: false, // "Crispy Chicken" is not marked "NEW" in the screenshot
      hasImageBg: false, // For the dark background
      image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '2',
      title: 'Veg Whopper Deluxe',
      subtitle: 'Reg. Size glaze bun with 7 layers...',
      price: '99',
      oldPrice: '136',
      calories: '', // No calories shown in the screenshot
      category: 'veg',
      isNew: true, // This item is "NEW"
      hasImageBg: false, // For the white background
        image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '3',
      title: '2 Bk Veg Pizza Puff',
      subtitle: '', // No subtitle in screenshot
      price: '69',
      oldPrice: '94',
      calories: '',
      category: 'veg',
      isNew: true, // This item is "NEW"
      hasImageBg: false, // For the white background
      image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '4',
      title: 'Veg Whopper Deluxe Regular...',
      subtitle: 'Veg Whopper Deluxe Regular M...',
      price: '149',
      oldPrice: '309',
      calories: '787.1 Kcal',
      category: 'veg',
      isNew: false,
      hasImageBg: false, // For the dark background
      image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
  ];
  // --- (END MODIFIED) ---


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

        {/* --- (MODIFIED) --- */}
        {/* Changed from <View> to <ScrollView> or <FlatList> for grid */}
        {/* Using simple row wrap for grid */}
        <View style={styles.menuList}>
          {menuItems.map(item => (
            <View key={item.id} style={styles.menuCard}>
              <View 
                style={[
                  styles.cardImageContainer,
                  // Apply background color conditionally
                  { backgroundColor: item.hasImageBg ? '#4A0907' : '#fff' }
                ]}
              >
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
                {/* Moved icon to be absolutely positioned */}
                <Image
                  source={item.category === 'veg' ? VegPng : NonVegPng}
                  style={styles.categoryIcon}
                />
                
                {/* Removed the extra 'titleRow' View */}
                <Text style={styles.itemTitle}>{item.title}</Text>
                
                {item.subtitle ? (
                  <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                ) : null}
                
                {item.calories ? (
                  <Text style={styles.calories}>{item.calories}</Text>
                ) : null}

                <View style={styles.priceRow}>
                  {/* Prices are now stacked vertically */}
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
        {/* --- (END MODIFIED) --- */}

      </ScrollView>
    </View>
  );
}

// --- (MODIFIED STYLES) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#FFFFFF', // Changed to white
    backgroundColor: '#FFF7F0', // <-- Changed back to light beige/off-white
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF', // Changed to white
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0', // Added subtle separator
  },
  backButton: {
    marginRight: 12,
  },
  backIcon: {
    color: '#333', // Changed to dark color
    fontSize: 24,
    fontFamily: 'Roboto-Regular',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Light grey background
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10, // Adjusted padding
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    borderWidth: 0, // Remove border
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
  // --- Grid Layout ---
  menuList: {
    flexDirection: 'row', // Arrange items in a row
    flexWrap: 'wrap', // Allow items to wrap to the next line
    justifyContent: 'space-between', // Add space between columns
  },
  menuCard: {
    width: '48%', // Key for 2-column grid (100% / 2 columns) - gap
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
  // --- Card Styles ---
  cardImageContainer: {
    position: 'relative',
    // backgroundColor removed, will be applied conditionally
    height: 160, // Slightly reduced height
    justifyContent: 'center',
    alignItems: 'center',
  },
  newBadge: {
    position: 'absolute',
    top: 12,
    left: 12, // Changed to left to match screenshot
    backgroundColor: '#FFC700', // This is for the pizza puff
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
    width: '90%', // Adjusted
    height: 110, // Adjusted
  },
  itemContent: {
    padding: 16,
    position: 'relative', // Needed for absolute icon positioning
  },
  // --- Icon_Style (MODIFIED) ---
  categoryIcon: {
    width: 18,
    height: 18,
    position: 'absolute', // Positioned at top right of content
    top: 16,
    right: 16,
  },
  itemTitle: {
    fontSize: 16, // Slightly smaller
    fontFamily: 'Poppins-Bold',
    color: '#222',
    marginBottom: 8,
    paddingRight: 25, // Add padding to not overlap with icon
  },
  itemSubtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginBottom: 4,
    minHeight: 20, // Give space even if empty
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
    alignItems: 'flex-end', // Align button to bottom
    marginTop: 8,
  },
  // --- Price Container (MODIFIED) ---
  priceContainer: {
    flexDirection: 'column', // Stacked vertically
    alignItems: 'flex-start', // Align left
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
    backgroundColor: '#D9534F', // A red closer to the screenshot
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