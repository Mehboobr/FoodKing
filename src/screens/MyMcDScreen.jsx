import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import DeviceInfo from 'react-native-device-info';

export default function MyMcDScreen() {
  const [deviceName, setDeviceName] = useState(null);

  useEffect(() => {
    DeviceInfo.getDeviceName()
      .then((name) => setDeviceName(name))
      .catch(() => {});
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MyMcD</Text>
      <Text style={styles.subtitle}>Account, orders and preferences</Text>
      <View style={styles.card}>
        <Text style={{ fontWeight: '700' }}>Device</Text>
        <Text style={{ color: '#6B6B6B', marginTop: 6 }}>{deviceName ?? 'Unknown device'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFF7F0' },
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { color: '#8E8E93', marginVertical: 8 },
  card: { marginTop: 18, backgroundColor: '#fff', padding: 12, borderRadius: 10 },
});
