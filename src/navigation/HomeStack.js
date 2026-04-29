import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DetailsScreen } from '../screens/DetailsScreen';
import { HomeScreen } from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export function HomeStack() {

    return (
     
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} options={{title: "Lista de Pizzas"}}/>

        
            <Stack.Screen name="Details" component= {DetailsScreen}/>

        </Stack.Navigator>
    );
  }