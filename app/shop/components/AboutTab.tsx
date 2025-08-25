import { useRouter } from 'expo-router';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';

import { shop } from '../[id]';

const AboutTab = () => {
  const router = useRouter();

  return (
    <>
      {/* Specialists */}
      <Text className='text-zinc-200 text-xl font-bold mb-4'>
        Our Top Specialists
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {shop.specialists.map((s, i) => (
          <View
            key={i}
            className='items-center justify-between mr-4 px-3 py-2 rounded-xl bg-zinc-900'
          >
            <Image source={{ uri: s.img }} className='w-16 h-16 rounded-xl' />
            <Text className='text-zinc-200 text-sm mt-1'>{s.name}</Text>
            <Text className='text-zinc-500 text-xs'>{s.title}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Description */}
      <Text
        style={{ textAlign: 'justify' }}
        className='text-zinc-500 text-sm my-10 leading-6 italic'
      >
        Our team of highly skilled cutting technicians is passionate about
        creating customized lash designs that perfectly complement your unique
        features and personal style. With meticulous attention to detail and a
        commitment to using only the highest quality products, we strive to
        provide you with exceptional results that leave you feeling confident
        and radiant.
      </Text>
      {/* Button for Appointment */}
      <TouchableOpacity
        onPress={() => router.push('/book')}
        className='bg-zinc-900 py-5 rounded-xl items-center justify-center'
      >
        <Text className='text-zinc-200 font-bold'>Book An Appointment</Text>
      </TouchableOpacity>
    </>
  );
};

export default AboutTab;
