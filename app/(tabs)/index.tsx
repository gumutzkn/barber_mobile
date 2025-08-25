//app/index.tsx
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { barberShops } from '../barbershops';

import BarberShopCard from '@/components/BarberShopCard';

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView className='flex-1 bg-zinc-950'>
      <View className='bg-zinc-950 px-4 py-6'>
        {/* Header */}
        <Text className='text-white text-3xl font-bold'>Schedule</Text>
        <Text className='text-zinc-400 text-4xl font-bold'>an appointment</Text>

        {/* Search */}
        <View className='flex-row items-center bg-zinc-900 rounded-2xl px-4 py-1 mt-4'>
          <Ionicons name='search' size={19} color='#3f3f46' />
          <TextInput
            className='flex-1 text-zinc-500 ml-2'
            placeholder='Search'
            placeholderTextColor='#3f3f46'
          />
        </View>

        <View className='flex flex-row items-center justify-between mt-4'>
          {/* Category Tabs */}
          <View className='flex-row'>
            <TouchableOpacity className='bg-zinc-800 px-4 py-2 rounded-xl mr-2'>
              <Text className='text-zinc-200'>Nearby</Text>
            </TouchableOpacity>
            <TouchableOpacity className='bg-zinc-900 px-4 py-2 rounded-xl'>
              <Text className='text-zinc-500'>Popular</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className='p-1'
            onPress={() => router.push('/barbershops')}
          >
            <Text className='text-zinc-500 text-lg'>More</Text>
          </TouchableOpacity>
        </View>

        {/* Barbershop List */}
        <ScrollView
          className='mt-4'
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {barberShops.map((shop) => (
            <BarberShopCard key={shop.id} shopData={shop} isHomePage />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
