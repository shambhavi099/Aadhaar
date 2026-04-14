import { Tabs } from 'expo-router';
import CustomBar from '../../components/customBar';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomBar {...props} />}
    />
  );
}