// components/NoteCard.jsx
export default function NoteCard({ note, onDelete, onShare, isPublic = false }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-md transition overflow-hidden">
      {note.imageUrl && (
        <img
          src={note.image_url}
          alt={note.title}
          className="h-40 w-full object-cover"
        />
      )}
      <div className="p-4">
        <h4 className="text-lg font-semibold text-gray-800">{note.title}</h4>
        <p className="text-gray-700 mt-1 line-clamp-3">{note.content}</p>

        {!isPublic && (
          <div className="flex gap-3 mt-4 text-sm">
            <button
              onClick={() => onDelete(note.id)}
              className="text-red-600 hover:underline"
            >
              Xóa
            </button>
            <button
              onClick={() => onShare(note.id)}
              className="text-blue-600 hover:underline"
            >
              Chia sẻ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
