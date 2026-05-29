import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
} from 'react-native';

import { collection, addDoc } from 'firebase/firestore';

import { db } from '../firebaseConfig';

export default function AddContactScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  async function handleAddContact() {
    try {
      await addDoc(collection(db, 'contacts'), {
        name,
        phone,
        email,
      });

      alert('Contato adicionado com sucesso!');
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View>
      <Text>Adicionar Contato</Text>

      <TextInput
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Telefone"
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <Button
        title="Adicionar"
        onPress={handleAddContact}
      />
    </View>
  );
}