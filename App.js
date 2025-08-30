import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Espelhador from "./Espelhador";
import Calculadora from './Calculadora';


export default function App() {
  return (
    <View>
      <Espelhador placeholder="Digite algo aqui..." />
      <Calculadora />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
