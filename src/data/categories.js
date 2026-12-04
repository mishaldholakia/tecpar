// Research areas used to group the Ames stories. `color` maps to a Carbon tag colour.
export const categories = [
  { id: 'exploration', label: 'Moon & Mars exploration', color: 'blue' },
  { id: 'science', label: 'Space science', color: 'purple' },
  { id: 'aeronautics', label: 'Aeronautics', color: 'teal' },
  { id: 'technology', label: 'Spacecraft technology', color: 'cyan' },
  { id: 'biology', label: 'Space biology', color: 'green' },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]))

// Figures quoted directly in the Ames "2025 in Review" article.
export const keyFigures = [
  { value: '2027', label: 'Year Blue Origin is due to deliver VIPER to the Moon’s South Pole', storyId: 'viper-gets-a-ride-to-the-moon-s-south-pole' },
  { value: '75+ mi', label: 'Distance cargo drones flew beyond visual line of sight across North Dakota', storyId: 'pushing-the-boundaries-of-autonomous-cargo-drones' },
  { value: '48M mi', label: 'Distance from Earth of the BioSentinel CubeSat, three years into its mission', storyId: 'happy-third-anniversary-to-biosentinel-deep-space-mission' },
  { value: '100', label: 'Spacecraft computers in the test racks for Distributed Spacecraft Autonomy', storyId: 'enabling-satellite-swarms-for-future-astronauts' },
  { value: '~6 yrs', label: 'Time the first BioNutrients experiment was tested aboard the space station', storyId: 'space-fermented-foods-make-vital-nutrients' },
  { value: '30 µm', label: 'Width of the Bennu asteroid fragment studied under an electron microscope', storyId: 'new-discoveries-in-early-solar-system-samples' },
]
