import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

export default function CreatePostScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const bodyInputRef = useRef(null);

    async function handleSubmit() {
        if (!title.trim() || !body.trim()) {
            setErrorMessage('Please fill in both title and body.');
            setSuccessMessage('');
            return;
        }

        setLoading(true);
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title.trim(),
                    body: body.trim(),
                    userId: 1,
                }),
            });

            if (!response.ok) {
                setErrorMessage('Failed to create post. Please try again.');
                return;
            }

            const newPost = await response.json();
            setSuccessMessage(`Post created! (ID: ${newPost.id})`);
            setTitle('');
            setBody('');

            // Navigate back to list after short delay
            setTimeout(() => {
                navigation.goBack();
            }, 500);
        } catch (err) {
            setErrorMessage('Network error. Check your connection.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter post title..."
                    placeholderTextColor="#aaa"
                    value={title}
                    onChangeText={setTitle}
                    returnKeyType="next"
                    onSubmitEditing={() => bodyInputRef.current?.focus()}
                    blurOnSubmit={false}
                />

                <Text style={styles.label}>Body</Text>
                <TextInput
                    ref={bodyInputRef}
                    style={[styles.input, styles.textArea]}
                    placeholder="Write your post content..."
                    placeholderTextColor="#aaa"
                    value={body}
                    onChangeText={setBody}
                    multiline
                    numberOfLines={6}
                    textAlignVertical="top"
                    returnKeyType="done"
                />

                {successMessage !== '' && (
                    <Text style={styles.successText}>{successMessage}</Text>
                )}
                {errorMessage !== '' && (
                    <Text style={styles.errorText}>{errorMessage}</Text>
                )}

                <TouchableOpacity
                    style={[styles.submitButton, loading && styles.submitButtonDisabled]}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitButtonText}>Submit Post</Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 6,
        marginTop: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        color: '#1a1a1a',
        backgroundColor: '#fafafa',
    },
    textArea: {
        height: 120,
        paddingTop: 10,
    },
    submitButton: {
        backgroundColor: '#2196F3',
        borderRadius: 6,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 28,
    },
    submitButtonDisabled: {
        opacity: 0.6,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    successText: {
        color: '#2e7d32',
        fontSize: 14,
        marginTop: 12,
        textAlign: 'center',
    },
    errorText: {
        color: '#d32f2f',
        fontSize: 14,
        marginTop: 12,
        textAlign: 'center',
    },
});