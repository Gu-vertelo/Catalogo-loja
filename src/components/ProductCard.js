import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from "../theme/colors";

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
      <View style={{ flex:1 }}>
        <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>R$ {Number(item.price).toFixed(2)}</Text>
        {item.discountPercentage ? (
          <Text style={styles.discount}>-{item.discountPercentage}%</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card:{ flexDirection:'row', gap:12, backgroundColor:'#fff', borderRadius:12, padding:12, marginBottom:12, borderWidth:1, borderColor:'#eee' },
  thumb:{ width:72, height:72, borderRadius:8, backgroundColor: colors.card },
  title:{ fontWeight:'700', color: colors.text, marginBottom:4 },
  price:{ fontWeight:'600', color: colors.primary },
  discount:{ color: colors.danger, marginTop:2 },
});