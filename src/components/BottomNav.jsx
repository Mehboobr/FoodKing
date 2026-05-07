import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function BottomNav({ active, onChange }) {
  return (
    <View style={styles.container}>
      <NavButton
        label="Home"
        icon="home-outline"
        active={active === 'Home'}
        onPress={() => onChange('Home')}
      />
      <NavButton
        label="Menu"
        icon="silverware-variant"
        active={active === 'Menu'}
        onPress={() => onChange('Menu')}
      />
      <NavButton
        label="Search"
        icon="magnify"
        active={active === 'Search'}
        onPress={() => onChange('Search')}
      />
      <NavButton
        label="MyMcD"
        icon="menu"
        active={active === 'MyMcD'}
        onPress={() => onChange('MyMcD')}
      />
    </View>
  );
}

function NavButton({ label, icon, active, onPress }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} activeOpacity={0.8}>
      <Icon name={icon} size={26} color={active ? '#F5A524' : '#8E8E93'} />
      <Text style={[styles.label, active ? styles.labelActive : undefined]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 72,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  btn: { alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 11, color: '#8E8E93', marginTop: 4 },
  labelActive: { color: '#F5A524', fontWeight: '600' },
});
