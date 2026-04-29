import { Pressable, Text } from 'react-native';
import { styles } from '../styles';


export function PizzaItem({pizza, onPress}){
    return(
        <Pressable onPress={onPress} style={styles.fundo}>
            <Text>{pizza.nome} -- {pizza.preco}</Text>

        </Pressable>    


    );
}