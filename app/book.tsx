import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image } from 'react-native';

import { Calendar } from 'react-native-calendars';
import Ionicons from '@expo/vector-icons/Ionicons';
import CustomHeader from '@/components/CustomHeader';

const barbers = [
  {
    id: '1',
    name: 'Any',
    image: 'https://randomuser.me/api/portraits/men/10.jpg',
  },
  {
    id: '2',
    name: 'Johnatan',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: '3',
    name: 'Rickardo',
    image: 'https://randomuser.me/api/portraits/men/56.jpg',
  },
  {
    id: '4',
    name: 'Tony',
    image: 'https://randomuser.me/api/portraits/men/31.jpg',
  },
];

const times = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM'];

export default function BookScreen() {
  const [selectedBarber, setSelectedBarber] = useState('1');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  return (
    <View className='flex-1 bg-zinc-950'>
      <CustomHeader title='Book Appointment' />

      <ScrollView className='px-4 mt-5' showsVerticalScrollIndicator={false}>
        {/* Location */}
        <View className='flex-row items-center mb-6'>
          <Ionicons name='location-outline' size={22} color='#a1a1aa' />
          <View className='ml-2'>
            <Text className='text-zinc-200 font-bold'>Green City</Text>
            <Text className='text-zinc-500 text-xs'>
              204 Hellow Road, New York, NY
            </Text>
          </View>
        </View>

        {/* Pick a barber */}
        <Text className='text-zinc-200 font-semibold text-xl mb-5'>
          Pick a barber
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {barbers.map((barber) => (
            <TouchableOpacity
              key={barber.id}
              onPress={() => setSelectedBarber(barber.id)}
              className={`flex-row items-center justify-between mr-4 px-3 py-2 rounded-xl ${
                selectedBarber === barber.id ? 'bg-zinc-800' : 'bg-zinc-900'
              }`}
            >
              <Image
                source={{ uri: barber.image }}
                className='w-8 h-8 rounded-full'
              />
              <Text className='text-white font-bold text-sm ml-2'>
                {barber.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Date Picker */}
        <Text className='text-zinc-200 font-bold text-xl my-5'>
          Select date
        </Text>
        <Calendar
          onDayPress={(day: any) => setSelectedDate(day.dateString)}
          markedDates={{
            [selectedDate]: {
              selected: true,
              selectedColor: '#3f3f46',
            },
          }}
          theme={{
            calendarBackground: '#18181b',
            dayTextColor: '#71717a',
            monthTextColor: '#fff',
            arrowColor: '#a1a1aa',
            selectedDayBackgroundColor: '#4c1d95',
            selectedDayTextColor: '#fff',
            todayTextColor: '#e4e4e7',
            todayBackgroundColor: '#3f3f46',
          }}
          style={{
            borderRadius: 16,
            padding: 15,
          }}
        />

        {/* Time Picker */}
        <Text className='text-zinc-200 font-bold text-xl my-5'>
          Select time
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {times.map((time) => (
            <TouchableOpacity
              key={time}
              onPress={() => setSelectedTime(time)}
              className={`px-4 py-2 rounded-xl mr-4 ${
                selectedTime === time ? 'bg-zinc-800' : 'bg-zinc-900'
              }`}
            >
              <Text className='text-zinc-400 text-sm'>{time}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Confirm Button */}
        <TouchableOpacity className='bg-zinc-900 py-5 rounded-xl mb-5 items-center justify-center mt-8'>
          <Text className='text-zinc-200 font-bold'>Confirm Booking</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
