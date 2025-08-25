import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

import AntDesign from '@expo/vector-icons/AntDesign';

interface CustomHeaderProps {
  title: string;
  showSearch?: boolean;
}

export default function CustomHeader({
  title,
  showSearch = false,
}: CustomHeaderProps) {
  const navigation = useNavigation();

  return (
    <SafeAreaView className='py-4 bg-zinc-900 px-4'>
      <View className='flex-row items-center justify-between py-4'>
        {/* Custom Back Button */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name='left' size={25} color='#a1a1aa' />
        </TouchableOpacity>

        {/* Centered Title */}
        <Text className='text-white text-xl font-bold'>{title}</Text>

        {/* Right Side Placeholder (Boşluk Dengeleme İçin) */}
        <View style={{ width: 26 }} />
      </View>

      {showSearch && (
        <View className='flex-row items-center bg-zinc-800/50 rounded-2xl px-4 py-1 mt-4'>
          <Ionicons name='search' size={19} color='#3f3f46' />
          <TextInput
            className='flex-1 text-zinc-500 ml-2'
            placeholder='Search'
            placeholderTextColor='#3f3f46'
          />
        </View>
      )}
    </SafeAreaView>
  );
}
