import { useNavigate } from 'react-router-dom';
import { Button, Modal } from '../../../components';

interface LoginRequiredModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginRequiredModal = ({
  isOpen,
  onClose,
}: LoginRequiredModalProps) => {
  const navigate = useNavigate();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Authentication Required"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => navigate('/login')}>
            Login
          </Button>
        </>
      }
    >
      <p className="text-gray-600">
        You need to be logged in to adopt a pet. Please login to continue with
        the adoption process.
      </p>
    </Modal>
  );
};
