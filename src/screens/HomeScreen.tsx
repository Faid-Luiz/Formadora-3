import { useEffect } from 'react';
import { View, Text } from 'react-native';
import { api } from '../api';

export default function HomeScreen() {

  useEffect(() => {
    async function loadUsers() {
      const response = await api.get('/users');

      console.log(response.data);
    }

    loadUsers();
  }, []);

  return (
    <View>
      <Text>Lista de Contatos</Text>
    </View>
  );
}