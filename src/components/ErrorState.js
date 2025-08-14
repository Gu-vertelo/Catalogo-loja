import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';

export default function ErrorState({ message, onRetry }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.text}>{message ?? 'Algo deu errado.'}</Text>
      {onRetry ? (
        <TouchableOpacity style={styles.btn} onPress={onRetry}>
          <Text style={styles.btnText}>Tentar novamente</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:{ padding:16, alignItems:'center' },
  text:{ color: colors.danger, marginBottom:8 },
  btn:{ backgroundColor: colors.primary, paddingHorizontal:12, paddingVertical:8, borderRadius:8 },
  btnText:{ color:'#fff', fontWeight:'700' },
});