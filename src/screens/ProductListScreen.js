import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import ErrorState from '../components/ErrorState';
import ProductCard from '../components/ProductCard';
import useProductsByCategory from '../hooks/useProductsByCategory';

export default function ProductListScreen({ category, navigation }) {
  const { data, loading, error, reload } = useProductsByCategory(category);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator /></View>;
  }

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  if (!data?.length) {
    return <View style={styles.center}><Text>Nenhum produto encontrado.</Text></View>;
  }

  return (
    <FlatList
      contentContainerStyle={{ padding:16 }}
      data={data}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <ProductCard
          item={item}
          onPress={() => navigation.navigate('Detalhes', { id: item.id })}
        />
      )}
      refreshControl={<RefreshControl refreshing={false} onRefresh={reload} />}
    />
  );
}

const styles = StyleSheet.create({
  center:{ flex:1, alignItems:'center', justifyContent:'center', padding:16 },
});