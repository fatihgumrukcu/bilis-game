import { Audio } from 'expo-av';

export interface SoundFile {
  uri: string;
  name: string;
}

export class AudioManager {
  private static instance: AudioManager;
  private sounds: Map<string, Audio.Sound> = new Map();
  private isInitialized = false;

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: false,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
      this.isInitialized = true;
    } catch (error) {
      console.error('Error initializing audio:', error);
      throw error;
    }
  }

  async loadSound(key: string, uri: string): Promise<void> {
    try {
      const { sound } = await Audio.Sound.createAsync({ uri });
      this.sounds.set(key, sound);
    } catch (error) {
      console.error(`Error loading sound ${key}:`, error);
      throw error;
    }
  }

  async playSound(key: string, options?: { volume?: number; loop?: boolean }): Promise<void> {
    const sound = this.sounds.get(key);
    if (!sound) {
      console.warn(`Sound ${key} not found`);
      return;
    }

    try {
      await sound.setVolumeAsync(options?.volume || 1.0);
      if (options?.loop) {
        await sound.setIsLoopingAsync(true);
      }
      await sound.replayAsync();
    } catch (error) {
      console.error(`Error playing sound ${key}:`, error);
    }
  }

  async stopSound(key: string): Promise<void> {
    const sound = this.sounds.get(key);
    if (!sound) return;

    try {
      await sound.stopAsync();
    } catch (error) {
      console.error(`Error stopping sound ${key}:`, error);
    }
  }

  async unloadSound(key: string): Promise<void> {
    const sound = this.sounds.get(key);
    if (!sound) return;

    try {
      await sound.unloadAsync();
      this.sounds.delete(key);
    } catch (error) {
      console.error(`Error unloading sound ${key}:`, error);
    }
  }

  async unloadAllSounds(): Promise<void> {
    const unloadPromises = Array.from(this.sounds.keys()).map(key => 
      this.unloadSound(key)
    );
    await Promise.all(unloadPromises);
  }
}

export const audioManager = AudioManager.getInstance();
