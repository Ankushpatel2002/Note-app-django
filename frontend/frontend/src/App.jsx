import React, { useEffect, useState } from "react";
import axios from "axios";

// Change this to your Django API base URL
const API_URL = "http://127.0.0.1:8000";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch All Notes
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/list/`);
      setNotes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Create Note
  const createNote = async () => {
    if (!title || !content) return alert("Fill all fields");

    try {
      await axios.post(`http://127.0.0.1:8000/api/create/`, {
        title,
        content,
      });

      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.log(err);
    }
  };

  // Update Note
  const updateNote = async () => {
    if (!editId) return;

    try {
      await axios.put(`http://127.0.0.1:8000/api/update/${editId}/`, {
        title,
        content,
      });

      setEditId(null);
      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete Note
  const deleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/delete/${id}/`);
      fetchNotes();
    } catch (err) {
      console.log(err);
    }
  };

  // Set Edit Mode
  const handleEdit = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-red-200 flex items-center justify-center p-5 relative overflow-hidden">

      {/* Floating Background */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/hearts.png')]" />

      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-md relative z-10">
        <h1 className="text-3xl font-bold text-center text-pink-600 mb-4">
          🌸 Notes App 💖
        </h1>

        {/* Form */}
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded focus:outline-pink-400"
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 border rounded focus:outline-pink-400"
          />

          {editId ? (
            <button
              onClick={updateNote}
              className="w-full bg-yellow-400 text-white py-2 rounded hover:bg-yellow-500"
            >
              Update Note
            </button>
          ) : (
            <button
              onClick={createNote}
              className="w-full bg-pink-500 text-white py-2 rounded hover:bg-pink-600"
            >
              Add Note
            </button>
          )}
        </div>

        {/* Notes List */}
        <ul className="mt-5 space-y-3 max-h-60 overflow-y-auto">
          {notes.map((note) => (
            <li
              key={note.id}
              className="bg-pink-50 border rounded-lg p-3 shadow"
            >
              <h3 className="font-semibold text-pink-700">
                {note.title}
              </h3>

              <p className="text-gray-700 text-sm">
                {note.content}
              </p>

              <div className="flex justify-end gap-2 mt-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="px-3 py-1 bg-blue-400 text-white rounded text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(note.id)}
                  className="px-3 py-1 bg-red-400 text-white rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
