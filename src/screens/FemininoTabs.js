import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ProductListScreen from './ProductListScreen';

const Tab = createMaterialTopTabNavigator();

export default function FemininoTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Bolsas" children={() => <ProductListScreen category="womens-bags" />} />
      <Tab.Screen name="Vestidos" children={() => <ProductListScreen category="womens-dresses" />} />
      <Tab.Screen name="Joias" children={() => <ProductListScreen category="womens-jewellery" />} />
      <Tab.Screen name="Sapatos" children={() => <ProductListScreen category="womens-shoes" />} />
      <Tab.Screen name="Relógios" children={() => <ProductListScreen category="womens-watches" />} />
    </Tab.Navigator>
  );
}