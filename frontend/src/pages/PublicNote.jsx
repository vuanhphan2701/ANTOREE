import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPublicNote } from '../api/noteApi';

export default function PublicNote() {
  const { token } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    getPublicNote(token).then(res => setNote(res.data.data));
  }, [token]);

  if (!note) return <div>Note không tồn tại hoặc bị tắt chia sẻ.</div>;

  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
    </div>
  );
}
