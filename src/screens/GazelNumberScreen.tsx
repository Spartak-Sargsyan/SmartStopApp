import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface Props {
  onSelect: (number: string) => void;
}

export default function GazelNumberScreen({ onSelect }: Props) {
  const [number, setNumber] = useState('');

  const handleSave = () => {
    const num = number.trim();
    if (!num) {
      Alert.alert('Ошибка', 'Введите номер газели');
      return;
    }
    if (!/^\d+$/.test(num)) {
      Alert.alert('Ошибка', 'Номер должен содержать только цифры');
      return; 
    }
    onSelect(num);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.form}>
        <Text style={styles.title}>Выберите номер газели</Text>
        <TextInput
          style={styles.input}
          placeholder="Например: 20 или 26"
          placeholderTextColor="#999"
          value={number}
          onChangeText={setNumber}
          keyboardType="numeric"
          maxLength={4}
        />
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Сохранить</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  form: {
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
