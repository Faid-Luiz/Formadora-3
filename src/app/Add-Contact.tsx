import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { db } from '../firebaseConfig'; 
import { collection, addDoc } from 'firebase/firestore';
import { adicionarContatoNaAPI } from '../api';

export default function AddContact() {
  const router = useRouter();
  
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [salvando, setSalvando] = useState(false);

  const salvarContato = async () => {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Aviso', 'Por favor, preencha o Nome e o E-mail.');
      return;
    }

    setSalvando(true);
    
    try {
      // 1. POST simulado na API externa REST
      await adicionarContatoNaAPI(nome, email, telefone);

      // 2. Escrita real no banco Firestore
      await addDoc(collection(db, 'contatos'), {
        name: nome,
        email: email,
        phone: telefone,
        createdAt: new Date()
      });

      Alert.alert('Sucesso', 'Contato enviado para a API e salvo no Firebase!');
      router.replace('/Homescreen');
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar o contato.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Novo Contato</Text>
      <View style={styles.formulario}>
        <Text style={styles.label}>Nome Completo *</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Nome" placeholderTextColor="#999" />

        <Text style={styles.label}>E-mail *</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="E-mail" placeholderTextColor="#999" keyboardType="email-address" autoCapitalize="none" />

        <Text style={styles.label}>Telefone</Text>
        <TextInput style={styles.input} value={telefone} onChangeText={setTelefone} placeholder="Telefone" placeholderTextColor="#999" keyboardType="phone-pad" />

        <TouchableOpacity style={[styles.botaoSalvar, salvando && styles.botaoDesabilitado]} onPress={salvarContato} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#fff" /> : <Text style={styles.textoBotao}>Salvar Contato</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()} disabled={salvando}>
          <Text style={styles.textoVoltar}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9', padding: 20, justifyContent: 'center' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#002244', marginBottom: 30, textAlign: 'center' },
  formulario: { backgroundColor: '#fff', padding: 20, borderRadius: 12, elevation: 3 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: { backgroundColor: '#f8f9fa', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 18, fontSize: 16, color: '#333' },
  botaoSalvar: { backgroundColor: '#28a745', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  botaoDesabilitado: { backgroundColor: '#a3e2b4' },
  textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  botaoVoltar: { padding: 14, alignItems: 'center', marginTop: 10 },
  textoVoltar: { color: '#dc3545', fontWeight: 'bold', fontSize: 15 }
});