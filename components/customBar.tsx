import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  state: any;
  navigation: any;
};

export default function CustomBar({ state, navigation }: Props) {
  const icons = ['home-outline', 'calendar-outline', 'time-outline', 'person-outline'];

  return (
    <View style={styles.container}>
      {icons.map((icon, index) => {
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={index}
            onPress={() => navigation.navigate(state.routeNames[index])}
            style={styles.tab}
          >
            <Ionicons
              name={icon as any} // ✅ fixes type issue
              size={24}
              color={isFocused ? '#000' : '#9ca3af'}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 65,
    backgroundColor: '#fff',
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});