export interface EventCardProps {
  title: string;
  date: string;
  location: string;
  type: string;
  onCheckIn?: () => void;
}

export default function EventCard({ title, date, location, type, onCheckIn }: EventCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4 flex flex-col gap-2">
      <div className="flex flex-row justify-between items-center">
        <div>
          <h2 className="text-lg font-bold">{title}</h2>
          <div className="text-gray-500 text-sm">{date} | {location}</div>
        </div>
        <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700 font-bold uppercase">{type}</span>
      </div>
      {onCheckIn && (
        <button
          className="mt-2 bg-green-600 hover:bg-green-700 text-white py-1 px-4 rounded"
          onClick={onCheckIn}
        >
          Fazer Check-in
        </button>
      )}
    </div>
  );
}