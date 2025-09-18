
import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity, Text, RefreshControl, Alert } from 'react-native';
import Dialog from 'react-native-dialog';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { getSavedMedia, deleteMedia } from '../utils/FileStorage';

type MediaItem = {
  path: string;
  name: string;
  savedAt: number;
};

type RootStackParamList = {
  MainTabs: undefined;
  MediaViewer: { mediaList: MediaItem[]; current: MediaItem };
};

export default function GalleryScreen() {
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);


  const [dialogVisible, setDialogVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [newName, setNewName] = useState('');

  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const loadMedia = async () => {
    const list: MediaItem[] = await getSavedMedia();
    setMediaList(list);
  };

  useEffect(() => {
    loadMedia();
  }, []);

  // حذف ملف
  const onDelete = async (item: MediaItem) => {
    Alert.alert('Delete', `Do you want to delete ${item.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteMedia(item.path);
          loadMedia();
        },
      },
    ]);
  };

  
  const onFullScreen = (item: MediaItem) => {
    navigation.navigate('MediaViewer', { mediaList, current: item });
  };

  const onRename = (item: MediaItem) => {
    setSelectedItem(item);
    setNewName(item.name.split('.').slice(0, -1).join('.'));
    setDialogVisible(true);
  };

  const handleRenameConfirm = async () => {
    if (!selectedItem) return;

    const ext = selectedItem.name.split('.').pop();
    const oldPath = selectedItem.path;
    const newPath = oldPath.replace(selectedItem.name, newName + '.' + ext);

    await RNFS.moveFile(oldPath.replace('file://', ''), newPath.replace('file://', ''));

    const updatedList = mediaList.map((m) =>
      m.path === oldPath ? { ...m, name: newName + '.' + ext, path: newPath } : m
    );
    setMediaList(updatedList);

    await AsyncStorage.setItem('JOVISION_MEDIA', JSON.stringify(updatedList));
    setDialogVisible(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={mediaList}
        keyExtractor={(item) => item.path}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadMedia} />}
        numColumns={3} 
        contentContainerStyle={{ padding: 5 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onFullScreen(item)}
            onLongPress={() =>
              Alert.alert('Options', 'Choose an action', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Rename', onPress: () => onRename(item) },
                { text: 'Delete', onPress: () => onDelete(item) },
                { text: 'FullScreen', onPress: () => onFullScreen(item) },
              ])
            }
            style={{ margin: 5, alignItems: 'center' }}
          >
            {item.name.endsWith('.mp4') ? (
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{ width: 100, textAlign: 'center' }}
              >
                🎬 {item.name}
              </Text>
            ) : (
              <>
                <Image source={{ uri: item.path }} style={{ width: 100, height: 100 }} />
                <Text
                  numberOfLines={2}
                  ellipsizeMode="tail"
                  style={{ width: 100, textAlign: 'center' }}
                >
                  {item.name}
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}
      />

      <Dialog.Container visible={dialogVisible}>
        <Dialog.Title>Rename File</Dialog.Title>
        <Dialog.Input value={newName} onChangeText={setNewName} />
        <Dialog.Button label="Cancel" onPress={() => setDialogVisible(false)} />
        <Dialog.Button label="OK" onPress={handleRenameConfirm} />
      </Dialog.Container>
    </View>
  );
}
