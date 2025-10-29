import { useEffect, useState } from 'react';
import { getCourses} from '../api/courseApi';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses().then(res => setCourses(res.data.data || res.data));
  }, []);


  return (
    <div className="max-w-4xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Danh sách khóa học</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {courses.map(c => (
          <div key={c.id} className="p-4 border border-gray-200 rounded-md shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold text-gray-800">{c.title}</h3>
            <Link
              to={`/notes?courseId=${c.id}`}
              className="text-blue-600 hover:underline text-sm"
            >
              Xem ghi chú →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
