// import React, { useState } from 'react';
// import { View, Text, Image, TouchableOpacity } from 'react-native';
// import Video from 'react-native-video';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { RootStackParamList } from '../navigation/types';

// type Props = NativeStackScreenProps<RootStackParamList, 'MediaViewer'>;

// export default function MediaViewerScreen({ route }: Props) {
//   const { mediaList, current } = route.params;
//   const [index, setIndex] = useState(mediaList.findIndex(m => m.path === current.path));

//   const next = () => { if(index < mediaList.length-1) setIndex(index+1); };
//   const prev = () => { if(index > 0) setIndex(index-1); };

//   const media = mediaList[index];

//   return (
//     <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
//       {media.name.endsWith('.mp4') ? (
//         <Video source={{uri:media.path}} style={{width:'100%',height:300}} controls />
//       ) : (
//         <Image source={{uri:media.path}} style={{width:300,height:300}} />
//       )}
//       <View style={{flexDirection:'row',marginTop:10}}>
//         <TouchableOpacity onPress={prev}><Text>Previous</Text></TouchableOpacity>
//         <TouchableOpacity onPress={next}><Text>Next</Text></TouchableOpacity>
//       </View>
//     </View>
//   );
// }
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import { RouteProp, useRoute } from '@react-navigation/native';

type MediaItem = {
  path: string;
  name: string;
  savedAt: number;
};

type RootStackParamList = {
  MediaViewer: { mediaList: MediaItem[]; current: MediaItem };
};

export default function MediaViewerScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'MediaViewer'>>();
  const { mediaList, current } = route.params;

  const [index, setIndex] = useState(mediaList.findIndex(m => m.path === current.path));

  const next = () => { if(index < mediaList.length -1) setIndex(index + 1); };
  const prev = () => { if(index > 0) setIndex(index - 1); };

  const media = mediaList[index];

  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center', backgroundColor: 'black'}}>
      {media.name.endsWith('.mp4') ? (
        <Video
          source={{uri: media.path}}
          style={{width:'100%', height:300}}
          controls
          resizeMode="contain"
        />
      ) : (
        <Image
          source={{uri: media.path}}
          style={{width:300, height:300, resizeMode:'contain'}}
        />
      )}
      <View style={{flexDirection:'row', marginTop:10}}>
        <TouchableOpacity onPress={prev} style={{marginHorizontal:20}}><Text style={{color:'white'}}>Previous</Text></TouchableOpacity>
        <TouchableOpacity onPress={next} style={{marginHorizontal:20}}><Text style={{color:'white'}}>Next</Text></TouchableOpacity>
      </View>
    </View>
  );
}
