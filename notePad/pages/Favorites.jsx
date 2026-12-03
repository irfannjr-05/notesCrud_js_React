
import React, { useEffect, useState } from "react";
import axios from "axios";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import NotesList from "../components/NotesList";

const Favorites = () => {

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  // get notes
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

  //remove from notes
  const toggleFavorite = async (note) => {
    try {
      let apiResponse = await axios.patch(
        `https://notescreator-be.onrender.com/notes/${note.id}`,
        {
          isFavorite: false
        }
      );

      console.log(apiResponse.data);
      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  const deleteNote = async (id) => {
    try {
      let apiResponse = await axios.patch(
        `https://notescreator-be.onrender.com/notes/${id}`,
        {
          isDeleted: true
        }
      );
      console.log(apiResponse.data);
      getNotes();
    }
    catch (error) {
      console.log(error);
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.isFavorite &&
    !note.isDeleted &&
    note.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="min-h-screen bg-black p-5 md:p-10">
      <div className="max-w-6xl mx-auto">
        <Header />
        <h2 className="text-xl font-semibold text-gray-100 mb-5">
          ★ My Favorites ({filteredNotes.length})
        </h2>
        <SearchBar
          search={search}
          setSearch={setSearch}
        />
        <NotesList
          notes={filteredNotes}
          deleteNote={deleteNote}
          toggleFavorite={toggleFavorite}
        />
      </div>
    </div>
  );
};
export default Favorites;
