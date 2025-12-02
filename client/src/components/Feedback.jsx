import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { BASE_URL } from '../api';
import { useSelector } from 'react-redux';

const Feedback = ({ open, handleClose }) => {
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const currentUser = useSelector((state) => state.user.currentUser);

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    const trimmedFeedback = feedback.trim();
    if (!trimmedFeedback) {
      toast.warning("Feedback cannot be empty.", { position: "top-left", autoClose: 2000 });
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${BASE_URL}/user/feedback?id=${currentUser._id}`, 
        { feedback: trimmedFeedback }, 
        { headers: { authorization: currentUser.token } }
      );

      toast.success("Thank you for your Feedback!", { position: "top-left", autoClose: 3000 });
      setFeedback('');
      handleClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit feedback. Please try again.", { position: "top-left", autoClose: 3000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Your Feedback is Valuable</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          id="feedback"
          label="Your Feedback"
          type="text"
          fullWidth
          multiline
          rows={4}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="error" disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleFeedbackSubmit} color="primary" disabled={loading || !feedback.trim()}>
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Feedback;
