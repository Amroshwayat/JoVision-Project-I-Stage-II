
export type SavedMedia = {
  path: string;
  name: string;
  savedAt: number;
};



import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';

const MEDIA_KEY = 'JOVISION_MEDIA';
const APP_DIR = RNFS.DocumentDirectoryPath + '/JoVisionMedia';

export async function ensureAppDir() {
  if (!(await RNFS.exists(APP_DIR))) await RNFS.mkdir(APP_DIR);
}

export async function saveMedia(tempPath: string, filename: string) {
  await ensureAppDir();
  const dest = `${APP_DIR}/${filename}`;
  await RNFS.moveFile(tempPath.replace('file://', ''), dest);
  const list = await getSavedMedia();
  list.unshift({ path: 'file://' + dest, name: filename, savedAt: Date.now() });
  await AsyncStorage.setItem(MEDIA_KEY, JSON.stringify(list));
  return dest;
}

export async function deleteMedia(path: string): Promise<void> {
  const fsPath = path.replace('file://', '');
  if (await RNFS.exists(fsPath)) await RNFS.unlink(fsPath);

  let list: SavedMedia[] = await getSavedMedia();
  list = list.filter((i: SavedMedia) => i.path !== path); 
  await AsyncStorage.setItem(MEDIA_KEY, JSON.stringify(list));
}
export async function getSavedMedia() {
  const raw = await AsyncStorage.getItem(MEDIA_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}
