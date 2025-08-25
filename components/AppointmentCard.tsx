import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function AppointmentCard() {
  return (
    <TouchableOpacity className='flex-row bg-zinc-900 rounded-2xl items-center px-4 py-4 mb-4'>
      {/* Image */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }}
        className='h-full w-36 rounded-xl mr-4'
      />

      {/* Info */}
      <View className='flex-1'>
        <Text className='text-white text-lg font-bold'>Cut & Style Co.</Text>
        <Text className='text-zinc-400'>Haircut, Spa</Text>

        <View className='flex-row items-center mt-4'>
          <Ionicons name='call-outline' size={14} color='gray' />
          <Text className='text-zinc-400 text-xs ml-1'>+1 520-513-0400</Text>
        </View>

        <View className='flex-row items-center mt-2'>
          <Ionicons name='location-outline' size={14} color='gray' />
          <Text
            className='text-zinc-400 text-xs ml-1'
            numberOfLines={1}
            ellipsizeMode='tail'
          >
            24 Green Street, California, USA
          </Text>
        </View>

        {/* Footer: Date and Time */}
        <View className='flex-row mt-4 justify-between'>
          <View className='bg-zinc-800/60 px-3 py-2 rounded-full'>
            <Text className='text-zinc-400 text-xs'>Mon, Jun 15</Text>
          </View>
          <View className='bg-black/30 px-3 py-2 rounded-full'>
            <Text className='text-zinc-400 text-xs'>10:00 AM</Text>
          </View>
        </View>

        <TouchableOpacity className='bg-zinc-800 rounded-full mt-6 p-3 flex items-center justify-center'>
          <Text className='font-bold text-zinc-200'>Show More</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
