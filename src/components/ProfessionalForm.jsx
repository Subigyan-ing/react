import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};

  if (form.name.trim() === "") {
    errors.name = "Name is required";
  }

  if (form.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters";
  }

  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (form.description.trim().length < 20) {
    errors.description = "Please write at least 20 characters";
  }

  return errors;
}

function ProfessionalForm({ initialValues, isEditing, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit(form);
    setForm(initialValues);
    setErrors({});
  }

  return (
    <form className="professional-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">
        {isEditing ? "Edit professional" : "Add a professional"}
      </h2>

      <div className="form-row">
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="form-input"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name ? <span className="form-error">{errors.name}</span> : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          className="form-input"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title ? (
          <span className="form-error">{errors.title}</span>
        ) : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email ? (
          <span className="form-error">{errors.email}</span>
        ) : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="form-input form-textarea"
          rows={4}
          value={form.description}
          onChange={handleChange}
        />
        {errors.description ? (
          <span className="form-error">{errors.description}</span>
        ) : null}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Save Changes" : "Add Professional"}
        </button>

        {isEditing ? (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default ProfessionalForm;
