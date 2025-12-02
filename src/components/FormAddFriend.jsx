import React, { useState } from 'react';
import Button from './Button';
import defaultImg from '../assets/default.jpg';

/**
 * @param {Object} props
 * @param {Function} props.onAddFriend - Function to add a new friend
 */
function FormAddFriend({ onAddFriend }) {
  const [name, setName] = useState('');
  const [image, setImage] = useState(defaultImg);

  /**
   * @param {Event} e - File input change event
   */
  function handleImageUpload(e) {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const imageURL = URL.createObjectURL(selectedFile);
    setImage(imageURL);
  }

  /**
   * @param {Event} e - Form submit event
   */
  function handleSubmit(e) {
    e.preventDefault();

    if (!name) return;

    const newFriend = {
      id: crypto.randomUUID(),
      name,
      image,
      balance: 0,
    };
    console.log(newFriend);

    onAddFriend(newFriend);

    // Reset form
    setName('');
    setImage(defaultImg);
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>👫 Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>🌄 Image (optional)</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
      />

      <Button>Add</Button>
    </form>
  );
}

export default FormAddFriend;
