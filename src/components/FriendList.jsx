import React from 'react';
import Friend from './Friend';

/**
 * @param {Object} props
 * @param {import('../data').Friend[]} props.friends - Array of friend objects
 * @param {Function} props.onSelection - Function to select a friend
 * @param {import('../data').Friend|null} props.selectedFriend - Currently selected friend
 */
function FriendList({ friends, onSelection, selectedFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          key={friend.id}
          friend={friend}
          onSelection={onSelection}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
}

export default FriendList;
