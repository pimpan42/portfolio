import { createContext, useContext } from 'react';

export const Lang = createContext('th');

// ใช้แบบ t('ข้อความไทย', 'English text')
export function useT() {
  const en = useContext(Lang) === 'en';
  return (th, english) => (en ? english : th);
}
