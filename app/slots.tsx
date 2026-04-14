import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';

export default function SlotScreen() {
  const capacity = 20;
  const router = useRouter();
  const { center } = useLocalSearchParams();

  const slots = [
    { time: "9:00AM - 10:00AM", bookings: 18 },
    { time: "10:00AM - 11:00AM", bookings: 10 },
    { time: "11:00AM - 12:00PM", bookings: 5 },
  ];

  const getStatus = (bookings: number) => {
    const ratio = bookings / capacity;
    if (ratio < 0.5) return "🟢 Low";
    if (ratio < 0.8) return "🟡 Medium";
    return "🔴 High";
  };

  return (
    <View style={{flex: 1, padding: 20, backgroundColor: '#f5f5f5'}}>

      <Text style={{fontSize: 24, fontWeight: 'bold', marginBottom: 20}}>
        Available Slots
      </Text>
         <Text style={{fontSize: 18, marginBottom: 10}}>
     Center: {String(center)}
     </Text>

      {slots.map((slot, index) => (
        <TouchableOpacity 
          key={index}
          style={{
            backgroundColor: '#fff',
            padding: 15,
            borderRadius: 10,
            marginBottom: 10
          }}
          onPress ={() => router.push({pathname:'/booking', params:{center:center, time: slot.time}})}
        >
          <Text>{slot.time}</Text>
          <Text>{getStatus(slot.bookings)}</Text>
        </TouchableOpacity>
      ))}

    </View>
  );
}