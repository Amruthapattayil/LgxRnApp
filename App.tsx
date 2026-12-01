
import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';

// Sample posts data
const posts = [
  {
    id: '1',
    title: 'First Post',
    body: 'This is my first post in React Native.',
  },
  {
    id: '2',
    title: 'Second Post',
    body: 'I am learning React Native components.',
  },
  {
    id: '3',
    title: 'Third Post',
    body: 'FlatList helps us display multiple posts.',
  },
  {
    id: '4',
    title: 'Fourth Post',
    body: 'I am learning how to use StyleSheet.',
  },
  {
    id: '5',
    title: 'Fifth Post',
    body: 'Building my first React Native posts screen.',
  },
];

function App() {
  return (
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <ScrollView>

        {/* Header */}
        <View style={styles.header}>

          <Image
            source={{
              uri: 'https://reactnative.dev/img/tiny_logo.png',
            }}
            style={styles.logo}
          />

          <Text style={styles.headerTitle}>
            My Posts
          </Text>

        </View>

        {/* Posts List */}
        <FlatList
          data={posts}

          keyExtractor={(item) => item.id}

          scrollEnabled={false}

          renderItem={({ item }) => (

            <View style={styles.postCard}>

              <Text style={styles.postTitle}>
                {item.title}
              </Text>

              <Text style={styles.postBody}>
                {item.body}
              </Text>

            </View>

          )}
        />

      </ScrollView>

    </View>
  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F2F4F7',
    padding: 15,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
  },

  logo: {
    width: 45,
    height: 45,
    marginRight: 12,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222222',
  },

  postCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2,
  },

  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
  },

  postBody: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },

});

export default App;
