import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/global';

export default function AddBookScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');

    const API = "https://onlinebookwebservice.onrender.com";

    const addBook = () => {
        fetch(API + "/addbook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, author })
        })
            .then(() => navigation.goBack());
    };

    return (
        <View style={[styles.container, { justifyContent: 'flex-start' }]}>
            <Text style={styles.header}>Add Book</Text>

            <View style={{ flexDirection: 'column', flex: 0 }}>
                <TextInput
                    style={styles.input}
                    placeholder="Title"
                    onChangeText={setTitle}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Author"
                    onChangeText={setAuthor}
                />

                <TouchableOpacity style={styles.button} onPress={addBook}>
                    <Text style={styles.buttonText}>Save</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}