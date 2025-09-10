import { View, Text, Button } from 'react-native';
import styles from '../theme/styles';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';

export default function OtherPage({ route }) {
  const navigation = useNavigation();

  useEffect(() => {
    console.log(route.params?.itemId);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Other Page</Text>
      <Button
        onPress={() => {
          navigation.navigate('Home');
        }}
        title="Go to Home Page"
      />
      <Button
        onPress={() => {
          navigation.popTo('Home');
          // navigation.goBack();
          //this is a react-native Button
          //not a react native Elements Button
        }}
        title="Go Back"
      />
    </View>
  );
}
