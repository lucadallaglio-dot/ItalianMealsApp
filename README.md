# Italian Meals App

**Autore:** Luca Dall'Aglio
**Corso:** WMD - React Native (ITS ICT Piemonte)
**Progetto:** ItalianMealsApp - Progetto individuale

App **Expo/React Native** che mostra ricette di piatti italiani tramite [TheMealDB](https://www.themealdb.com/). L'app implementa login mock, navigazione con deep linking, chiamate API con gestione stati (loading/error/success/empty), preferiti persistenti, stato globale, tema, e accessibilità di base.

---

## Installazione e avvio

Prerequisiti:
- **Node.js LTS** installato
- **Expo Go** installato su device fisico (iOS/Android) oppure un emulatore/simulatore configurato

Passi:
 ```bash
git clone https://github.com/lucadallaglio-dot/italianmealsapp.git
 
 ```
 ```bash
npm install 
 ```
 ```bash
npx expo start/ npx expo start --web 
 ```


Una volta avviato Metro:
- premi `a` per aprire su un emulatore Android
- oppure inquadra il **QR code** con l'app **Expo Go** per aprire su device fisico

---

## API utilizzate

L'app consuma **TheMealDB** (API gratuita, uso didattico):

- Documentazione generale: https://www.themealdb.com/documentation
- Riferimento endpoint: https://www.themealdb.com/api.php

Endpoint principali:

| Endpoint | Uso |
|---|---|
| `GET /filter.php?a=Italian` | Lista piatti italiani (`idMeal`, `strMeal`, `strMealThumb`) |
| `GET /lookup.php?i={idMeal}` | Dettaglio ricetta (istruzioni, ingredienti, immagine) |

Gli errori di rete/API vengono gestiti con uno stato `error` dedicato e un pulsante **Riprova** sia nella lista che nel dettaglio.

---

## Utenti mock (login di test)

L'autenticazione è **solo locale**, senza API di login: le credenziali vengono confrontate con un array mock in `services/auth.ts`.

| Email | Password |
|---|---|
| `mario.rossi@student.it` | `React2026!` |
| `giulia.bianchi@student.it` | `Expo2026!` |
| `luca.verdi@student.it` | `Mobile2026!` |

Dopo un login corretto viene salvata la sessione (nome utente e avatar) e l'utente viene indirizzato alla lista piatti, dove compaiono **avatar rotondo + nome** in header (pattern lab 07). Con credenziali errate viene mostrato un messaggio di errore, senza crash dell'app. Il **logout**, disponibile da Impostazioni, cancella la sessione e riporta al login.

---

## Deep linking

La navigazione usa `React Navigation` con configurazione di **deep linking** in `navigation/linking.ts`:

\`\`\`ts
export const linking: LinkingOptions<any> = {
  prefixes: ['exp://', 'italianmealsapp://'],
  config: {
    screens: {
      MealsList: 'meals',
      MealDetail: 'meal/:idMeal',
      Favorites: 'favorites',
      Settings: 'settings',
    },
  },
};
\`\`\`

**Path configurati:**

| Screen | Path |
|---|---|
| Lista piatti | `meals` |
| Dettaglio piatto | `meal/:idMeal` |
| Preferiti | `favorites` |
| Impostazioni | `settings` |

**Comando di test** (con Metro avviato e app aperta, in un terminale separato):

\`\`\`bash
npx uri-scheme open "exp://127.0.0.1:8081/--/meal/52772" --android
\`\`\`

oppure su iOS:

\`\`\`bash
npx uri-scheme open "exp://127.0.0.1:8081/--/meal/52772" --ios
\`\`\`

Il link apre direttamente il **dettaglio della ricetta** con `idMeal = 52772`, recuperando i dati tramite `lookup.php?i=52772`. Se l'`idMeal` è assente o non valido, l'app mostra un messaggio di errore invece di andare in crash. Se l'utente non è autenticato al momento dell'apertura del link, viene reindirizzato prima al login.

---

## Google Doc - screenshot lab 13-22

Screenshot e breve descrizione di come ogni laboratorio (13-22) è stato applicato nell'app:

📄 **Link:** https://docs.google.com/document/d/1RXdJJVh4GlMYAngYksM9MLcUvdgkYoO3lizdgMCK36Y/edit?tab=t.gtcj4zj4mkkm#heading=h.10ahicwwp0m2

---

## Stato globale - scelta e motivazione

Per la gestione dello stato globale è stata scelta la **Context API** di React, tramite tre provider dedicati:

- `AuthContext` - sessione utente (login/logout, dati utente corrente)
- `FavoritesContext` - lista dei piatti preferiti, sincronizzata con `AsyncStorage`
- `ThemeContext` - tema chiaro/scuro dell'app

**Motivazione:** per le dimensioni e i requisiti del progetto (poche fette di stato, aggiornate con frequenza medio-bassa) la Context API è sufficiente e più semplice da mantenere rispetto a una libreria esterna come Zustand o Redux, evitando dipendenze aggiuntive. Ogni contesto è isolato per responsabilità, così da limitare i re-render a chi effettivamente consuma quel dato.

---

## Edge case gestiti

- **Errore di rete/API:** stato `error` dedicato con messaggio chiaro e pulsante **Riprova**
- **Login fallito:** credenziali non valide → messaggio di errore, nessun crash, campi restano compilati
- **Lista vuota:** se `filter.php?a=Italian` non restituisce risultati, viene mostrato uno stato `empty` invece di una lista bianca
- **Preferiti:** toggle persistito su `AsyncStorage` (`app:v1:favs`); ricaricato correttamente al riavvio dell'app
- **Deep link invalido:** `idMeal` mancante o inesistente → schermata di errore invece di crash o schermata vuota
- **Deep link su utente non loggato:** redirect al login prima di raggiungere la schermata protetta richiesta dal link

---

## Feature opzionali (lezioni 20-21)

Non implementate in questa consegna. L'app copre integralmente i requisiti obbligatori delle lezioni 1-19; le feature native (camera/geolocalizzazione) e le notifiche locali non sono state sviluppate per questa versione.

---

## Struttura del progetto

\`\`\`
italianmealsapp/
  components/     MealCard, Avatar, LoadingView, ErrorView
  types/          meals.ts           
  screens/        LoginScreen, MealsListScreen, MealDetailScreen, FavoritesScreen, SettingsScreen
  navigation/     linking.ts, AppNavigator
  services/       mealsApi.ts, auth.ts, storage.ts
  context/        AuthContext, FavoritesContext, ThemeContext
App.tsx
index.ts
PROGRESS.md
README.md
docs/screenshots/
\`\`\`

---
