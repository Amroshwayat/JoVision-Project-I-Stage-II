import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { accelerometer, setUpdateIntervalForType, SensorTypes } from 'react-native-sensors';

const carImg = require('../assets/car.jpeg');
const walkingImg = require('../assets/walking.jpeg');
const sittingImg = require('../assets/sitting.webp');

export default function SensorsScreen() {
  const [speed, setSpeed] = useState(0);
  const [orientation, setOrientation] = useState('portrait');

  useEffect(() => {
    setUpdateIntervalForType(SensorTypes.accelerometer, 500);
    const sub = accelerometer.subscribe(({ x, y, z }) => {
      const velocity = Math.sqrt(x*x + y*y + z*z);
      setSpeed(velocity.toFixed(2) as unknown as number);

      if (Math.abs(x)>8) setOrientation('landscape-right');
      else if (Math.abs(x)<-8) setOrientation('landscape-left');
      else setOrientation('portrait');
    });
    return () => sub.unsubscribe();
  }, []);

  let mainImg = sittingImg;
  if (speed > 15) mainImg = carImg;
  else if (speed > 5) mainImg = walkingImg;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Speed: {speed}</Text>
      <Image source={mainImg} style={styles.mainImage} />
      <Text style={styles.text}>Orientation: {orientation}</Text>
      <Image source={orientation==='portrait'?sittingImg:walkingImg} style={styles.mainImage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'white'},
  text:{fontSize:18,margin:5},
  mainImage:{width:150,height:150,resizeMode:'contain',margin:10}
});
