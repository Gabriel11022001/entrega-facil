import { RotaApp } from "@/app";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

interface NavigationProps {

  rotas: RotaApp[];

}

// componente que representa o gestor de navegação do meu app
export default function Navigation({ rotas }: NavigationProps) {

  const Stack = createNativeStackNavigator()

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={ rotas[ 0 ].rota }>
        { rotas.map((rota: RotaApp) => {

          return <Stack.Screen 
            name={ rota.rota } 
            component={ rota.componente }
            options={ {
              title: rota.titulo
            } } />
        }) }
      </Stack.Navigator>
    </NavigationContainer>
  )
}