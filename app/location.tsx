import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function LocationScreen() {
  const [location, setLocation] = useState('');
  const router = useRouter();

  return (
    <View style={{backgroundColor:'#f5f5f5', flex:1, justifyContent:'center', padding:20}}>

      <Text style={{fontSize:22, marginBottom:20}}>
        Enter Your Location
      </Text>

      <TextInput
        placeholder="Enter city / area"
        value={location}
        onChangeText={setLocation}
        style={{borderWidth:1, padding:10, borderRadius:8}}
      />

      <TouchableOpacity
        onPress={() => {
          if (!location) {
            alert("Enter location");
            return;
          }

          router.push({
            pathname: '/centers',
            params: { location }
          });
        }}
        style={{
          backgroundColor:'#007BFF',
          padding:15,
          borderRadius:8,
          marginTop:20,
          alignItems:'center'
        }}
      >
        <Text style={{color:'#fff'}}>Find Centers</Text>
      </TouchableOpacity>

    </View>
  );
}