import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
//importing from two of our install packages
import HomePage from './pages/HomePage.js';
import OtherPage from './pages/OtherPage.js';
import TabPage from './pages/TabPage.js';
import { Button } from '@react-navigation/elements';

const Stack = createNativeStackNavigator();
//create the Navigation Stack (Native version)

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomePage}
          options={({ route, navigation }) => ({
            //function that returns an object OR just an object
            title: 'Home Page',
            headerStyle: {
              backgroundColor: '#f4511e',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerRight: () => (
              <Button color="white" onPress={() => navigation.navigate('Tabs')}>
                Settings
              </Button>
            ),
          })}
        />
        <Stack.Screen
          name="Other"
          component={OtherPage}
          options={({ route, navigation }) => ({
            title: `Page for ${route.params.itemId}`,
            headerStyle: {
              backgroundColor: '#1ef43e',
            },
            headerTintColor: '#333',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
          initialParams={{ itemId: 42 }}
        />
        <Stack.Screen
          name="Tabs"
          component={TabPage}
          options={{
            headerBackVisible: false,
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
