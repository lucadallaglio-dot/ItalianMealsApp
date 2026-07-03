import AsyncStorage from "@react-native-async-storage/async-storage";

export const FAVORITES_KEY = "app:v1:favs";

/**
 * Carica la lista di idMeal preferiti da AsyncStorage.
 * Gestisce due edge case:
 * - chiave assente (primo avvio) -> array vuoto
 * - JSON corrotto -> array vuoto, senza crash
 */
export async function loadFavoriteIds(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);

    if (raw === null) {
      return [];
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch (error) {
    console.warn("Preferiti corrotti, reset a lista vuota:", error);
    return [];
  }
}

/**
 * Salva l'intero array di idMeal preferiti (sovrascrive).
 */
export async function saveFavoriteIds(ids: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch (error) {
    console.warn("Errore nel salvare i preferiti:", error);
  }
}