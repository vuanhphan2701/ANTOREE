import { useEffect, useState } from "react";
import { getNotes, createNote, deleteNote, shareNote } from "../api/noteApi";
import { getCourseById } from "../api/courseApi";
import { useSearchParams } from "react-router-dom";
import NoteCard from "../components/notes/nodeCard.jsx";


export default function Notes() {
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get("courseId") || 1;
  const [courseTitle, setCourseTitle] = useState("");
  const [notes, setNotes] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pageCount: 0,
  });
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ title: "", content: "", imageUrl: "" });

  // --- LOAD DATA ---
  async function load(page = 1, searchText = "") {
    const { data } = await getNotes({
      courseId,
      page,
      limit: 3,
      search: searchText,
    });
    setNotes(data.data || []);
    setPagination(data.meta.pagination);
  }

  // --- LOAD COURSE TITLE ---
  async function loadCourseTitle() {
    try {
      const res = await getCourseById(courseId);
      const course = res.data?.data || res.data;
      setCourseTitle(course.title || "Không rõ tên khóa học");
    } catch (err) {
      console.error("Không thể lấy thông tin khóa học:", err);
      setCourseTitle(`Mã #${courseId}`);
    }
  }

  // --- CREATE NOTE ---
  async function handleCreate(e) {
    e.preventDefault();
    if (!form.title.trim()) return alert("Vui lòng nhập tiêu đề!");
    await createNote({
      course_id: Number(courseId),
      title: form.title,
      content: form.content,
      image_url: form.imageUrl || null,
    });
    setForm({ title: "", content: "", imageUrl: "" });
    await load();
  }

  // --- DELETE NOTE ---
  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa ghi chú này?")) return;
    await deleteNote(id);
    await load(pagination.page, search);
  }

  // --- SHARE NOTE ---
  async function handleShare(id) {
    try {
    const { data } = await shareNote(id);
    const shareLink = data.data.shareLink; 
    window.open(shareLink, "_blank");
  } catch (error) {
    console.error("Lỗi chia sẻ:", error);
    alert("Không thể tạo liên kết chia sẻ. Vui lòng thử lại!");
  }
  }

  // --- HANDLE SEARCH ---
  function handleSearch(e) {
    e.preventDefault();
    load(1, search);
  }

  useEffect(() => {
    load();
    loadCourseTitle();
  }, [courseId]);

  return (
    <div className="max-w-5xl mx-auto py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Quản lý ghi chú cho khóa học {courseTitle}
      </h2>

      {/* --- FORM TẠO GHI CHÚ --- */}
      <form
        onSubmit={handleCreate}
        className="bg-white p-6 rounded-xl shadow-md mb-10 grid gap-3"
      >
        <h3 className="font-semibold text-lg text-gray-700">Thêm ghi chú mới</h3>
        <input
          placeholder="Tiêu đề..."
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Nội dung..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <input
          placeholder="URL hình minh họa (tùy chọn)"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-green-600 hover:bg-green-700 text-white py-2 rounded-md transition">
          Thêm ghi chú
        </button>
      </form>

      {/* --- FORM TÌM KIẾM --- */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="Tìm kiếm theo tiêu đề..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition">
          Tìm
        </button>
      </form>

      {/* --- DANH SÁCH GHI CHÚ --- */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.length === 0 && (
          <p className="text-gray-500 italic col-span-full text-center">
            Không có ghi chú nào được tìm thấy.
          </p>
        )}
        {notes.map((n) => (
          <NoteCard
            key={n.id}
            note={n}
            onDelete={handleDelete}
            onShare={handleShare}
          />
        ))}
      </div>

      {/* --- PHÂN TRANG --- */}
      {pagination.pageCount > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: pagination.pageCount }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => load(pageNum, search)}
              className={`px-4 py-2 rounded-md transition ${pagination.page === pageNum
                ? "bg-blue-600 text-white font-semibold"
                : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
