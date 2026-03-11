import { TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PostsListScreen from './screens/PostsListScreen';
import PostDetailScreen from './screens/PostDetailScreen';
import CreatePostScreen from './screens/CreatePostScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#2196F3',
          headerTitleStyle: { fontWeight: '700', color: '#1a1a1a' },
        }}
      >
        <Stack.Screen
          name="PostsList"
          component={PostsListScreen}
          options={({ navigation }) => ({
            title: 'Posts',
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate('CreatePost')}>
                <Text style={{ color: '#2196F3', fontSize: 28, marginRight: 4 }}>+</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen
          name="PostDetail"
          component={PostDetailScreen}
          options={{ title: 'Post' }}
        />
        <Stack.Screen
          name="CreatePost"
          component={CreatePostScreen}
          options={{ title: 'Create Post' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}