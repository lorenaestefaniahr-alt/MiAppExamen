import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../atoms/AppText';
import AppIcon from '../atoms/AppIcon';

const ProfileCard = ({
  name = 'Sadek Hossen',
  email = 'sadekhossenn@gmail.com',
}) => {
  return (
    <View style={styles.card}>
      {/* Foto o icono de perfil */}
      <View style={styles.avatar}>
        <AppIcon name="person" size={25} color="#555555" />
      </View>

      {/* Información del usuario */}
      <View style={styles.info}>
        <AppText size={14} color="#333333">
          {name}
        </AppText>

        <AppText size={10} color="#888888">
          {email}
        </AppText>
      </View>

      {/* Icono de seguridad */}
      <View style={styles.action}>
        <AppIcon name="lock-closed-outline" size={17} color="#A33DE2" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    height: 66,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginHorizontal: 14,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  action: {
    width: 27,
    height: 27,
    borderWidth: 1.5,
    borderColor: '#C13BE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileCard;