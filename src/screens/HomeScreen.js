
import { FlatList, Text } from "react-native";
import { PizzaItem } from '../components/PizzaItem';
import pizzas from '../data/dados';

 export function HomeScreen({navigation}){

    return(
        <FlatList
        data={pizzas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
         <PizzaItem
            pizza={item}
            onPress={()=> navigation.navigate('Details', {pizza : item})}
         />
        )}
        ListEmptyComponent={
         <Text>Nenhuma Pizza Encontrada</Text>
        }
        />


    );
  }
    

 