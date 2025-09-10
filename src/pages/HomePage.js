import { View, Text, Button } from 'react-native';
import styles from '../theme/styles';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';

export default function HomePage({ route }) {
  const navigation = useNavigation();
  //navigation.navigate('Home', {param:1}) //add to stack if not same as current
  //navigation.push('Home', {param:1}) //always add a new copy of page
  //navigation.goBack() //back one step in stack
  //navigation.popTo('Home') //back through stack to match
  //navigation.popToTop() //back to first in stack
  // navigation.setParams({itemId: Math.floor(Math.random() * 100),})
  // navigation.replaceParams({itemId: Math.floor(Math.random() * 100),})

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Page</Text>
      <Button
        onPress={() => {
          let num = Math.floor(Math.random() * 500) + 100;
          navigation.navigate('Other', { itemId: num });
        }}
        title="Go to Other Page"
      />
    </View>
  );
}
