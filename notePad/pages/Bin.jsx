
import React, { useEffect, useState } from "react";
import axios from "axios";

import Header from "../components/Header";
import NotesList from "../components/NotesList";
const Bin = () => {
  const [notes, setNotes] = useState([]);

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

  const restoreNote = async (id) => {
    try {
      let apiResponse = await axios.patch(
        `https://notescreator-be.onrender.com/notes/${id}`,
        {
          isDeleted: false
        }
      );
      console.log(apiResponse.data);
      alert("Note restored successfully");
      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  const permanentDelete = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://notescreator-be.onrender.com/notes/${id}`
      );

      console.log(apiResponse.data);
      alert("Note permanently deleted");

      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  const deletedNotes = notes.filter((note) => note.isDeleted);

  return (
    <div className="min-h-screen bg-black p-5 md:p-10">

      <div className="max-w-6xl mx-auto">

        <Header />

        <h2 className="text-xl font-semibold text-gray-100 mb-5">
          <i className="fa-solid fa-trash mr-2"></i>
          Bin ({deletedNotes.length})
        </h2>

        <NotesList
          notes={deletedNotes}
          isBin={true}
          restoreNote={restoreNote}
          permanentDelete={permanentDelete}
        />

      </div>

    </div>
  );
};

export default Bin;
