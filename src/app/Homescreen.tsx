import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { db } from '../firebaseConfig';
import { collection, onSnapshot } from 'firebase/firestore';
import { getContatosDaAPI, Contato } from '../api';

export default function Homescreen() {
  const [contatosAPI, setContatosAPI] = useState<Contato[]>([]);
  const [contatosFirebase, setContatosFirebase] = useState<Contato[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ativo = true;

    async function carregarDadosAPI() {
      try {
        const dados = await getContatosDaAPI();
        if (ativo) setContatosAPI(dados);
      } catch (error) {
        console.error("Erro ao puxar dados da API:", error);
      }
    }
    carregarDadosAPI();

    const colRef = collection(db, 'contatos');
    const unsubscribe = onSnapshot(colRef, (snapshot) => {
      const listaFirebase: Contato[] = [];
      snapshot.forEach((doc) => {
        const dados = doc.data();
        listaFirebase.push({
          id: doc.id,
          name: dados.name || 'Sem nome',
          email: dados.email || 'Sem email',
          phone: dados.phone || ''
        });
      });
      
      if (ativo) {
        setContatosFirebase(listaFirebase);
        setLoading(false);
      }
    }, (error) => {
      console.error("Erro no Firestore:", error);
      if (ativo) setLoading(false);
    });

    return () => {
      ativo = false;
      unsubscribe();
    };
  }, []);

  // FILTRO ANTI-DUPLICIDADE: Remove da API o que já foi alterado/salvo no Firebase
  const idsNoFirebase = new Set(contatosFirebase.map(c => c.id.toString()));
  const apiFiltrada = contatosAPI.filter(contato => !idsNoFirebase.has(contato.id.toString()));
  const todosOsContatos = [...contatosFirebase, ...apiFiltrada];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10, color: '#666' }}>Carregando contatos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Contatos</Text>

      <Link href="/Add-Contact" asChild>
        <TouchableOpacity style={styles.botaoAdd}>
          <Text style={styles.textoBotao}>+ Novo Contato</Text>
        </TouchableOpacity>
      </Link>

      <FlatList
        data={todosOsContatos}
        // Chave combinada impede de forma absoluta o erro de chaves duplicadas no loop
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <View style={styles.cartao}>
            <View style={styles.infoContato}>
              <Text style={styles.nome}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              {item.phone ? <Text style={styles.telefone}>{item.phone}</Text> : null}
            </View>
            
            <Link href={{ pathname: "/edit-contact", params: { id: item.id } }} asChild>
              <TouchableOpacity style={styles.botaoEditar}>
                <Text style={styles.textoEditar}>Editar</Text>
              </TouchableOpacity>
            </Link>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum contato encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a' },
  botaoAdd: { backgroundColor: '#007AFF', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cartao: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#eee', elevation: 1 },
  infoContato: { flex: 1, paddingRight: 10 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  email: { color: '#666', marginTop: 2, fontSize: 14 },
  telefone: { color: '#999', marginTop: 2, fontSize: 12 },
  botaoEditar: { backgroundColor: '#e1f5fe', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6 },
  textoEditar: { color: '#0288d1', fontWeight: 'bold' },
  listaVazia: { textAlign: 'center', color: '#999', marginTop: 40 }
});