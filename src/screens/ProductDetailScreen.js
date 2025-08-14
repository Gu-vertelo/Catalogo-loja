import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import useProductById from '../hooks/useProductById';
import colors from '../theme/colors';

export default function ProductDetailScreen({ route }) {
  const { id } = route.params;
  const { data, loading, error } = useProductById(id);

  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;
  if (error) return <View style={styles.center}><Text>{error}</Text></View>;

  const discountPct = data.discountPercentage ? `-${data.discountPercentage}%` : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: data.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{data.title}</Text>
      <Text style={styles.brand}>{data.brand} • {data.category}</Text>
      <Text style={styles.price}>R$ {Number(data.price).toFixed(2)}</Text>
      {discountPct ? <Text style={styles.discount}>{discountPct} OFF</Text> : null}
      <Text style={styles.section}>Descrição</Text>
      <Text style={styles.desc}>{data.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ padding:16, gap:8 },
  center:{ flex:1, alignItems:'center', justifyContent:'center', padding:16 },
  image:{ width:'100%', height:240, borderRadius:12, backgroundColor:'#eee' },
  title:{ fontSize:20, fontWeight:'700', color: colors.text },
  brand:{ color: colors.muted },
  price:{ fontSize:18, fontWeight:'700', color: colors.primary, marginTop:4 },
  discount:{ color: colors.danger, fontWeight:'700', marginTop:2 },
  section:{ marginTop:12, fontWeight:'700', color: colors.text },
  desc:{ color: colors.text, lineHeight:20 },
});