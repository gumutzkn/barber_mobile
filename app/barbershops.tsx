import { View, FlatList } from 'react-native';

import BarberShopCard from '@/components/BarberShopCard';
import CustomHeader from '@/components/CustomHeader';

export type BarberShop = {
  id: string;
  name: string;
  hours: string;
};

export const barberShops: BarberShop[] = [
  { id: '1', name: 'The Gentleman', hours: '09:00 - 17:00' },
  { id: '2', name: 'Get Buzzed Barber', hours: '10:00 - 18:00' },
  { id: '3', name: 'Elite Cuts', hours: '08:00 - 20:00' },
  { id: '4', name: 'Modern Gents', hours: '11:00 - 19:00' },
  { id: '5', name: 'Sharp Styles', hours: '07:00 - 15:00' },
];

export default function BarbershopsScreen() {
  return (
    <View className='flex-1 bg-zinc-950'>
      <CustomHeader title='Barber Shops' showSearch />
      <View className='px-4 mt-5 flex-1'>
        <FlatList
          data={barberShops}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <BarberShopCard shopData={item} />}
        />
      </View>
    </View>
  );
}
