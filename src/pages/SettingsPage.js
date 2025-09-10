import { View, Text, Button } from 'react-native';
import styles from '../theme/styles';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';

export default function SettingsPage({ route }) {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings Page</Text>
      <Text style={styles.subtle}>Button in header takes you back to home screen.</Text>
    </View>
  );
}
