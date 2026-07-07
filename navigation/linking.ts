// navigation/linking.ts
import { LinkingOptions } from '@react-navigation/native';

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