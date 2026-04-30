import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Image, Text, View } from 'react-native';
import { DetailsScreen } from '../screens/DetailsScreen';
import { HomeScreen } from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export function HomeStack() {

    return (
     
        <Stack.Navigator
          screenOptions={{headerStyle:{backgroundColor: '#B0E0E6'}, headerTitleAlign: 'center', }}>
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerTitle: () => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      
      <Image
        source={require('../images/images.jpg')}
        style={{ width: 30, height: 30, marginRight: 8 }}
      />

      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Lista de Pizzas
      </Text>

    </View>
  ),}}/>

        
            <Stack.Screen name="Details" component= {DetailsScreen}/>
          
        </Stack.Navigator>
    );
  }