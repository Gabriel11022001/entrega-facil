import { ReactNode } from "react";
import { SafeAreaView, StyleSheet } from "react-native";

type TelaProps = {

  children: ReactNode;

}

const Tela = ({ children }: TelaProps) => {

  return (
    <SafeAreaView style={ styles.tela }>
      { children }
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#ecf0f1"
  }
})

export default Tela