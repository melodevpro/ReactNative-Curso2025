import { useRouter } from "expo-router"
import { View, Text, Button, StyleSheet, TouchableOpacity, Image , ScrollView, TextInput} from "react-native"
import styled, {ThemeProvider} from "styled-components/native"
import {darkTheme, lightTheme} from "../styles/theme"
import { useState } from "react"

export default function Screen1(){

    const [count, setCount] = useState(0);
    const onPress = () => setCount((count => count + 1))
    
    const [isDarkTheme, setIsDarkTheme] = useState(true)

    const router = useRouter()
    const toggleTheme =()=>{
        setIsDarkTheme((value) => !value)}

    const currentTheme = isDarkTheme ? darkTheme : lightTheme

    const data={
        nombre:"Melo",
        curso:"React Native"
    }
    return (
        <ThemeProvider theme={currentTheme}>
            <ScrollView>
            <Container>
                
                <Imagen 
                source={require("../assets/images/splash-icon.png")}>    
                </Imagen>
                
                <Textinputentrada value="hola"></Textinputentrada>

                <TouchableOpacity>
                
<Title onPress={onPress}>Contador</Title>
</TouchableOpacity>

<Button 
  title="Ir a Pantalla 2" 
  onPress={() => router.push({
    pathname: "/screen2",
    params: data
  })}
/>

<Button 
  title="Cambiar background" 
  onPress={toggleTheme}
/>

<Title>{count}</Title>
            </Container>
            </ScrollView>
        </ThemeProvider>
    
    );
}

const Imagen = styled.Image`
width:200px;
height:200px;
`

const Textinputentrada = styled.TextInput`
color:#fff;
font-size:20px;

`

const Title = styled.Text`
    color:#0BC7BEF1;
    font-size:50;
`;

const Container = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  flex: 1;
  justify-content: center;
  align-items: center;
`;

