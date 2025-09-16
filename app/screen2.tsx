import { useRouter } from "expo-router"
import { View, Text, Button } from "react-native"

export default function screen2(){
    const router = useRouter()
    return (<View>
        <Text style={{color:"green"}}>Screen 2</Text>
        <Button title="Ir a Pantalla 1" onPress={()=>router.back()}>
        </Button>     
    </View>
    );
}