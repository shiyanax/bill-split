import React from 'react';
import Button from './Button';

/**
 * @param {Object} props
 * @param {import('../data').Friend} props.friend - The friend object
 * @param {Function} props.onSelection - Function to select a friend
 * @param {import('../data').Friend|null} props.selectedFriend - Currently selected friend
 */
function Friend({ friend, onSelection, selectedFriend }) {
  const isSelected = selectedFriend?.id === friend.id;

  const handleClick = () => {
    onSelection(friend);
  };
  return (
    <li className={isSelected ? 'selected' : ''}>
      <img
        src={friend.image}
        alt={friend.name}
      />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (
        <p className='red'>
          You owe {friend.name} MVR {Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance > 0 && (
        <p className='green'>
          {friend.name} owes you MVR {Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}
      <Button onClick={handleClick}>
        {isSelected ? 'Close' : 'Select'}
      </Button>
    </li>
  );
}

export default Friend;
