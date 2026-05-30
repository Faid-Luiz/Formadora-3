import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { db } from '../firebaseConfig';
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';
import { editarContatoNaAPI } from '../api';

export default function EditContact() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const ehContatoDaAPI = id ? !isNaN(Number(id)) : false;

  useEffect(() => {
    async function carregarContato() {
      if (!id) return;
      try {
        if (ehContatoDaAPI) {
          const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
          if (response.ok) {
            const dados = await response.json();
            setNome(dados.name || '');
            setEmail(dados.email || '');
          }
        } else {
          const docRef = doc(db, 'contatos', id as string);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const dados = docSnap.data();
            setNome(dados.name || '');
            setEmail(dados.email || '');
          }
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    }
    carregarContato();
  }, [id]);

  const atualizarContato = async () => {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Erro', 'Nome e E-mail não podem ficar vazios.');
      return;
    }

    setSalvando(true);
    try {
      if (ehContatoDaAPI) {
        // PUT simulado na API externa
        await editarContatoNaAPI(Number(id), nome, email);

        // Salva a cópia espelhada no Firebase Firestore para persistir a edição
        await setDoc(doc(db, 'contatos', id.toString()), {
          name: nome,
          email: email,
          phone: "Editado (API)"
        });
      } else {
        // Edição direta do dado criado no Firebase
        const docRef = doc(db, 'contatos', id as string);
        await updateDoc(docRef, {
          name: nome,
          email: email,
        });
      }

      Alert.alert('Sucesso', 'Contato atualizado com sucesso!');
      router.replace('/Homescreen');
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível atualizar o contato.');
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Contato</Text>
      <View style={styles.formulario}>
        <Text style={styles.label}>Nome</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>E-mail</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

        <TouchableOpacity style={[styles.botaoAtualizar, salvando && styles.botaoDesabilitado]} onPress={atualizarContato} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#fff" /> : <Text style={styles.textoBotao}>Salvar Alterações</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()} disabled={salvando}>
          <Text style={styles.textoVoltar}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa', justifyContent: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 25, color: '#1a1a1a', textAlign: 'center' },
  formulario: { backgroundColor: '#fff', padding: 20, borderRadius: 12, elevation: 3 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: { backgroundColor: '#f8f9fa', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', marginBottom: 16, fontSize: 16, color: '#333' },
  botaoAtualizar: { backgroundColor: '#007AFF', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  botaoDesabilitado: { backgroundColor: '#a3cbfb' },
  textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  botaoVoltar: { padding: 14, alignItems: 'center', marginTop: 10 },
  textoVoltar: { color: '#dc3545', fontWeight: 'bold' }
});