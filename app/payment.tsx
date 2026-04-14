import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter,useLocalSearchParams } from 'expo-router';

export default function PaymentScreen(){
    const router = useRouter();
    const params = useLocalSearchParams();

    return(
        <View style={{backgroundColor:'#f5f5f5', flex:1, justifyContent:'center', alignItems:'center'}}>
            <Text style={{fontSize:22, marginBottom:20}}>Payment Screen</Text>

            <TouchableOpacity
            onPress={() => router.push({
                pathname:'/reciept',
                params:params
            })}
            style ={{backgroundColor:'#007BFF', padding:10, borderRadius:5}}
            ><Text style={{color:'white', fontWeight:'bold'}}>Proceed to Receipt</Text>
            </TouchableOpacity>
   
        </View>
    );
}