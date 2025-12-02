import naxaaImg from './assets/naxaa.jpg';
import naffaImg from './assets/naffa.jpg';
import farhathImg from './assets/farhath.jpg';
import shiyamImg from './assets/shiyam.jpg';

/**
 * @typedef {Object} Friend
 * @property {number} id - Unique identifier for the friend
 * @property {string} name - Name of the friend
 * @property {string} image - Image URL/path for the friend
 * @property {number} balance - Balance amount with this friend
 */

/**
 * @type {Friend[]}
 */
const initialFriends = [
  {
    id: 118836,
    name: 'Naxaa',
    image: naxaaImg,
    balance: 0,
  },
  {
    id: 933372,
    name: 'Nafaa',
    image: naffaImg,
    balance: 0,
  },
  {
    id: 499476,
    name: 'Farhath',
    image: farhathImg,
    balance: 0,
  },
  {
    id: 153846,
    name: 'Shiyam',
    image: shiyamImg,
    balance: 0,
  },
];

export default initialFriends;
