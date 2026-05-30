// components/CartaoContato.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Contato } from '../api';

interface CartaoProps {
  item: Contato;
}

export default function CartaoContato({ item }: CartaoProps) {
  return (
    <View style={styles.cartao}>
      <View style={styles.infoContato}>
        <Text style={styles.nome}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        {item.phone && <Text style={styles.telefone}>{item.phone}</Text>}
      </View>
      
      <Link href={{ pathname: "/Edit-Contacts", params: { id: item.id } }} asChild>
        <TouchableOpacity style={styles.botaoEditar}>
          <Text style={styles.textoEditar}>Editar</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#eee', elevation: 1 },
  infoContato: { flex: 1, paddingRight: 10 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  email: { color: '#666', marginTop: 2, fontSize: 14 },
  telefone: { color: '#999', marginTop: 2, fontSize: 12 },
  botaoEditar: { backgroundColor: '#e1f5fe', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6 },
  textoEditar: { color: '#0288d1', fontWeight: 'bold' },
});