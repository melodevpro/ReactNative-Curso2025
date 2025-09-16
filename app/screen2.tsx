import { useRouter, useLocalSearchParams } from "expo-router"
import { View, Text, Button } from "react-native"

export default function screen2(){
    const router = useRouter();
    const {nombre, curso} = useLocalSearchParams();

    return (<View>
        <Text style={{color:"green"}}>Hola {nombre}</Text>
        <Text style={{color:"yellow"}}>curso: {curso}</Text>
        <Button 
        title="Ir a Pantalla 1" 
        onPress={()=>router.back()}>
        </Button>     
    </View>
    );
}