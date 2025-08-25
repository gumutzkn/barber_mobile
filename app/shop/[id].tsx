// app/shop/[id].tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from 'react';
import AboutTab from './components/AboutTab';
import ReviewsTab from './components/ReviewsTab';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenWidth = Dimensions.get('window').width;
const imageHeight = 300;

export const shop = {
  name: 'Cut & Style Co.',
  rating: 4.8,
  reviews: 124,
  hours: '09:00 AM - 08:00 PM',
  image:
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2940',
  specialists: [
    {
      name: 'Gabriella',
      title: 'Sr. Barber',
      img: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
      name: 'Harper',
      title: 'Hair Stylist',
      img: 'https://randomuser.me/api/portraits/men/2.jpg',
    },
    {
      name: 'Layla',
      title: 'Nail Stylist',
      img: 'https://randomuser.me/api/portraits/women/3.jpg',
    },
    {
      name: 'Savannah',
      title: 'Sr. Barber',
      img: 'https://randomuser.me/api/portraits/women/4.jpg',
    },
  ],
};

export const reviews = [
  {
    id: '1',
    name: 'Cameron Williamson',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    comment:
      'I felt the welcoming atmosphere. The barbers are skilled professionals who took the time to understand exactly what I wanted.',
    rating: 5,
    date: '29 July 2023',
  },
  {
    id: '2',
    name: 'Kristin Watson',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    comment:
      'The barbers were friendly and attentive, and the haircut turned out great. However, I wish there were a few more personal touches to make the experience truly exceptional.',
    rating: 4,
    date: '29 July 2023',
  },
  {
    id: '3',
    name: 'Sandra Watson',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam aliquam error fugiat aspernatur accusamus numquam corrupti saepe, mollitia illo, facilis necessitatibus cum provident explicabo laboriosam voluptatum illum quidem veritatis a.',
    rating: 4,
    date: '31 July 2023',
  },
  {
    id: '4',
    name: 'Sandra Watson',
    avatar: 'https://randomuser.me/api/portraits/women/13.jpg',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam aliquam error fugiat aspernatur accusamus numquam corrupti saepe, mollitia illo, facilis necessitatibus cum provident explicabo laboriosam voluptatum illum quidem veritatis a.',
    rating: 4,
    date: '31 July 2023',
  },
];

export default function BarberShopDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'About' | 'Reviews'>('About');

  return (
    <View className='flex-1 bg-zinc-950'>
      <Image
        source={{ uri: shop.image }}
        style={{
          width: screenWidth,
          height: imageHeight,
        }}
        className='absolute z-40 top-0 left-0 rounded-b-[2rem]'
      />

      {/* 🔙 Button */}
      <TouchableOpacity
        onPress={() => router.back()}
        className='absolute top-12 left-4 bg-black/30 p-3 rounded-full z-50'
      >
        <AntDesign name='left' size={25} color='#a1a1aa' />
      </TouchableOpacity>

      <View className='absolute top-36 w-full px-5 z-50'>
        {/* HEADER */}
        <View className='flex-row justify-between'>
          <View>
            <Text className='text-zinc-200 text-3xl font-bold'>
              {shop.name}
            </Text>
            {/* Shop Rate */}
            <View className='flex-row items-center mt-1'>
              <Text className='text-yellow-400 text-sm mr-1'>
                ★ {shop.rating}
              </Text>
              <Text className='text-zinc-400 text-sm'>({shop.reviews})</Text>
            </View>
            {/* Time */}
            <View className='flex-row items-center mt-3'>
              <Ionicons name='time-outline' size={16} color='#a1a1aa' />
              <Text className='text-zinc-400 text-sm ml-2'>{shop.hours}</Text>
            </View>
          </View>
          {/* Favorite Button */}
          <TouchableOpacity className='bg-zinc-800/80 p-3 self-center rounded-full z-50'>
            <Ionicons name='heart-outline' size={24} color='white' />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View className='flex-row my-6 gap-x-3'>
          {['About', 'Reviews'].map((tab, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setActiveTab(tab as 'About' | 'Reviews')}
              className={`px-6 py-3 rounded-xl ${
                activeTab === tab ? 'bg-zinc-800' : 'bg-zinc-900'
              }`}
            >
              <Text
                className={`font-bold ${
                  activeTab === tab ? 'text-zinc-200' : 'text-zinc-500'
                }`}
              >
                {tab === 'About' ? 'About' : 'Reviews'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingTop: imageHeight }}
        showsVerticalScrollIndicator={false}
      >
        <View className='px-4 pt-6 pb-5 -z-10 flex-1'>
          {activeTab === 'About' ? <AboutTab /> : <ReviewsTab />}
        </View>
      </ScrollView>
    </View>
  );
}
