import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';

const request = async (callback) => {
  const response = await fetch('https://rickandmortyapi.com/api/character');
  const parsed = await response.json();
  callback(parsed.results);
}




export default function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request(setRegistros)
  }, [])

  return (
    <View style={styles.container}>
      <View> 
        <Text style={styles.superior}>Personagens de Rick e Morty!</Text>
      </View>

      <FlatList
        data={registros}
        keyExtractor={(item) => item.name.toString()}
        renderItem={({ item }) =>
          <Text style={styles.item}>
            <Text> Nome: {item.name}{'\n'}</Text>
            <Text> Peso: {item.species}{'\n'}</Text>
            <Text> Peso: {item.gender}{'\n'}</Text>
          </Text>
        }
      />
      <StatusBar style="auto" />
    </View>
  );}