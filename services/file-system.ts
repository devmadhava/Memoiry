import * as FileSystem from 'expo-file-system';

/**
 * Checks if a local file exists at the given URI. (To be run in a try-catch / promise resolve block).
 * 
 * @param uri The local URI of the file to check.
 * 
 * @returns A boolean indicating whether the file exists or not.
 */
export async function doesFileExist(uri: string): Promise<boolean> {
  const fileInfo = await FileSystem.getInfoAsync(uri);
  return fileInfo.exists;
}
