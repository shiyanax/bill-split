import { useState, useEffect } from 'react';
import FriendList from './components/FriendList';
import FormAddFriend from './components/FormAddFriend';
import Button from './components/Button';
import FormSplitbill from './components/FormSplitbill';
import ClearDataButton from './components/ClearDataButton';
import initialFriends from './data';

// Load friends from localStorage or use initial data
function loadFriendsFromStorage() {
  try {
    const stored = localStorage.getItem('bill-split-friends');
    return stored ? JSON.parse(stored) : initialFriends;
  } catch (error) {
    console.error('Error loading friends from localStorage:', error);
    return initialFriends;
  }
}

// Save friends to localStorage
function saveFriendsToStorage(friends) {
  try {
    localStorage.setItem('bill-split-friends', JSON.stringify(friends));
  } catch (error) {
    console.error('Error saving friends to localStorage:', error);
  }
}

export default function App() {
  /** @type {import('./data').Friend[]} */
  const [friends, setFriends] = useState(() => loadFriendsFromStorage());
  const [showAddFriend, setShowAddFriend] = useState(false);
  /** @type {import('./data').Friend|null} */
  const [selectedFriend, setSelectedFriend] = useState(null);

  // Save friends to localStorage whenever friends change
  useEffect(() => {
    saveFriendsToStorage(friends);
  }, [friends]);

  /**
   * @param {import('./data').Friend} friend - The friend to select
   */
  function handleSelection(friend) {
    setSelectedFriend(friend);
  }

  /**
   * @param {Omit<import('./data').Friend, 'id'>} newFriend - New friend data without ID
   */
  function handleAddFriend(newFriend) {
    setFriends(friends => [...friends, newFriend]);
    setShowAddFriend(false); // Close the form after adding
  }

  function handleShowAddFriend() {
    setShowAddFriend(show => !show);
  }

  function handleSplitBill(value) {
    // Update the selected friend's balance
    setFriends(friends =>
      friends.map(friend =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setSelectedFriend(null); // Clear selection
  }

  // Function to clear all data and reset to initial state
  function clearAllData() {
    if (
      window.confirm(
        'Are you sure you want to clear all data? This will remove all friends and balances.'
      )
    ) {
      setFriends(initialFriends);
      setSelectedFriend(null);
      setShowAddFriend(false);
      localStorage.removeItem('bill-split-friends');
    }
  }

  return (
    <div>
      <h1>Split the bill</h1>
      <div className='app'>
        <div className='sidebar'>
          <FriendList
            selectedFriend={selectedFriend}
            friends={friends}
            onSelection={handleSelection}
          />

          {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}

          <Button onClick={handleShowAddFriend}>
            {showAddFriend ? 'Close' : 'Add Friend'}
          </Button>

          <ClearDataButton onClearData={clearAllData} />
        </div>
        {selectedFriend && (
          <FormSplitbill
            selectedFriend={selectedFriend}
            onSplitBill={handleSplitBill}
          />
        )}
      </div>
    </div>
  );
}
