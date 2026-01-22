import React, { useState, useEffect } from 'react';
import { FlatList, Text, TextInput, View, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../styles/global';

export default function HomeScreen({ navigation }) {
    const [myData, setMyData] = useState([]);
    const [originalData, setOriginalData] = useState([]);

    const API = "https://onlinebookwebservice.onrender.com";

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            fetch(API + "/allbooks")
                .then(res => res.json())
                .then(json => {
                    const clean = json.filter(item => item.title && item.author);
                    setMyData(clean);
                    setOriginalData(clean);
                });
        });

        return unsubscribe;
    }, [navigation]);

    const FilterData = (text) => {
        const filtered = originalData.filter(
            item =>
                item.title.toLowerCase().includes(text.toLowerCase()) ||
                item.author.toLowerCase().includes(text.toLowerCase())
        );
        setMyData(text ? filtered : originalData);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flex: 0 }}>
                <Text style={styles.header}>Welcome to my Library</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Search by title or author..."
                    onChangeText={FilterData}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('AddBook')}
                >
                    <Text style={styles.buttonText}>Add New Book</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1 }}>
                <FlatList
                    data={myData}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('UpdateDelete', { book: item })}
                            style={styles.card}
                        >
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.author}>{item.author}</Text>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </SafeAreaView>
    );
}