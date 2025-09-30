import { database } from "../config/firebase";
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button, Alert, ScrollView} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

// import database from 'SEU_FIREBASE_AQUI'; // precisa configurar

const MonitoresForm = ({ navigation }) => {
   const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  // Estados para horários por dia da semana
  const [segunda, setSegunda] = useState("");
  const [terca, setTerca] = useState("");
  const [quarta, setQuarta] = useState("");
  const [quinta, setQuinta] = useState("");
  const [sexta, setSexta] = useState("");

  const salvarMonitor = async () => {
    try {
      const dataForm = {
        nome,
        idade,
        horarios: {
          segunda,
          terca,
          quarta,
          quinta,
          sexta,
        },
      };
      await database.ref("Monitor").push(dataForm);

      alert("Monitor salvo com sucesso!");
      // Limpar campos
      setNome("");
      setIdade("");
      setSegunda("");
      setTerca("");
      setQuarta("");
      setQuinta("");
      setSexta("");
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar monitor");
    }
  };
  return (
     <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite o nome"
        />

        <Text style={styles.label}>Idade:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={idade}
          onChangeText={setIdade}
          placeholder="Digite a idade"
        />

        <Text>Segunda:</Text>
        <TextInput style={styles.input} 
        value={segunda} 
        onChangeText={setSegunda} 
        placeholder="08:00-12:00"
        />

        <Text>Terça:</Text>
        <TextInput style={styles.input} 
        value={terca} 
        onChangeText={setTerca} 
        placeholder="08:00-12:00" />

        <Text>Quarta:</Text>
        <TextInput style={styles.input} 
        value={terca} 
        onChangeText={setTerca} 
        placeholder="08:00-12:00" />

        <Text>Quinta:</Text>
        <TextInput style={styles.input} 
        value={terca} 
        onChangeText={setTerca} 
        placeholder="08:00-12:00" />

        <Text>Sexta:</Text>
        <TextInput style={styles.input} 
        value={terca} 
        onChangeText={setTerca} 
        placeholder="08:00-12:00" />

        <Button title="Salvar" onPress={salvarMonitor} />
     </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    width: 200,
    height: 40,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    textAlign: 'center',
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  resultado: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
});

export default MonitoresForm;
