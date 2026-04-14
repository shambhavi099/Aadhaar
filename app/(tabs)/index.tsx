import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },

  header: {
    backgroundColor: '#2563eb',
    padding: 25,
    paddingTop: 60,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#dbeafe',
    marginTop: 5,
  },

  card: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },

  primaryBtn: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },

  btnText: {
    color: 'white',
    fontWeight: '600',
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  secondaryText: {
    color: '#2563eb',
    fontWeight: '600',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 10,
  },

  box: {
    backgroundColor: 'white',
    width: '40%',
    margin: 10,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
  },

  icon: {
    fontSize: 28,
    marginBottom: 5,
  },
});

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Aadhaar Seva</Text>
        <Text style={styles.subtitle}>Quick Aadhaar Services</Text>
      </View>

      {/* MAIN ACTION */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Book Appointment</Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/centers')}
        >
          <Text style={styles.btnText}>Find Aadhaar Center</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.push('/location')}
        >
          <Text style={styles.secondaryText}>Open Map</Text>
        </TouchableOpacity>
      </View>

      {/* GRID */}
      <View style={styles.grid}>
        <View style={styles.box}>
          <Text style={styles.icon}>📍</Text>
          <Text>Centers</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.icon}>📝</Text>
          <Text>Booking</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.icon}>🕒</Text>
          <Text>History</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.icon}>👤</Text>
          <Text>Profile</Text>
        </View>
      </View>

    </View>
  );
}