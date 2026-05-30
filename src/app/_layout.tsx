import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="Homescreen" options={{ title: 'Lista de Contatos' }} />
      <Stack.Screen name="Add-Contact" options={{ title: 'Adicionar Novo Contato' }} />
      <Stack.Screen name="edit-contact" options={{ title: 'Editar Contato' }} />
    </Stack>
  );
}