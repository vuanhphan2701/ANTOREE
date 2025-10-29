import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axiosInstance";
import NoteCard from "../components/NoteCard";

export default function PublicNote() {
  const { shareId } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNote() {
      try {
        const res = await axios.get(`/notes/public/${shareId}`);
        setNote(res.data.data);
      } catch (err) {
        console.error(err);
        setNote(null);
      } finally {
        setLoading(false);
      }
    }
    fetchNote();
  }, [shareId]);

  if (loading)
    return <div className="text-center py-10 text-gray-500">Đang tải...</div>;

  if (!note)
    return (
      <div className="text-center py-10 text-red-500">
        Không tìm thấy ghi chú hoặc liên kết không hợp lệ.
      </div>
    );

  return (
    <div className="max-w-md mx-auto py-10">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        📘 Ghi chú công khai
      </h2>
      <NoteCard note={note} isPublic /> {/* Tái sử dụng giao diện */}
    </div>
  );
}
