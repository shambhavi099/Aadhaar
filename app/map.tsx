import MapView, { Marker } from 'react-native-maps';
import { View, StyleSheet } from 'react-native';

export default function MapScreen(){
    const region = {
        latitude: 25.5941,
        longitude : 85.1376,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
    }

    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },  
        map: {
            flex: 1,
        }
     })

     return(
        <View style={styles.container}>
        <MapView style={styles.map} initialRegion={region}>
        <Marker coordinate={region} title="Aadhaar Center" />
        </MapView>
        </View>
     )
}