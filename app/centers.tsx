import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';


export default function CentersScreen() {
  const router = useRouter();
  const { location } = useLocalSearchParams();

  const centers = [
    { id: 1, name: "Aadhaar Center - Patna", distance: "1.2 km" },
    { id: 2, name: "Aadhaar Center - Boring Road", distance: "2.5 km" },
    { id: 3, name: "Aadhaar Center - Kankarbagh", distance: "3.0 km" },
  ];

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#f5f5f5' }}>

      <Text style={{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
      }}>
        Nearby Aadhaar Centers
      </Text>

      {centers.map((center) => (
        <TouchableOpacity
          key={center.id}
          style={{backgroundColor: '#fff',padding: 15,borderRadius: 10,marginBottom: 10}}
          onPress={() => router.push({pathname: '/slots', params: { center: center.name }})}
        >
          <Text style={{ fontSize: 16, fontWeight: '500' }}>
            {center.name}
          </Text>

          <Text style={{ color: 'gray', marginTop: 5 }}>
            {center.distance}
          </Text>
        </TouchableOpacity>
      ))}

    </View>
  );
}