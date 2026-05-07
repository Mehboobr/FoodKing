import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';

export default function MenuCard({ item }) {
    return (
        <View style={styles.card}>
            <View style={styles.leftThumb}>
                <Text style={styles.thumbEmoji}>🍔</Text>
            </View>
            <View style={styles.info}>
                {/* small veg/nonveg marker (PNG) */}
                {item.category ? (
                    <Image source={item.category === 'veg' ? VegPng : NonVegPng} style={styles.categoryIcon} resizeMode="contain" />
                ) : null}
                <Text style={styles.title}>{item.title}</Text>
                {item.subtitle ? <Text style={styles.subtitle}>{item.subtitle}</Text> : null}
                <View style={styles.row}>
                    <Text style={styles.price}>{item.price ?? '₹199'}</Text>
                    <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
                        <Text style={styles.addText}>Add +</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginVertical: 10,
        marginRight: 16,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
        alignItems: 'center',
    },
    leftThumb: {
        width: 84,
        height: 84,
        borderRadius: 10,
        backgroundColor: '#FFF1E0',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    thumbEmoji: { fontSize: 32 },
    /* info defined once below (positioned relative for absolute marker) */
    title: {
        fontSize: 16,
        color: '#222',
        fontFamily: 'Speedee_A_Bd',
        paddingRight: 32, // Make space for category icon
        flex: 1,
    },
    subtitle: {
        color: '#9B8F88',
        marginTop: 6,
        fontFamily: 'Speedee_A_Lt',
        paddingRight: 32, // Match title padding
    },
    row: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginTop: 12,
        paddingRight: 32, // Match padding for price/add button
    },
    price: {
        color: '#222',
        fontFamily: 'Speedee_A_Bd',
    },
    addBtn: { 
        backgroundColor: '#F5A524', 
        paddingHorizontal: 16, 
        paddingVertical: 8, 
        borderRadius: 20 
    },
    addText: {
        color: '#fff',
        fontFamily: 'Speedee_A_Bd',
    },
    info: { 
        flex: 1, 
        position: 'relative',
        minHeight: 80, // Ensure consistent height
        paddingTop: 4, // Add some top padding
    },
    categoryIcon: { 
        position: 'absolute',
        right: 0,
        top: 4,
        width: 20,
        height: 20,
    },
});
