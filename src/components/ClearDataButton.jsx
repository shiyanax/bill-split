import Button from './Button';

/**
 * @param {Object} props
 * @param {Function} props.onClearData - Function to clear all data
 */
function ClearDataButton({ onClearData }) {
  return (
    <div className="clear-data-container">
      <Button onClick={onClearData}>Clear All Data</Button>
    </div>
  );
}

export default ClearDataButton;
