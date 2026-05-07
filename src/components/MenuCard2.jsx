import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';

export default function MenuCard2({ item }) {
  return (
    <View style={styles.card}>
      {/* Product Image */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.image }} style={styles.itemImage} />
       {item.isNew && (
         <View style={styles.newBadge}>
           <Text style={styles.newText}>NEW</Text>
         </View>
       )}
      </View>

      {/* Info */}
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          {item.category && (
            <Image
              source={item.category === 'veg' ? VegPng : NonVegPng}
              style={styles.categoryIcon}
            />
          )}
        </View>
        {item.subtitle ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {item.subtitle}
          </Text>
        ) : null}

        <View style={styles.bottomRow}>
          <PriceDisplay price={item.price} oldPrice={item.oldPrice} />
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
            <Text style={styles.addText}>Add +</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// Update the price display in MenuCard2
const PriceDisplay = ({ price, oldPrice }) => (
  <View style={styles.priceContainer}>
    {oldPrice && (
      <Text style={styles.oldPrice}>${oldPrice}</Text>
    )}
    <Text style={styles.newPrice}>${price}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 12,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
     minHeight: 120, // Add minimum height to ensure card isn't too small
  },
  imageWrap: {
    width: 80,
    // height: 120,
    backgroundColor: '#4A0907',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  itemImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  newBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#FFC107',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  newText: {
    fontSize: 10,
    fontFamily: 'Poppins-Bold',
    color: '#000',
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Poppins-Bold',
    color: '#2C1A10',
    flex: 1,
    marginRight: 5,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#7C7C7C',
    marginTop: 4,
  },
  categoryIcon: {
    width: 18,
    height: 18,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  priceContainer: {
    flexDirection: 'column',
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    fontSize: 12,
    color: '#888',
    fontFamily: 'Poppins-Regular',
  },
  newPrice: {
    color: '#4A0907',
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
  },
  addBtn: {
    backgroundColor: '#E4331F',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  addText: {
    color: '#fff',
    fontFamily: 'Poppins-Bold',
    fontSize: 13,
  },
});
