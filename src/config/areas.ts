// Research areas, in display order. Add or rename an area by editing one line.
// summary: the text on Home, so areas shown there need one.
// showOnHome: false until Dr. Shehata approves the area.
// icon: a Lucide icon name (lucide.dev/icons), shown on project cards that have no figure yet.
export const areas = [
  {
    id: 'aerial',
    title: 'Aerial Surveillance',
    icon: 'Drone',
    showOnHome: true,
    summary:
      'Drone autonomy in GPS-denied environments, 3D surface reconstruction and robust object tracking.',
  },
  {
    id: 'health',
    title: 'Biomedical and Health',
    icon: 'HeartPulse',
    showOnHome: true,
    summary:
      'Disease detection from medical images, scanner quality control and hand-hygiene monitoring.',
  },
  {
    id: 'agriculture',
    title: 'Agriculture Automation',
    icon: 'Sprout',
    showOnHome: true,
    summary:
      'Crop and vineyard monitoring, fruit phenotyping and disease control for Okanagan farms.',
  },
  {
    id: 'community',
    title: 'Community Resiliency',
    icon: 'Users',
    showOnHome: true,
    summary:
      'Wildfire detection and modelling, smart-city traffic monitoring and public safety.',
  },
  {
    id: 'core-methods',
    title: 'Core Vision Methods',
    icon: 'ScanEye',
    showOnHome: false,
  },
  { id: 'other', title: 'Other projects', icon: 'Shapes', showOnHome: false },
] as const;

export const areaIds = areas.map((area) => area.id);
