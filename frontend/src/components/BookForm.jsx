import { useState } from "react";

function BookForm({ onSubmit, submitting }) {

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        genre: "",
        premise: "",
        publishedYear: "",
        language: "",
        coverImage: "",
        fullDescription: "",
        publisher: "",
        isbn: "",
        pages: ""
    });

    function handleChange(event) {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleSubmit(event) {

        event.preventDefault();

        onSubmit({
            ...formData,
            publishedYear: Number(formData.publishedYear),
            pages: Number(formData.pages)
        });
    }

    return (
        <form onSubmit={handleSubmit}>

            <label>Book Title</label>
            <input name="title" value={formData.title}
                onChange={handleChange} required />

            <label>Author</label>
            <input name="author" value={formData.author}
                onChange={handleChange} required />

            <label>Genre</label>
            <input name="genre" value={formData.genre}
                onChange={handleChange} required />

            <label>Premise</label>
            <textarea name="premise" value={formData.premise}
                onChange={handleChange} required />

            <label>Published Year</label>
            <input type="number" name="publishedYear"
                value={formData.publishedYear}
                onChange={handleChange} required />

            <label>Language</label>
            <input name="language" value={formData.language}
                onChange={handleChange} required />

            <label>Cover Image URL</label>
            <input name="coverImage" value={formData.coverImage}
                onChange={handleChange} required />

            <label>Full Description</label>
            <textarea name="fullDescription"
                value={formData.fullDescription}
                onChange={handleChange} required />

            <label>Publisher</label>
            <input name="publisher" value={formData.publisher}
                onChange={handleChange} required />

            <label>ISBN</label>
            <input name="isbn" value={formData.isbn}
                onChange={handleChange} required />

            <label>Number of Pages</label>
            <input type="number" name="pages"
                value={formData.pages}
                onChange={handleChange} required />

            <button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Book"}
            </button>

        </form>
    );
}

export default BookForm;
