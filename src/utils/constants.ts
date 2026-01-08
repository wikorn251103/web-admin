export const TRAINING_TYPES = [
  'Easy',
  'Interval',
  'Threshold',
  'Long Run',
  'Rest Day',
  'Race Day',
  'Speed Work',
  'Recovery'
] as const;

export const TYPE_COLORS: { [key: string]: string } = {
  'Easy': 'bg-green-100 text-green-800',
  'Interval': 'bg-orange-100 text-orange-800',
  'Threshold': 'bg-red-100 text-red-800',
  'Long Run': 'bg-blue-100 text-blue-800',
  'Rest Day': 'bg-gray-100 text-gray-800',
  'Speed Work': 'bg-purple-100 text-purple-800',
  'Recovery': 'bg-teal-100 text-teal-800'
};

export const WEEK_OPTIONS = [1, 2, 3, 4] as const;