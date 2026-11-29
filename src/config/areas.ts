// Research areas, in display order. Add or rename an area by editing one line.
// showOnHome: false until Dr. Shehata approves the area.
export const areas = [
  { id: 'aerial', title: 'Aerial Surveillance', showOnHome: true },
  { id: 'health', title: 'Biomedical and Health', showOnHome: true },
  { id: 'agriculture', title: 'Agriculture Automation', showOnHome: true },
  { id: 'community', title: 'Community Resiliency', showOnHome: true },
  { id: 'core-methods', title: 'Core Vision Methods', showOnHome: false },
  { id: 'other', title: 'Other projects', showOnHome: false },
] as const;

export const areaIds = areas.map((area) => area.id);
