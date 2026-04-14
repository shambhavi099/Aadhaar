import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function RecieptScreen(){
    const params = useLocalSearchParams();

    return(
         <View style={{
  flex:1,
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#f5f5f5',
  padding:20
}}>

  <View style={{
    backgroundColor:'#fff',
    padding:20,
    borderRadius:12,
    width:'90%',
    elevation:4
  }}>

    <Text style={{
      fontSize:22,
      fontWeight:'bold',
      marginBottom:15,
      textAlign:'center'
    }}>
      Payment Successful ✅
    </Text>

    <View style={{height:1, backgroundColor:'#ddd', marginBottom:15}} />

    <Text style={{fontWeight:'bold'}}>Center</Text>
    <Text style={{marginBottom:10}}>{params.center}</Text>

    <Text style={{fontWeight:'bold'}}>Slot</Text>
    <Text style={{marginBottom:10}}>{params.time}</Text>

    <Text style={{fontWeight:'bold'}}>Name</Text>
    <Text style={{marginBottom:10}}>{params.name}</Text>

    <Text style={{fontWeight:'bold'}}>Service</Text>
    <Text style={{marginBottom:10}}>{params.service}</Text>

    <View style={{height:1, backgroundColor:'#ddd', marginVertical:10}} />

    <Text style={{
      fontSize:18,
      fontWeight:'bold',
      textAlign:'center'
    }}>
      Token: {params.token}
    </Text>

  </View>

</View>
    );
}
