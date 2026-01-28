import { createSlice } from "@reduxjs/toolkit";

const meetingSlice = createSlice({
  name: "meeting",
  initialState: { 
    participants: [],
    micOn: true,
    cameraOn: true,
  },
  reducers: {
    toggleMic(state) {
      state.micOn = !state.micOn;
    },
    toggleCamera(state) {
      state.cameraOn = !state.cameraOn;
    },
    addParticipant(state, action) {
      state.participants.push(action.payload);
    },
  },
});

export const { toggleMic, toggleCamera, addParticipant } = meetingSlice.actions;
export default meetingSlice.reducer;

