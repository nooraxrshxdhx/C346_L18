import React, { useState, useEffect } from 'react';
import {
    FlatList,
    StatusBar,
    Text,
    TextInput,
    View,
    SafeAreaView,
    StyleSheet,
} from 'react-native';

const App = () => {
    const [myData, setMyData] = useState([]);
    const [originalData, setOriginalData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const myurl = 'https://onlinebookwebservice.onrender.com/allbooks';

        fetch(myurl)
            .then((response) => response.json())
            .then((myJson) => {
                const cleanData = myJson.filter(
                    (item) => item.title && item.author
                );
                setMyData(cleanData);
                setOriginalData(cleanData);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Fetch error:', error);
                setLoading(false);
            });
    }, []);

    const FilterData = (text) => {
        const filtered = originalData.filter(
            (item) =>
                item.title.toLowerCase().includes(text.toLowerCase()) ||
                item.author.toLowerCase().includes(text.toLowerCase())
        );
        setMyData(text ? filtered : originalData);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.author}>{item.author}</Text>
        </View>
    );


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <StatusBar />
            <View style={styles.container}>
                <Text style={styles.header}>📚 Library</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search by title or author..."
                    onChangeText={FilterData}
                />
                {myData.length === 0 ? (
                    <Text style={styles.noResults}>No books found.</Text>
                ) : (
                    <FlatList
                        data={myData}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => index.toString()}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#fdf6e3',
        flex: 1,
    },
    header: {
        fontSize: 24,
        fontFamily: 'Georgia',
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#5c4033',
    },
    searchInput: {
        borderWidth: 1,
        borderColor: '#d2b48c',
        borderRadius: 8,
        padding: 10,
        marginBottom: 16,
        backgroundColor: '#f5f5dc',
        fontFamily: 'Georgia',
    },
    card: {
        backgroundColor: '#fffaf0',
        borderWidth: 1,
        borderColor: '#d2b48c',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    title: {
        fontSize: 18,
        fontFamily: 'Georgia',
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#4b2e2e',
    },
    author: {
        fontSize: 16,
        fontFamily: 'Georgia',
        color: '#5c4033',
    },
    noResults: {
        textAlign: 'center',
        marginTop: 20,
        fontFamily: 'Georgia',
        fontSize: 16,
        color: '#8b4513',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fdf6e3',
        padding: 20,
    },
    quote: {
        fontFamily: 'Georgia',
        fontSize: 16,
        marginBottom: 20,
        color: '#5c4033',
        textAlign: 'center',
    },
});

export default App;