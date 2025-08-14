import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useLayoutEffect } from 'react';
import { Button } from 'react-native';
import { useAuth } from '../auth/AuthContext';
import FemininoTabs from './FemininoTabs';
import MasculinoTabs from './MasculinoTabs';

const Tab = createMaterialTopTabNavigator();

export default function ProductsTabs({ navigation }) {
  const { signOut } = useAuth();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button title="Sair" onPress={signOut} />,
    });
  }, [navigation, signOut]);

  return (
    <Tab.Navigator>
      <Tab.Screen name="Masculino" component={MasculinoTabs} />
      <Tab.Screen name="Feminino" component={FemininoTabs} />
    </Tab.Navigator>
  );
}