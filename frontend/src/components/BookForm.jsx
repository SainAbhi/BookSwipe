import { useState } from "react";
import "./BookForm.css";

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

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }));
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
        <form className="book-form" onSubmit={handleSubmit}>
            <div className="form-section-heading">
                <h3>Basic Information</h3>
                <p>Tell readers about your book.</p>
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="title">Book Title *</label>
                    <input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter book title"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="author">Author *</label>
                    <input
                        id="author"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        placeholder="Enter author name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="genre">Genre *</label>
                    <input
                        id="genre"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        placeholder="e.g. Fantasy, Mystery"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="language">Language *</label>
                    <input
                        id="language"
                        name="language"
                        value={formData.language}
                        onChange={handleChange}
                        placeholder="e.g. English"
                        required
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="premise">Spoiler-free Premise *</label>
                <textarea
                    id="premise"
                    name="premise"
                    value={formData.premise}
                    onChange={handleChange}
                    placeholder="Give readers a short introduction without spoilers..."
                    rows="3"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="fullDescription">Full Description *</label>
                <textarea
                    id="fullDescription"
                    name="fullDescription"
                    value={formData.fullDescription}
                    onChange={handleChange}
                    placeholder="Provide a detailed description of your book..."
                    rows="6"
                    required
                />
            </div>

            <div className="form-section-heading">
                <h3>Publication Details</h3>
                <p>Provide information about the book's publication.</p>
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="publishedYear">Published Year *</label>
                    <input
                        id="publishedYear"
                        type="number"
                        name="publishedYear"
                        value={formData.publishedYear}
                        onChange={handleChange}
                        placeholder="e.g. 2024"
                        min="1"
                        max="9999"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="publisher">Publisher *</label>
                    <input
                        id="publisher"
                        name="publisher"
                        value={formData.publisher}
                        onChange={handleChange}
                        placeholder="Enter publisher name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="isbn">ISBN</label>
                    <input
                        id="isbn"
                        name="isbn"
                        value={formData.isbn}
                        onChange={handleChange}
                        placeholder="Enter ISBN-10 or ISBN-13"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="pages">Number of Pages *</label>
                    <input
                        id="pages"
                        type="number"
                        name="pages"
                        value={formData.pages}
                        onChange={handleChange}
                        placeholder="e.g. 320"
                        min="1"
                        required
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="coverImage">Cover Image URL *</label>
                <input
                    id="coverImage"
                    type="url"
                    name="coverImage"
                    value={formData.coverImage}
                    onChange={handleChange}
                    placeholder="https://example.com/book-cover.jpg"
                    required
                />
                <small>Enter a publicly accessible image URL.</small>
            </div>

            <button
                type="submit"
                className="book-form-submit"
                disabled={submitting}
            >
                {submitting ? "Submitting..." : "Submit Book"}
            </button>
        </form>
    );
}

export default BookForm;