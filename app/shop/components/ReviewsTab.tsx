import { View, Image, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { reviews } from '../[id]';

const ReviewsTab = () => {
  return (
    <View className='rounded-xl bg-zinc-900 p-5'>
      {reviews.map((review, i) => (
        <View
          key={review.id}
          className={reviews.length - 1 === i ? '' : 'mb-5'}
        >
          <View className='flex-row items-center justify-between mb-1'>
            <View className='flex-row items-center'>
              <Image
                source={{ uri: review.avatar }}
                className='w-9 h-9 rounded-lg mr-2'
              />
              <Text className='text-zinc-200 font-bold'>{review.name}</Text>
            </View>
            <Text className='text-zinc-600 text-xs'>{review.date}</Text>
          </View>

          <View className='flex-row my-2 gap-x-1'>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={i < review.rating ? 'star' : 'star-outline'}
                size={13}
                color='#facc15'
              />
            ))}
          </View>

          <Text className='text-zinc-500 text-sm'>{review.comment}</Text>
        </View>
      ))}
    </View>
  );
};

export default ReviewsTab;
