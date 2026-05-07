import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// Assuming you have these assets
import VegPng from '../../assets/images/veg.png';
import NonVegPng from '../../assets/images/nonveg.png';

export default function MenuCard1({ item }) {
    return (
        <View style={styles.card}>
            <View style={[
                styles.imageContainer,
                { backgroundColor: item.hasImageBg ? '#4A0907' : '#fff' }
            ]}>
                <Image 
                    source={{ uri: item.image }} 
                    style={styles.itemImage}
                    resizeMode="contain"
                />
            </View>

            <View style={styles.info}>
                {item.category ? (
                    <Image source={item.category === 'veg' ? VegPng : NonVegPng} style={styles.categoryIcon} resizeMode="contain" />
                ) : null}
                
                {/* These will now wrap more effectively on small screens */}
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                
                {item.subtitle ? <Text style={styles.subtitle} numberOfLines={2}>{item.subtitle}</Text> : null}
                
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

// --- (MODIFIED STYLES) ---
const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16, 
        padding: 10,
        marginVertical: 8, 
        marginHorizontal: 3,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOpacity: 0.1, 
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3, 
        alignItems: 'center',
    },
    imageContainer: {
        width: 70, // (MODIFIED) Reduced from 90 to give text more space
        height: 70, // (MODIFIED) Reduced from 90
        borderRadius: 12, 
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        overflow: 'hidden', 
    },
    itemImage: {
        width: '90%',
        height: '90%',
    },
    info: { 
        flex: 1, 
        position: 'relative',
        minHeight: 80, // (MODIFIED) Matched new image height
        justifyContent: 'space-between', 
    },
    title: {
        fontSize: 14, // (MODIFIED) Reduced from 16
        color: '#222',
        fontFamily: 'Poppins-Bold', 
        paddingRight: 25, 
    },
    subtitle: {
        fontSize: 13, // (MODIFIED) Reduced from 14
        color: '#666', 
        marginTop: 4,
        fontFamily: 'Poppins-Regular', 
        paddingRight: 25, 
    },
    row: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginTop: 10, 
    },
    price: {
        fontSize: 16,
        color: '#222',
        fontFamily: 'Poppins-Bold', 
    },
    addBtn: { 
        backgroundColor: '#D9534F', 
        paddingHorizontal: 20, 
        paddingVertical: 8, 
        borderRadius: 20 
    },
    addText: {
        color: '#fff',
        fontFamily: 'Poppins-Bold', 
        fontSize: 14, 
    },
    categoryIcon: { 
        position: 'absolute',
        right: 0,
        top: 0, 
        width: 18, 
        height: 18, 
    },
});