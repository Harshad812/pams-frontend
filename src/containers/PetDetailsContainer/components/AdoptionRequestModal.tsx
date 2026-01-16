import { useState } from 'react';
import { Button, Modal } from '../../../components';

interface AdoptionRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  petName: string;
  onSubmit: (message: string) => void;
  isSubmitting: boolean;
}

export const AdoptionRequestModal = ({
  isOpen,
  onClose,
  petName,
  onSubmit,
  isSubmitting,
}: AdoptionRequestModalProps) => {
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (message.trim()) {
      onSubmit(message);
    } else {
      alert(
        'Please enter a message explaining why you want to adopt this pet.',
      );
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Adopt ${petName}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <p className="text-gray-600">
          Please tell us a bit about why you want to adopt {petName}. We want to
          ensure our pets go to loving homes!
        </p>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-h-[120px]"
          placeholder="I would love to adopt because..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
    </Modal>
  );
};
