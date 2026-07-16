export const modes = {
  bus: {
    label: 'Bus', icon: '🚌', rate: 0.34, minimum: 1.75, speed: 18, carbon: 82,
    convenience: 4, benefits: ['Wide network coverage', 'Step-free options on many routes', 'Good for short urban trips'],
    limitations: ['Can be delayed by traffic', 'Crowding at peak times'],
  },
  rail: {
    label: 'Rail', icon: '🚆', rate: 0.48, minimum: 2.8, speed: 34, carbon: 41,
    convenience: 4, benefits: ['Fast for longer journeys', 'Predictable routes', 'High passenger capacity'],
    limitations: ['Higher fares', 'Disruptions can affect whole lines'],
  },
  cycling: {
    label: 'Cycling', icon: '🚲', rate: 0.08, minimum: 0, speed: 15, carbon: 5,
    convenience: 3, benefits: ['Low cost', 'Active and healthy', 'Flexible route choice'],
    limitations: ['Weather dependent', 'Needs secure parking and confidence'],
  },
  walking: {
    label: 'Walking', icon: '🚶', rate: 0, minimum: 0, speed: 4.8, carbon: 0,
    convenience: 5, benefits: ['Free', 'No waiting time', 'Health and wellbeing benefits'],
    limitations: ['Best for shorter distances', 'Weather and accessibility constraints'],
  },
};

export const locations = [
  { id: 'st-marys', name: "St Mary's University", lat: 51.4376, lon: -0.3357 },
  { id: 'twickenham', name: 'Twickenham Station', lat: 51.4506, lon: -0.3304 },
  { id: 'richmond', name: 'Richmond Station', lat: 51.4633, lon: -0.3013 },
  { id: 'kingston', name: 'Kingston Station', lat: 51.4127, lon: -0.3007 },
  { id: 'teddington', name: 'Teddington Station', lat: 51.4245, lon: -0.3321 },
  { id: 'hampton-wick', name: 'Hampton Wick Station', lat: 51.4140, lon: -0.3131 },
];

export const predefinedJourneys = [
  { from: 'st-marys', to: 'twickenham', distance: 2.2 },
  { from: 'st-marys', to: 'richmond', distance: 5.8 },
  { from: 'st-marys', to: 'kingston', distance: 6.4 },
  { from: 'st-marys', to: 'teddington', distance: 2.8 },
  { from: 'twickenham', to: 'richmond', distance: 4.3 },
  { from: 'teddington', to: 'kingston', distance: 4.0 },
];

export const fallbackStatus = [
  { id: 'district', name: 'District', status: 'Good Service', severity: 10 },
  { id: 'piccadilly', name: 'Piccadilly', status: 'Minor Delays', severity: 6 },
  { id: 'overground', name: 'London Overground', status: 'Good Service', severity: 10 },
  { id: 'elizabeth', name: 'Elizabeth line', status: 'Good Service', severity: 10 },
];

export const fallbackBikes = [
  { id: 'BikePoints_1', name: 'River Street, Clerkenwell', bikes: 9, docks: 10 },
  { id: 'BikePoints_2', name: 'Phillimore Gardens, Kensington', bikes: 5, docks: 17 },
  { id: 'BikePoints_3', name: 'Christopher Street, Liverpool Street', bikes: 12, docks: 8 },
  { id: 'BikePoints_4', name: 'St. Chad’s Street, King’s Cross', bikes: 4, docks: 18 },
];
