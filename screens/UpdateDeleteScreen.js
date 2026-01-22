import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/global';

export default function UpdateDeleteScreen({ route, navigation }) {
    const { book } = route.params;

    const [title, setTitle] = useState(book.title);
    const [author, setAuthor] = useState(book.author);

    const API = "https://onlinebookwebservice.onrender.com";

    const updateBook = () => {
        fetch(API + "/updatebook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: book.id, title, author })
        })
            .then(() => navigation.goBack());
    };

    const deleteBook = () => {
        fetch(API + "/deletebook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: book.id })
        })
            .then(() => navigation.goBack());
    };

    return (
        <View style={[styles.container, { justifyContent: 'flex-start' }]}>
            <Text style={styles.header}>Edit Book</Text>

            <View style={{ flexDirection: 'column', flex: 0 }}>
                <TextInput
                    style={styles.input}
                    value={title}
                    onChangeText={setTitle}
                />

                <TextInput
                    style={styles.input}
                    value={author}
                    onChangeText={setAuthor}
                />

                <TouchableOpacity style={styles.button} onPress={updateBook}>
                    <Text style={styles.buttonText}>Update</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: '#8b4513' }]}
                    onPress={deleteBook}
                >
                    <Text style={[styles.buttonText, { color: 'white' }]}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}