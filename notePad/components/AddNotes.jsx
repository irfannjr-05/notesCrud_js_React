import React from "react";
const AddNotes = ({ formData, setFormData, handleSubmit, editId, setEditId }) => {

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-8">

      <h2 className="text-xl font-semibold text-purple-700 mb-4">
        {editId ? "Edit Note" : "Create New Note"}
      </h2>
      <input
        type="text"
        name="title"
        placeholder="Enter note title"
        value={formData.title}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg mb-3 outline-none"
      />
      <textarea
        name="description"
        placeholder="Write your note here..."
        rows="4"
        value={formData.description}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg mb-4 outline-none"
      />
      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          className="bg-purple-600 text-white px-5 py-2 rounded-lg"
        >
          {editId ? "Update Note" : "Add Note"}
        </button>
        <button
          onClick={() => {
            setFormData({ title: "", description: "" });
            setEditId(null);
          }}
          className="bg-gray-200 px-5 py-2 rounded-lg"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
export default AddNotes;
