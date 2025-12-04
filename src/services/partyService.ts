import { TeamPizza } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

export const sendToGoogleSheets = async (pizza: TeamPizza): Promise<boolean> => {
  if (!GOOGLE_SCRIPT_URL) return false;
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pizza)
    });
    return true;
  } catch (error) {
    return false;
  }
};