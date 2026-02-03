import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { RootTabParamList, ProducoesStackParamList, RepassesStackParamList } from './navigation.types';
import { NAVIGATION_CONFIG, SCREEN_TITLES } from './navigation.config';
import { useNavigationLogic } from './useNavigationLogic';
import { ProducoesScreen, DashboardScreen, ProducaoDetailScreen, RepasseDetailScreen, RepassesScreen } from '@/presentation/screens';

const Tab = createBottomTabNavigator<RootTabParamList>();
const ProducoesStack = createNativeStackNavigator<ProducoesStackParamList>();
const RepassesStack = createNativeStackNavigator<RepassesStackParamList>();

function ProducoesStackNavigator() {
  return (
    <ProducoesStack.Navigator>
      <ProducoesStack.Screen
        name="List"
        component={ProducoesScreen}
        options={{
          title: SCREEN_TITLES.producoes,
          headerStyle: { backgroundColor: NAVIGATION_CONFIG.header.backgroundColor },
          headerTintColor: NAVIGATION_CONFIG.header.tintColor,
          headerTitleStyle: NAVIGATION_CONFIG.header.titleStyle,
        }}
      />
      <ProducoesStack.Screen
        name="Detail"
        component={ProducaoDetailScreen}
        options={{
          title: SCREEN_TITLES.producaoDetail,
          headerStyle: { backgroundColor: NAVIGATION_CONFIG.header.backgroundColor },
          headerTintColor: NAVIGATION_CONFIG.header.tintColor,
          headerTitleStyle: NAVIGATION_CONFIG.header.titleStyle,
        }}
      />
    </ProducoesStack.Navigator>
  );
}

function RepassesStackNavigator() {
  return (
    <RepassesStack.Navigator>
      <RepassesStack.Screen
        name="List"
        component={RepassesScreen}
        options={{
          title: SCREEN_TITLES.repasses,
          headerStyle: { backgroundColor: NAVIGATION_CONFIG.header.backgroundColor },
          headerTintColor: NAVIGATION_CONFIG.header.tintColor,
          headerTitleStyle: NAVIGATION_CONFIG.header.titleStyle,
        }}
      />
      <RepassesStack.Screen
        name="Detail"
        component={RepasseDetailScreen}
        options={{
          title: SCREEN_TITLES.repasseDetail,
          headerStyle: { backgroundColor: NAVIGATION_CONFIG.header.backgroundColor },
          headerTintColor: NAVIGATION_CONFIG.header.tintColor,
          headerTitleStyle: NAVIGATION_CONFIG.header.titleStyle,
        }}
      />
    </RepassesStack.Navigator>
  );
}

function TabNavigator() {
  const { tabBarStyle, getTabIcon, getProducoesBadge, getRepassesBadge } = useNavigationLogic();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const iconName = getTabIcon(route.name, focused);
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: NAVIGATION_CONFIG.tabBar.activeTintColor,
        tabBarInactiveTintColor: NAVIGATION_CONFIG.tabBar.inactiveTintColor,
        tabBarStyle,
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: SCREEN_TITLES.dashboard,
          headerShown: true,
          headerStyle: { backgroundColor: NAVIGATION_CONFIG.header.backgroundColor },
          headerTintColor: NAVIGATION_CONFIG.header.tintColor,
          headerTitleStyle: NAVIGATION_CONFIG.header.titleStyle,
        }}
      />
      <Tab.Screen
        name="ProducoesList"
        component={ProducoesStackNavigator}
        options={{
          title: SCREEN_TITLES.producoes,
          tabBarBadge: getProducoesBadge(),
        }}
      />
      <Tab.Screen
        name="RepassesList"
        component={RepassesStackNavigator}
        options={{
          title: SCREEN_TITLES.repasses,
          tabBarBadge: getRepassesBadge(),
        }}
      />
    </Tab.Navigator>
  );
}

export function AppRoute() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}