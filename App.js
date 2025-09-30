import { StyleSheet, Text, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import MonitoresForm from './formulario/monitoresForm'

import cadastrarMonitores from './diversos/cadastrarMonitores';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>
        Cadastrar Monitores
      </Text>
      <MonitoresForm/>
      <cadastrarMonitores/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
