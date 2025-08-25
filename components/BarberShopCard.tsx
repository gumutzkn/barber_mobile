import { useRouter } from 'expo-router';
import { TouchableOpacity, View, Image, Text } from 'react-native';

import { BarberShop } from '@/app/barbershops';

interface BarberShopCardProps {
  isHomePage?: boolean;
  shopData: BarberShop;
}

export default function BarberShopCard({
  isHomePage = false,
  shopData,
}: BarberShopCardProps) {
  const router = useRouter();
  const { id, name, hours } = shopData;

  if (isHomePage) {
    return (
      <TouchableOpacity className='bg-zinc-900 rounded-2xl overflow-hidden mr-4 w-80 h-60'>
        <View className='w-full'>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            }}
            className='h-40 w-full'
          />
        </View>

        <View className='px-4 flex flex-row justify-between mt-4 items-center'>
          <View>
            <Text className='text-zinc-200 text-lg font-bold'>{name}</Text>
            <Text className='text-zinc-600'>{hours}</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push(`/shop/${id}`)}
            className='bg-zinc-800/60 rounded-xl flex items-center justify-center h-10 px-4'
          >
            <Text className='text-zinc-200 text-center font-bold'>Visit</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity className='bg-zinc-900 rounded-2xl overflow-hidden mb-7'>
      <View className='w-full'>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          }}
          className='h-32 w-full'
        />
      </View>

      <View className='px-4 pb-5'>
        <Text className='text-zinc-200 text-2xl font-bold mt-4'>{name}</Text>
        <Text className='text-zinc-600'>{hours}</Text>

        <TouchableOpacity
          onPress={() => router.push(`/shop/${id}`)}
          className='bg-zinc-800/60 rounded-xl flex items-center justify-center h-12 mt-6'
        >
          <Text className='text-zinc-200 font-bold'>Visit</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
