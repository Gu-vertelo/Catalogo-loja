import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ProductListScreen from './ProductListScreen';

const Tab = createMaterialTopTabNavigator();

export default function MasculinoTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Camisas" children={() => <ProductListScreen category="mens-shirts" />} />
      <Tab.Screen name="Sapatos" children={() => <ProductListScreen category="mens-shoes" />} />
      <Tab.Screen name="Relógios" children={() => <ProductListScreen category="mens-watches" />} />
    </Tab.Navigator>
  );
}