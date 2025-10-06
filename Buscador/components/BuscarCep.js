import React, { useState } from "react";
import { View, Text, TextInput, ActivityIndicator, TouchableOpacity } from "react-native";
import { globalStyles, COLORS } from "../styles/globalstyles";

const BuscarCep = () => {
  const [cep, setCep] = useState('');
  const [rua, setRua] = useState('');
  const [bairro, setBairro] = useState('');
  const [numero, setNumero] = useState('');
  const [erro, setErro] = useState(null);
  const [loading, setLoading] = useState(false);

  const [cepFocused, setCepFocused] = useState(false);
  const [numeroFocused, setNumeroFocused] = useState(false);

  const buscarCep = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        setErro('CEP não encontrado');
        setRua('');
        setBairro('');
      } else {
        setRua(data.logradouro);
        setBairro(data.bairro);
        setErro(null);
      }
    } catch (error) {
      setErro('Erro ao buscar CEP');
      setRua('');
      setBairro('');
    } finally {
      setLoading(false);
    }
  };

  const handleBuscarCep = () => {
    if (!/^\d{8}$/.test(cep)) {
      setErro('CEP inválido (8 números)');
      return;
    }
    buscarCep();
  };

  const handleLimpar = () => {
    setCep('');
    setRua('');
    setBairro('');
    setNumero('');
    setErro(null);
  };

  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.card}>
        <Text style={globalStyles.title}>Buscar CEP</Text>

        <TextInput
          style={[globalStyles.input, cepFocused && globalStyles.inputFocused]}
          placeholder="Digite o CEP"
          keyboardType="numeric"
          value={cep}
          onChangeText={setCep}
          onFocus={() => setCepFocused(true)}
          onBlur={() => setCepFocused(false)}
        />

        <TextInput
          style={[globalStyles.input, numeroFocused && globalStyles.inputFocused]}
          placeholder="Número"
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
          onFocus={() => setNumeroFocused(true)}
          onBlur={() => setNumeroFocused(false)}
        />

        <View style={globalStyles.buttonRow}>
          <View style={globalStyles.buttonWrapper}>
            <TouchableOpacity
              style={globalStyles.buttonCustom}
              onPress={handleBuscarCep}
            >
              <Text style={globalStyles.buttonText}>Buscar</Text>
            </TouchableOpacity>
          </View>

          <View style={globalStyles.buttonWrapper}>
            <TouchableOpacity
              style={globalStyles.buttonSecondary}
              onPress={handleLimpar}
            >
              <Text style={globalStyles.buttonText}>Limpar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading && (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={{ marginTop: 20 }}
          />
        )}

        {erro && <Text style={globalStyles.errorText}>{erro}</Text>}
        {rua !== "" && <Text style={globalStyles.texto}>Rua: {rua}</Text>}
        {bairro !== "" && <Text style={globalStyles.texto}>Bairro: {bairro}</Text>}
        {numero !== "" && <Text style={globalStyles.texto}>Número: {numero}</Text>}
      </View>
    </View>
  );
};

export default BuscarCep;
