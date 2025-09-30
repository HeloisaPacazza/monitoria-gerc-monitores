import React from 'react';
import { StyleSheet, Text, Button, TextInput } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const Monitores = ({ navigation }) => {
  const [nome, setNome] = React.useState('');
  const [horas, sethoras] = React.useState('');

  const cadastro = () =>{
    if(!nome || !horas){
      mensagem =('erro', 'preencha todos os campos')
    }
    else{
      alert('Cadastro do monitor(a) concluído!')
    }
    

  }

  
}