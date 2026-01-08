export const getDayName = (day: number): string => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  return days[day - 1] || '';
};

export const getTypeColor = (type: string): string => {
  const colors: { [key: string]: string } = {
    'Easy': 'bg-green-100 text-green-800',
    'Interval': 'bg-orange-100 text-orange-800',
    'Threshold': 'bg-red-100 text-red-800',
    'Long Run': 'bg-blue-100 text-blue-800',
    'Rest Day': 'bg-gray-100 text-gray-800',
    'Speed Work': 'bg-purple-100 text-purple-800',
    'Recovery': 'bg-teal-100 text-teal-800'
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
};