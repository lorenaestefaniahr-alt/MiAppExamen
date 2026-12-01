import React from 'react';
import { Text, StyleSheet } from 'react-native';

const AppText = ({ children, color = '#000000', size = 14, style }) => {
  return (
    <Text style={[styles.text, { color, fontSize: size }, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: 'Arial',
  },
});

export default AppText;