import { useRouter } from "expo-router"
import { View, Text, Button, StyleSheet } from "react-native"
import styled, {ThemeProvider} from "styled-components/native"
import {darkTheme, lightTheme} from "../styles/theme"
import { useState } from "react"

export default function Screen1(){

    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const router = useRouter()
    const toggleTheme =()=>{
        setIsDarkTheme((value) => !value)}
    const currentTheme = isDarkTheme ? darkTheme : lightTheme

    return (
        <ThemeProvider theme={currentTheme}>
            <Container>
                <Title>Screen 1</Title>
                <Button title="Ir a Pantalla 2" onPress={()=>router.push("/screen2")}>
                </Button>
                <Button title="Cambiar background" onPress={toggleTheme}>
                
                </Button>   
            </Container>
        </ThemeProvider>
    
    );
}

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

