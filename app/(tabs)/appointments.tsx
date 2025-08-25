import { View, Text } from 'react-native';

import AppointmentCard from '@/components/AppointmentCard';
import CustomHeader from '@/components/CustomHeader';

export default function AppointmentsScreen() {
  return (
    <View className='flex-1 bg-zinc-950'>
      <CustomHeader title='Appointments' />
      <View className='px-4 mt-4'>
        <AppointmentCard />
      </View>
    </View>
  );
}
