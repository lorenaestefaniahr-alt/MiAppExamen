import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../atoms/AppText';
import AppIcon from '../atoms/AppIcon';

const SettingsMenu = () => {
  const options = [
    {
      title: 'Language',
      icon: 'language-outline',
    },
    {
      title: 'Feedback',
      icon: 'chatbubble-ellipses-outline',
    },
    {
      title: 'Rate us',
      icon: 'star-outline',
    },
    {
      title: 'New Version',
      icon: 'phone-portrait-outline',
    },
  ];

  return (
    <View style={styles.container}>
      <AppText size={15} color="#333333" style={styles.heading}>
        Account setting
      </AppText>

      {options.map((option, index) => (
        <View key={index} style={styles.row}>
          <View style={styles.iconContainer}>
            <AppIcon name={option.icon} size={20} color="#555555" />
          </View>

          <AppText size={13} color="#444444" style={styles.label}>
            {option.title}
          </AppText>

          <AppIcon name="chevron-forward" size={18} color="#999999" />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 14,
    marginTop: 15,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingTop: 17,
    paddingBottom: 8,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },

  heading: {
    fontWeight: '600',
    marginBottom: 8,
  },

  row: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },

  iconContainer: {
    width: 32,
    alignItems: 'flex-start',
  },

  label: {
    flex: 1,
    marginLeft: 3,
  },
});

export default SettingsMenu;