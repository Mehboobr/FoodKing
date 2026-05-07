import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';
import CategorySidebar from '../components/CategorySidebar';
import MenuCard2 from '../components/MenuCard2';
import { menuItems } from '../data/menuItems';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

export default function MenuScreen2() {
  const navigation = useNavigation();
  const [selected, setSelected] = useState('Big Yummy');
  const [filter, setFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'

  // Function to get all items in correct order
  const getAllItems = () => {
    return Object.keys(menuItems).reduce((acc, category) => {
      return [...acc, ...menuItems[category]];
    }, []);
  };

  // Get items based on selected category and veg/nonveg filter
  const getFilteredItems = () => {
    let items = selected ? menuItems[selected] : getAllItems();

    if (!items) return [];

    // Apply veg/nonveg filter
    if (filter !== 'all') {
      items = items.filter((item) => item.category === filter);
    }

    return items;
  };

  const filteredItems = getFilteredItems();

  const handleSearchPress = () => {
    navigation.navigate('Search', { autoFocus: true });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuIconBox}>
          <Icon name="menu" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Our Menu</Text>
        <TouchableOpacity
          style={styles.searchIconBox}
          onPress={handleSearchPress}
        >
          <Icon name="magnify" size={24} color="#F5A524" />
        </TouchableOpacity>
      </View>

      {/* Filter Row */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilter(filter === 'veg' ? 'all' : 'veg')}
          style={[
            styles.filterBtn,
            filter === 'veg' ? styles.filterBtnActive : null,
          ]}
        >
          <Image source={VegPng} style={styles.filterIcon} resizeMode="contain" />
          <Text
            style={[
              styles.filterLabel,
              filter === 'veg' ? styles.filterLabelActive : null,
            ]}
          >
            Veg
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilter(filter === 'nonveg' ? 'all' : 'nonveg')}
          style={[
            styles.filterBtn,
            filter === 'nonveg' ? styles.filterBtnActive : null,
          ]}
        >
          <Image
            source={NonVegPng}
            style={styles.filterIcon}
            resizeMode="contain"
          />
          <Text
            style={[
              styles.filterLabel,
              filter === 'nonveg' ? styles.filterLabelActive : null,
            ]}
          >
            Non-Veg
          </Text>
        </TouchableOpacity>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <CategorySidebar selected={selected} onSelect={setSelected} />
        <View style={styles.listWrap}>
          <FlatList
            data={filteredItems}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => <MenuCard2 item={item} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 140 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF7F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5E2B20',
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  menuIconBox: {
    padding: 8,
  },
  searchIconBox: {
    padding: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'Poppins-Bold',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 10,
    alignItems: 'center',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: 'transparent',
    marginRight: 8,
  },
  filterBtnActive: {
    backgroundColor: '#FFF1E0',
  },
  filterLabel: {
    marginLeft: 8,
    color: '#6B6B6B',
    fontFamily: 'Poppins-Regular',
  },
  filterLabelActive: {
    color: '#E4331F',
    fontFamily: 'Poppins-SemiBold',
  },
  filterIcon: {
    width: 18,
    height: 18,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 12,
  },
  listWrap: {
    flex: 1,
    // paddingLeft: 8,
  },
});
