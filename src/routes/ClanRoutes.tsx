import { useState } from 'react';
import type { ClanWarData } from '../types/ClanWarData';

export async function getCurrentWarData(clanTag: string): Promise<ClanWarData> {
  const encodedTag = `%23${clanTag.replace('#', '')}`;
  const response = await fetch(`/api/coc/clans/${encodedTag}/currentwar`, {
    headers: {
      'Authorization': `Bearer ${import.meta.env.VITE_CLASH_API_TOKEN}`,
      'Accept': 'application/json'
    }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }

  return response.json();
}

