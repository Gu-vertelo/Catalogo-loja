import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../auth/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import ProductsTabs from '../screens/ProductsTabs';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user } = useAuth();
  return (
    <Stack.Navigator>
      {!user ? (
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      ) : (
        <>
          <Stack.Screen name="Produtos" component={ProductsTabs} options={{ headerTitle: 'Catálogo' }} />
          <Stack.Screen name="Detalhes" component={ProductDetailScreen} options={{ headerTitle: 'Detalhes' }} />
        </>
      )}
    </Stack.Navigator>
  );
}