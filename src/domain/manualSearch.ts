import { FIESTA_MANUAL_SECTIONS } from '../db/manualDatabase';
import { FIESTA_FUSES } from '../db/fusesDatabase';
import { FIESTA_DASHBOARD_LIGHTS } from '../db/dashboardLightsDatabase';
import { FIESTA_QUICK_GUIDES } from '../db/quickGuidesDatabase';

export interface SearchResultItem {
  id: string;
  category: 'Manual' | 'Fusíveis' | 'Luzes do Painel' | 'Guias Rápidos';
  title: string;
  subtitle: string;
  snippet: string;
  page?: number | string;
  type: 'manual_section' | 'fuse' | 'light' | 'guide';
  target_id: string;
  icon?: string;
  badge?: string;
}

export function searchManualOffline(query: string): SearchResultItem[] {
  if (!query || query.trim().length < 2) {
    return [];
  }

  const cleanQuery = query.toLowerCase().trim();
  const results: SearchResultItem[] = [];

  // 1. Search Manual Sections & Subsections
  FIESTA_MANUAL_SECTIONS.forEach(sec => {
    if (sec.title.toLowerCase().includes(cleanQuery) || sec.description.toLowerCase().includes(cleanQuery) || (sec.content && sec.content.toLowerCase().includes(cleanQuery))) {
      results.push({
        id: `man-sec-${sec.id}`,
        category: 'Manual',
        title: sec.title,
        subtitle: sec.description,
        snippet: sec.content ? sec.content.slice(0, 140) + '...' : sec.description,
        page: sec.page_range,
        type: 'manual_section',
        target_id: sec.id,
        icon: sec.icon
      });
    }

    sec.subsections?.forEach(sub => {
      if (sub.title.toLowerCase().includes(cleanQuery) || sub.text.toLowerCase().includes(cleanQuery)) {
        results.push({
          id: `man-sub-${sub.id}`,
          category: 'Manual',
          title: sub.title,
          subtitle: `${sec.title} • Pág. ${sub.page}`,
          snippet: sub.text.slice(0, 140) + '...',
          page: sub.page,
          type: 'manual_section',
          target_id: sec.id,
          icon: 'BookOpen'
        });
      }
    });
  });

  // 2. Search Fuses
  FIESTA_FUSES.forEach(fuse => {
    const locName = fuse.box_location === 'engine' ? 'Compartimento do motor' : fuse.box_location === 'cabin' ? 'Interna (Porta-luvas)' : 'Bateria';
    if (
      fuse.circuit_name.toLowerCase().includes(cleanQuery) || 
      fuse.description.toLowerCase().includes(cleanQuery) || 
      `fusivel ${fuse.number}`.includes(cleanQuery) || 
      `fusível ${fuse.number}`.includes(cleanQuery) ||
      `${fuse.rating_amps}a`.includes(cleanQuery)
    ) {
      results.push({
        id: `fuse-${fuse.id}`,
        category: 'Fusíveis',
        title: `Fusível ${fuse.number.toString().padStart(2, '0')} (${fuse.rating_amps}A) - ${fuse.circuit_name}`,
        subtitle: locName,
        snippet: fuse.description,
        type: 'fuse',
        target_id: fuse.id,
        badge: `${fuse.rating_amps}A`,
        icon: 'Zap'
      });
    }
  });

  // 3. Search Dashboard Lights
  FIESTA_DASHBOARD_LIGHTS.forEach(light => {
    if (
      light.name.toLowerCase().includes(cleanQuery) ||
      light.meaning.toLowerCase().includes(cleanQuery) ||
      light.action_recommended.toLowerCase().includes(cleanQuery) ||
      `luz ${light.name}`.toLowerCase().includes(cleanQuery)
    ) {
      results.push({
        id: `light-${light.id}`,
        category: 'Luzes do Painel',
        title: `Luz: ${light.name}`,
        subtitle: `Gravidade: ${light.severity} • Pág. ${light.manual_page}`,
        snippet: light.meaning,
        page: light.manual_page,
        type: 'light',
        target_id: light.id,
        badge: light.severity,
        icon: 'AlertTriangle'
      });
    }
  });

  // 4. Search Quick Guides
  FIESTA_QUICK_GUIDES.forEach(guide => {
    if (
      guide.title.toLowerCase().includes(cleanQuery) ||
      guide.thumbnail_desc.toLowerCase().includes(cleanQuery) ||
      guide.steps.some(s => s.toLowerCase().includes(cleanQuery))
    ) {
      results.push({
        id: `guide-${guide.id}`,
        category: 'Guias Rápidos',
        title: guide.title,
        subtitle: `${guide.category} • ${guide.location}`,
        snippet: guide.steps[0] || guide.thumbnail_desc,
        page: guide.manual_reference,
        type: 'guide',
        target_id: guide.id,
        icon: guide.icon
      });
    }
  });

  return results;
}
