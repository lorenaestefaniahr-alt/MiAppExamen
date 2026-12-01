
import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import ProfileCard from '../components/molecules/ProfileCard';
import SettingsMenu from '../components/molecules/SettingsMenu';
import AppText from '../components/atoms/AppText';
import AppButton from '../components/atoms/AppButton';
import AppIcon from '../components/atoms/AppIcon';

const ProfilePage = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#F7F6FA" barStyle="dark-content" />

      <View style={styles.container}>
        <AppText size={22} color="#222222" style={styles.title}>
          My Profile
        </AppText>

        <ProfileCard />

        <SettingsMenu />

        <View style={styles.logout}>
          <AppButton
            title="Logout"
            onPress={() => console.log('Cerrar sesión')}
            color="#E94545"
            width={150}
          />
        </View>

        <View style={styles.bottomBar}>
          <AppIcon name="home-outline" size={23} color="#999999" />
          <AppIcon name="heart-outline" size={23} color="#999999" />
          <AppIcon name="person" size={23} color="#A33DE2" />
          <AppIcon name="settings-outline" size={23} color="#999999" />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F6FA',
  },
  container: {
    flex: 1,
    paddingTop: 25,
  },
  title: {
    fontWeight: 'bold',
    marginHorizontal: 18,
    marginBottom: 22,
  },
  logout: {
    alignItems: 'center',
    marginTop: 25,
  },
  bottomBar: {
    height: 60,
    backgroundColor: '#FFFFFF',
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
});

export default ProfilePage;
