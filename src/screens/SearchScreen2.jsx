//by chatgpt
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function SearchScreen2() {
  const navigation = useNavigation();
  const route = useRoute();
  const searchInputRef = useRef(null);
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
      price: '1.99', //dollars
      oldPrice: '2.47',
      calories: '690.2 Kcal',
      category: 'nonveg',
      image:
        'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '2',
      title: 'Veg Whopper Deluxe',
      subtitle: 'Reg. Size glaze bun with 7 layers ...',
      price: '0.99',
      oldPrice: '1.36',
      category: 'veg',
      isNew: true,
      image:
        'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '3',
      title: '2 Bk Veg Pizza Puff',
      subtitle: '',
      price: '0.69',
      oldPrice: '0.94',
      category: 'veg',
      image:
        'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
    {
      id: '4',
      title: 'Veg Whopper Deluxe Regular Meal',
      subtitle: 'Veg Whopper Deluxe Regular M...',
      price: '1.49',
      oldPrice: '3.09',
      calories: '787.1 Kcal',
      category: 'veg',
      image:
        'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
    },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.menuCard}>
      <View style={styles.imageContainer}>
        {item.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>NEW</Text>
          </View>
        )}
        <Image source={{ uri: item.image }} style={styles.itemImage} />
      </View>
      <View style={styles.detailsContainer}>
        <View style={styles.titleRow}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Image
            source={item.category === 'veg' ? VegPng : NonVegPng}
            style={styles.icon}
          />
        </View>
        {item.subtitle ? (
          <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
        ) : null}
        {item.calories ? (
          <Text style={styles.calories}>{item.calories}</Text>
        ) : null}
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.oldPrice}>${item.oldPrice}/-</Text>
            <Text style={styles.newPrice}>${item.price}/-</Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addText}>Add +</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  // Handle auto-focus
  useEffect(() => {
    if (route.params?.autoFocus && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <TextInput
          ref={searchInputRef}
          placeholder="Search here..."
          placeholderTextColor="#A38B85"
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>POPULAR SEARCHES</Text>
        <View style={styles.tagsContainer}>
          {popularSearches.map((tag) => (
            <TouchableOpacity key={tag.id} style={styles.tag}>
              <Text style={styles.tagText}>{tag.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={renderItem}
          contentContainerStyle={styles.flatListContainer}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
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
    backgroundColor: '#5E2B20',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backArrow: {
    fontSize: 22,
    color: '#fff',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C1A10',
    marginTop: 16,
    marginLeft: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 16,
    gap: 10,
  },
  tag: {
    backgroundColor: '#EAEAEA',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: '#4A3B35',
    fontWeight: '500',
  },
  flatListContainer: {
    paddingHorizontal: 10,
    paddingBottom: 80,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flex: 1,
    margin: 6,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    height: 140,
    backgroundColor: '#4A0907',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImage: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
  },
  newBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFC107',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  newBadgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: '700',
  },
  detailsContainer: {
    padding: 10,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2C1A10',
    flex: 1,
    marginRight: 4,
  },
  icon: {
    width: 16,
    height: 16,
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#7C7C7C',
    marginTop: 3,
  },
  calories: {
    fontSize: 11,
    color: '#7C7C7C',
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    fontSize: 12,
    color: '#888',
  },
  newPrice: {
    color: '#4A0907',
    fontWeight: '700',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#E4331F',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  addText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
});