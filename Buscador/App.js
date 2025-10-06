import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import BuscarCep from './components/BuscarCep';
import { globalStyles } from './styles/globalstyles'; // importa estilos globais

export default function App() {
  return (
    <View style={globalStyles.container}>

      <BuscarCep />
      <StatusBar style="auto" />
    </View>
  );
}
