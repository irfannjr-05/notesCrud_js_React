
import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import AddNotes from "../components/AddNotes";
import NotesList from "../components/NotesList";
const Home = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: ""
  });

  // to get the notes
  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = async () => {
    try {
      let apiResponse = await axios("https://notescreator-be.onrender.com/notes");
      setNotes(apiResponse.data);
    }
    catch (error) {
      console.log(error);
    }
  };

  // to add the notes
  const addNotes = async () => {
    try {
      let today = new Date().toLocaleDateString("en-GB");

      let apiResponse = await axios.post("https://notescreator-be.onrender.com/notes", {
        ...formData,
        date: today,
        isFavorite: false,
        isDeleted: false
      });

      console.log(apiResponse.data);
      alert("Note added successfully");

      setFormData({
        title: "",
        description: ""
      });

      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  // updates the notes

  const updateNotes = async () => {
    try {
      let oldNote = notes.find((note) => note.id === editId);

      let apiResponse = await axios.put(
        `https://notescreator-be.onrender.com/notes/${editId}`,
        {
          ...formData,
          date: oldNote.date,
          isFavorite: oldNote.isFavorite,
          isDeleted: oldNote.isDeleted
        }
      );

      console.log(apiResponse.data);
      alert("Note updated successfully");

      setFormData({
        title: "",
        description: ""
      });

      setEditId(null);
      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  // submit
  const handleSubmit = () => {

    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      updateNotes();
    }
    else {
      addNotes();
    }

  };

  // delete notes
  const deleteNote = async (id) => {
    try {
      let apiResponse = await axios.patch(`https://notescreator-be.onrender.com/notes/${id}`, {
        isDeleted: true
      });

      console.log(apiResponse.data);
      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  // edit notes
  const editNote = (note) => {
    setFormData({
      title: note.title,
      description: note.description
    });

    setEditId(note.id);
  };

  // favorites 
  const toggleFavorite = async (note) => {
    try {
      let apiResponse = await axios.patch(`https://notescreator-be.onrender.com/notes/${note.id}`, {
        isFavorite: !note.isFavorite
      });

      console.log(apiResponse.data);
      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  //search notess
  const filteredNotes = notes.filter((note) =>
    !note.isDeleted &&
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black p-5 md:p-10">

      <div className="max-w-6xl mx-auto">

        <Header />

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-xl font-semibold text-gray-100">
            All Notes ({filteredNotes.length})
          </h2>

          <button
            onClick={() => {
              setFormData({ title: "", description: "" });
              setEditId(null);
            }}
            className="bg-purple-600 text-white px-5 py-3 rounded-xl"
          >
            + Add Note
          </button>

        </div>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <AddNotes
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          editId={editId}
          setEditId={setEditId}
        />

        <NotesList
          notes={filteredNotes}
          deleteNote={deleteNote}
          editNote={editNote}
          toggleFavorite={toggleFavorite}
        />

      </div>

    </div>
  );
};

export default Home;
