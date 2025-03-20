import {defineRouting} from 'next-intl/routing';

export const SUPPORTED_LOCALES = ["en", "ru", "uk", "be", "pl", "ka", "tr", "de"];
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: SUPPORTED_LOCALES,
 
  // Used when no locale matches
  defaultLocale: 'en'
});