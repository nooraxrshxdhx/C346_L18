import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fdf6e3',
    },

    header: {
        fontSize: 24,
        fontFamily: 'Georgia',
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#5c4033',
    },

    input: {
        borderWidth: 1,
        borderColor: '#d2b48c',
        borderRadius: 8,
        padding: 10,
        marginBottom: 16,
        backgroundColor: '#f5f5dc',
        fontFamily: 'Georgia',
    },

    button: {
        backgroundColor: '#d2b48c',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonText: {
        color: '#4b2e2e',
        fontFamily: 'Georgia',
        fontWeight: 'bold',
        textAlign: 'center',
    },

    card: {
        backgroundColor: '#fffaf0',
        borderWidth: 1,
        borderColor: '#d2b48c',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,

        // flexbox-friendly shadow
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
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

    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});