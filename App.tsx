import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, View } from 'react-native';
import { BottomNav, Header } from './src/components';
import { services } from './src/data';
import { BusinessScreen } from './src/screens/BusinessScreen';
import { AccountScreen, BookingScreen, OrdersScreen } from './src/screens/ClientScreens';
import {
  AboutScreen,
  BridalScreen,
  MembershipScreen,
  ProcessScreen,
  StudiosScreen,
} from './src/screens/EditorialScreens';
import { HomeScreen } from './src/screens/HomeScreen';
import { ServiceDetailScreen, ServicesScreen } from './src/screens/ServicesScreens';
import { colors } from './src/theme';
import { Booking, Navigation, Route } from './src/types';

const homeRoute: Route = { name: 'home' };

export default function App() {
  const [history, setHistory] = useState<Route[]>([homeRoute]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const route = history[history.length - 1];

  const navigation = useMemo<Navigation>(() => ({
    route,
    canGoBack: history.length > 1,
    navigate: (nextRoute) => {
      if (nextRoute.name === 'home') {
        setHistory([homeRoute]);
        return;
      }

      setHistory((current) => {
        const active = current[current.length - 1];
        if (active.name === nextRoute.name && active.serviceId === nextRoute.serviceId) return current;
        return [...current, nextRoute];
      });
    },
    goBack: () => setHistory((current) => current.length > 1 ? current.slice(0, -1) : current),
  }), [history, route]);

  const completeBooking = (booking: Booking) => {
    setBookings((current) => [booking, ...current]);
  };

  const renderScreen = () => {
    switch (route.name) {
      case 'home':
        return <HomeScreen navigation={navigation} />;
      case 'services':
        return <ServicesScreen navigation={navigation} />;
      case 'service': {
        const service = services.find((item) => item.id === route.serviceId) ?? services[0];
        return <ServiceDetailScreen navigation={navigation} service={service} />;
      }
      case 'bridal':
        return <BridalScreen navigation={navigation} />;
      case 'process':
        return <ProcessScreen navigation={navigation} />;
      case 'studios':
        return <StudiosScreen navigation={navigation} />;
      case 'membership':
        return <MembershipScreen navigation={navigation} />;
      case 'about':
        return <AboutScreen navigation={navigation} />;
      case 'business':
        return <BusinessScreen />;
      case 'book':
        return (
          <BookingScreen
            initialServiceId={route.serviceId}
            navigation={navigation}
            onComplete={completeBooking}
          />
        );
      case 'orders':
        return <OrdersScreen bookings={bookings} navigation={navigation} />;
      case 'account':
        return <AccountScreen navigation={navigation} />;
      default:
        return <HomeScreen navigation={navigation} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.shell}
      >
        <View style={styles.shell}>
          <Header navigation={navigation} />
          <View key={`${route.name}-${route.serviceId ?? ''}`} style={styles.content}>
            {renderScreen()}
          </View>
        </View>
      </KeyboardAvoidingView>
      <BottomNav active={route.name} navigate={navigation.navigate} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.paper, flex: 1 },
  shell: { flex: 1 },
  content: { flex: 1 },
});
