import React, { useState } from 'react';
import Button from './Button';

/**
 * @param {Object} props
 * @param {import('../data').Friend} props.selectedFriend - The currently selected friend
 * @param {Function} props.onSplitBill - Function to handle bill splitting
 */
function FormSplitbill({ selectedFriend, onSplitBill }) {
  const [bill, setBill] = useState('');
  const [paidByUser, setPaidByUser] = useState('');
  const paidByFriend = bill ? bill - paidByUser : '';
  const [whoIsPaying, setWhoIsPaying] = useState('user');

  /**
   * @param {Event} e - Form submit event
   */
  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !paidByUser) return;

    const value = whoIsPaying === 'user' ? paidByFriend : -paidByUser;
    onSplitBill(value);
  }

  return (
    <form
      className='form-split-bill'
      onSubmit={handleSubmit}
    >
      <h2>Split a bill with {selectedFriend.name}</h2>
      <label>💰 Bill value</label>
      <input
        type='text'
        value={bill}
        onChange={e => setBill(Number(e.target.value) || '')}
      />
      <label>🫰 Your expense</label>
      <input
        type='text'
        value={paidByUser}
        onChange={e =>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value)
          )
        }
      />
      <label>🫰 {selectedFriend.name}'s expense</label>
      <input
        type='text'
        disabled
        value={paidByFriend}
      />
      <label>Who is paying the bill?</label>
      <select
        value={whoIsPaying}
        onChange={e => setWhoIsPaying(e.target.value)}
      >
        <option value='user'>You</option>
        <option value='friend'>{selectedFriend.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}

export default FormSplitbill;
