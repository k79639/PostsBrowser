import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function PostDetailScreen({ route, navigation }) {
    const { post } = route.params;

    useEffect(() => {
        navigation.setOptions({ title: `Post #${post.id}` });
    }, [navigation, post.id]);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.body}>{post.body}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 16,
        lineHeight: 28,
    },
    body: {
        fontSize: 15,
        color: '#444',
        lineHeight: 24,
    },
});