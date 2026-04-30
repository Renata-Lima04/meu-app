
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeStack } from '../navigation/HomeStack';
import { ContactScreen } from '../screens/ContactScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export function Tabs() {

    return (
     
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeStack} options={{headerShown:false}}/>
            <Tab.Screen name="Contact" component= {ContactScreen}/>
            <Tab.Screen name="Profile" component= {ProfileScreen}/>
        </Tab.Navigator>
    );
  }





