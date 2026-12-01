import React from 'react';
import { Ionicons } from '@expo/vector-icons';

const AppIcon = ({ name, size = 22, color = '#777777' }) => {
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
    />
  );
};

export default AppIcon;