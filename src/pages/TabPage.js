import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SettingsPage from './SettingsPage';
import ProfilePage from './ProfilePage';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Button } from '@react-navigation/elements';

const Tab = createBottomTabNavigator();

export default function TabPage() {
  return (
    <Tab.Navigator
      initialRouteName="Profile"
      screenOptions={({ route, navigation }) => ({
        headerStyle: {
          backgroundColor: '#f4511e',
        },
        headerTintColor: '#fff',
        headerRight: () => (
          <Button color="white" onPress={() => navigation.popToTop()}>
            Home
          </Button>
        ),
      })}
      options={{
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: {
          fontSize: 16,
        },
        tabBarIconStyle: {
          //style for the icon on every tab
          color: 'steelblue',
        },
      }}
    >
      <Tab.Screen
        name="Settings"
        component={SettingsPage}
        options={{
          title: 'Settings',

          // tabBarBadge: 3, //add a badge to the icon
          tabBarIcon: ({ focused, color, size }) => {
            //focused is a boolean that we can use to change the icon or color
            return <MaterialIcons name="settings" size={size} color={color} focused={focused} />;
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfilePage}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color, size }) => {
            //focused is a boolean that we can use to change the icon or color
            return <MaterialIcons name="verified-user" size={size} color={color} focused={focused} />;
          },
        }}
      />
    </Tab.Navigator>
  );
}
