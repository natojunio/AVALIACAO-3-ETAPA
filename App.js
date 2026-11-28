import { ExpoRoot } from 'expo-router';

// Necessário para o Expo Router renderizar corretamente no Snack Web
export default function App() {
  // O contexto aponta para a pasta 'app' onde estão as telas
  const ctx = require.context('./app');
  return <ExpoRoot context={ctx} />;
}