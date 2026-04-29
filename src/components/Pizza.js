import { FlatList, ScrollView, Text, View } from 'react-native';
import { Card } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import pizzas from '../src/data/dados';
import { styles } from '../styles';
export default function Pizza() {
  return (
    <SafeAreaProvider style={styles.sap}>
      <SafeAreaView style={styles.sav}>
        <View style={styles.container}>
          <ScrollView>
            <Text style={styles.titulo}>Meu Primeiro App</Text>

            <Text style={styles.subtitulo}>Lista de pizzas:</Text>
            <FlatList
              data={pizzas}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.fundo}>
                  <Card style={styles.card}>
                    <Text style={styles.sabor}>{item.nome}</Text>
                    <Text style={styles.preco}>
                      {' '}
                      R$ {item.preco.toFixed(2)}
                    </Text>
                    <Text style={styles.invencao}>
                      {' '}
                      Ingredientes:
                      <Text style={styles.descricao_primeiro}>
                        {' '}
                        {item.ingredientes}{' '}
                      </Text>
                    </Text>
                    {item.borda && (
                      <Text style={styles.borda}>**Pizza com borda!**</Text>
                    )}

                    {item.promo && item.preco < 50 && (
                      <Text style={styles.promo}>Pizza em promoção!!!</Text>
                    )}

                    {item.promo ? (
                      <Text> Pizza Preço bom </Text>
                    ) : (
                      <Text> Pizza cara </Text>
                    )}
                  </Card>
                </View>
              )}
            />
          </ScrollView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
