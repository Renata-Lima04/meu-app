import { Text, View } from 'react-native';
import { Card } from 'react-native-paper';
import { styles } from '../styles';




export function DetailsScreen({route}){
    const pizza = route.params.pizza;
    return(
        <View>
            <Text>Tela de Detalhes da Pizza</Text>

            <View style={styles.fundo}>
            <Card style={styles.card}>
              <Text style={styles.sabor}>{pizza.nome}</Text>
              <Text style={styles.preco}>{' '}R$ {pizza.preco}</Text>
              <Text style={styles.invencao}>{' '}Ingredientes:
                <Text style={styles.descricao_primeiro}>{' '}{pizza.ingredientes}{' '}</Text></Text>
              {pizza.borda && (<Text style={styles.borda}>**Pizza com borda!**</Text>)}
              {pizza.promo && pizza.preco < 50 && (<Text style={styles.promo}>Pizza em promoção!!!</Text>)}
              {pizza.promo ? (<Text> Pizza Preço bom </Text>) : (<Text> Pizza cara </Text>)}


            </Card>
          </View>

        </View>

    );
}