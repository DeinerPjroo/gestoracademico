import 'react-native-gesture-handler';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { LoadingIndicator } from './src/components/LoadingIndicator';
import { AppButton } from './src/components/AppButton';
import { HomeScreen } from './src/screens/HomeScreen';
import { PublicationDetailScreen } from './src/screens/PublicationDetailScreen';
import { PublicationFormScreen } from './src/screens/PublicationFormScreen';
import { PublicationsScreen } from './src/screens/PublicationsScreen';
import { UserDetailScreen } from './src/screens/UserDetailScreen';
import { UsersScreen } from './src/screens/UsersScreen';
import { MainTabParamList, PublicationsStackParamList, UsersStackParamList } from './src/types';
import { COLORS } from './src/utils/colors';

const Tab = createBottomTabNavigator<MainTabParamList>();
const UsersStack = createNativeStackNavigator<UsersStackParamList>();
const PublicationsStack = createNativeStackNavigator<PublicationsStackParamList>();

const UsersNavigator = () => (
  <UsersStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.primary },
      headerTintColor: COLORS.white,
      headerTitleStyle: { fontWeight: '800' },
    }}
  >
    <UsersStack.Screen component={UsersScreen} name="UsersList" options={{ title: 'Usuarios' }} />
    <UsersStack.Screen component={UserDetailScreen} name="UserDetail" options={{ title: 'Detalle del usuario' }} />
  </UsersStack.Navigator>
);

const PublicationsNavigator = () => (
  <PublicationsStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.primary },
      headerTintColor: COLORS.white,
      headerTitleStyle: { fontWeight: '800' },
    }}
  >
    <PublicationsStack.Screen component={PublicationsScreen} name="PublicationsList" options={{ title: 'Publicaciones' }} />
    <PublicationsStack.Screen component={PublicationDetailScreen} name="PublicationDetail" options={{ title: 'Detalle' }} />
    <PublicationsStack.Screen component={PublicationFormScreen} name="PublicationForm" options={{ title: 'Formulario' }} />
  </PublicationsStack.Navigator>
);

const getTabIcon = (routeName: keyof MainTabParamList, focused: boolean, color: string, size: number) => {
  const icons = {
    Inicio: focused ? 'home' : 'home-outline',
    Usuarios: focused ? 'people' : 'people-outline',
    Publicaciones: focused ? 'document-text' : 'document-text-outline',
  } as const;

  return <Ionicons color={color} name={icons[routeName]} size={size} />;
};

export default function App() {
  const [ready, setReady] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);

  const init = async () => {
    setInitError(null);
    setReady(true);
  };

  useEffect(() => {
    init();
  }, []);

  if (initError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>No se pudo iniciar la app</Text>
        <Text style={styles.errorText}>{initError}</Text>
        <AppButton title="Reintentar" onPress={init} />
      </View>
    );
  }
  if (!ready) return <LoadingIndicator />;

  return (
    <>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: { backgroundColor: COLORS.primary },
            headerTintColor: COLORS.white,
            headerTitleStyle: { fontWeight: '800' },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textLight,
            tabBarIcon: ({ focused, color, size }) => getTabIcon(route.name, focused, color, size),
          })}
        >
          <Tab.Screen component={HomeScreen} name="Inicio" />
          <Tab.Screen component={UsersNavigator} name="Usuarios" options={{ headerShown: false }} />
          <Tab.Screen component={PublicationsNavigator} name="Publicaciones" options={{ headerShown: false }} />
        </Tab.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    flex: 1,
    gap: 14,
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  errorTitle: {
    color: COLORS.error,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
});
