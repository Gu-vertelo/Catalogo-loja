import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../auth/AuthContext';
import colors from '../theme/colors';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    try {
      await signIn({ email, password });
    } catch (e) {
      Alert.alert('Erro', e.message ?? 'Falha no login');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loja Online</Text>
      <TextInput
        placeholder="E-mail"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email} onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={password} onChangeText={setPassword}
        style={styles.input}
      />
      <TouchableOpacity style={styles.btn} onPress={onLogin}>
        <Text style={styles.btnText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:24, backgroundColor: colors.bg },
  title:{ fontSize:28, fontWeight:'700', marginBottom:24, color: colors.text, textAlign:'center' },
  input:{ backgroundColor:'#fff', borderWidth:1, borderColor:'#e0e0e0', borderRadius:8, padding:12, marginBottom:12 },
  btn:{ backgroundColor: colors.primary, padding:14, borderRadius:10, alignItems:'center' },
  btnText:{ color:'#fff', fontWeight:'700' },
});