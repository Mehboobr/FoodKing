import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const offers = [
  {
    id: '1',
    image: 'https://cdn.sanity.io/images/kjfd81ul/prod_bk_us/ef6b18d1780bfbeaba1e94c4f2df64b2d8b40d32-2100x1050.png?w=1800&q=75&fit=max&auto=format',
  },
  {
    id: '2',
    image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
  },
  {
    id: '3',
    image: 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png',
  },
];

const categories = [
  { id: 1, label: 'Big Yummy', icon: '🍔' },
  { id: 2, label: 'Saver Combos', icon: '💰' },
  { id: 3, label: 'Protein Plus', icon: '🥩' },
  { id: 4, label: 'Group Sharing', icon: '👨‍👩‍👧‍👦' },
  { id: 5, label: 'Burgers & Wraps', icon: '🌯' },
  { id: 6, label: 'Fries & Sides', icon: '🍟' },
  { id: 7, label: 'Pizzas', icon: '🍕' },
  { id: 8, label: 'Pastas', icon: '🍝' },
  { id: 9, label: 'Beverages', icon: '🥤' },
  { id: 10, label: 'Desserts', icon: '🍨' },
  { id: 11, label: 'Snacks', icon: '🍿' },
  { id: 12, label: 'Salads', icon: '🥗' },
];

export default function HomeScreen() {
  const [selectedMode, setSelectedMode] = useState('DINE-IN');
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const startAutoSlide = () => {
    stopAutoSlide();
    timerRef.current = setInterval(() => {
      const nextSlide = (activeSlide + 1) % offers.length;
      scrollToSlide(nextSlide);
    }, 3000);
  };

  const stopAutoSlide = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const scrollToSlide = (index) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        x: width * index,
        animated: true,
      });
      setActiveSlide(index);
    }
  };

  const handleScroll = (event) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const viewSize = event.nativeEvent.layoutMeasurement;
    const newIndex = Math.round(contentOffset.x / viewSize.width);

    if (newIndex !== activeSlide) {
      setActiveSlide(newIndex);
      stopAutoSlide();
      startAutoSlide();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
          <View style={styles.modeSwitch}>
            <TouchableOpacity
              onPress={() => setSelectedMode('DELIVERY')}
              style={[
                styles.modeBtn,
                selectedMode === 'DELIVERY' && styles.modeActive,
              ]}
            >
              <Text
                style={[
                  styles.modeText,
                  selectedMode === 'DELIVERY' && styles.modeTextActive,
                ]}
              >
                DELIVERY
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSelectedMode('DINE-IN')}
              style={[
                styles.modeBtn,
                selectedMode === 'DINE-IN' && styles.modeActive,
              ]}
            >
              <Text
                style={[
                  styles.modeText,
                  selectedMode === 'DINE-IN' && styles.modeTextActive,
                ]}
              >
                DINE-IN/TAKEAWAY
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LOCATION SECTION */}
        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>DINE-IN AT:</Text>
          <TouchableOpacity style={styles.locationBox}>
            <Text style={styles.locationText}>Nakshatra Bibewadi, Pune</Text>
          </TouchableOpacity>
        </View>

        {/* OFFER SLIDER */}
        <View style={styles.sliderContainer}>
          <ScrollView
            horizontal
            ref={scrollRef}
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            onScroll={handleScroll}
            scrollEventThrottle={16}
            style={styles.offerSlider}
          >
            {offers.map((offer) => (
              <View key={offer.id} style={styles.slideWrapper}>
                <Image
                  source={{ uri: offer.image }}
                  style={styles.offerImage}
                  resizeMode="cover"
                />
              </View>
            ))}
          </ScrollView>

          {/* Pagination Dots */}
          <View style={styles.pagination}>
            {offers.map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => scrollToSlide(index)}
                style={[
                  styles.paginationDot,
                  index === activeSlide && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* OUR MENU SECTION */}
        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Our Menu</Text>

          <View style={styles.categoryGrid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryCard}
                activeOpacity={0.8}
              >
                <View style={styles.categoryIconBox}>
                  <Text style={styles.categoryIcon}>{cat.icon}</Text>
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* BOTTOM SPACING */}
        <View style={{ height: 80 }} />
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
    backgroundColor: '#5E2B20',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  menuButton: {
    padding: 4,
  },
  menuIcon: {
    fontSize: 22,
    color: '#fff',
  },
  modeSwitch: {
    flexDirection: 'row',
    backgroundColor: '#432016',
    borderRadius: 24,
    overflow: 'hidden',
  },
  modeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  modeActive: {
    backgroundColor: '#E98E23',
  },
  modeText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
  },
  modeTextActive: {
    fontFamily: 'Poppins-SemiBold',
  },
  locationRow: {
    backgroundColor: '#FFF1E0',
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationLabel: {
    color: '#5E2B20',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 13,
    marginRight: 8,
  },
  locationBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  locationText: {
    color: '#333',
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
  },
  sliderContainer: {
    marginTop: 8,
    position: 'relative',
    height: 180,
  },
  offerSlider: {
    flex: 1,
  },
  slideWrapper: {
    width: width,
    height: 180,
  },
  offerImage: {
    width: width,
    height: 180,
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    zIndex: 1,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#fff',
    width: 24,
  },
  menuSection: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  menuTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#2C1A10',
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '30%',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderRadius: 12,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIconBox: {
    backgroundColor: '#FFF1E0',
    borderRadius: 40,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryIcon: {
    fontSize: 28,
  },
  categoryLabel: {
    color: '#5E2B20',
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
  },
});
