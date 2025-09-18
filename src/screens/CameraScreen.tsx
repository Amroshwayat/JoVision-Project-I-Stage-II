
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Platform, PermissionsAndroid, Alert, StyleSheet } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { saveMedia } from '../utils/FileStorage';

export default function CameraScreen() {
  const cameraRef = useRef<Camera>(null);
  const [cameraType, setCameraType] = useState<'front' | 'back'>('back');
  const [mode, setMode] = useState<'photo' | 'video'>('photo');
  const [recording, setRecording] = useState(false);

  const device = useCameraDevice(cameraType);

  useEffect(() => {
    (async () => {
      const camPerm = await Camera.requestCameraPermission();
      if (camPerm === 'denied') return Alert.alert('Camera permission denied');
      if (Platform.OS === 'android') {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
        ]);
      }
    })();
  }, []);

  if (!device) return <View style={styles.loading}><Text>Loading Camera...</Text></View>;

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    const timestamp = new Date().toISOString();
    const yourName = 'Amr';
    if (mode === 'photo') {
      const photo = await cameraRef.current.takePhoto();
      const filename = `${yourName}_${timestamp}.jpg`;
      await saveMedia(photo.path, filename);
      Alert.alert('Saved', 'Photo saved!');
    } else {
      if (!recording) {
        setRecording(true);
        cameraRef.current.startRecording({
          onRecordingFinished: async video => {
            const filename = `${yourName}_${timestamp}.mp4`;
            await saveMedia(video.path, filename);
            Alert.alert('Saved', 'Video saved!');
            setRecording(false);
          },
          onRecordingError: err => {
            Alert.alert('Error', String(err));
            setRecording(false);
          }
        });
      } else {
        cameraRef.current.stopRecording();
        setRecording(false);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Camera ref={cameraRef} style={StyleSheet.absoluteFill} device={device} isActive={true} photo video />
      <View style={styles.controls}>
        <TouchableOpacity onPress={()=>setCameraType(prev=>prev==='back'?'front':'back')}>
          <Ionicons name="camera-reverse-outline" size={40} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>setMode(prev=>prev==='photo'?'video':'photo')}>
          <Entypo name={mode==='photo'?'camera':'video-camera'} size={40} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleCapture}>
          <Entypo name={mode==='photo'?'camera':'video-camera'} size={50} color={recording?'red':'white'} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'black'},
  loading:{flex:1,justifyContent:'center',alignItems:'center'},
  controls:{position:'absolute',bottom:30,left:0,right:0,flexDirection:'row',justifyContent:'space-around',alignItems:'center'}
});
