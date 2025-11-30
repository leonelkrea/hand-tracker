import { FINGER_TIPS, FINGER_PIPS, LANDMARK_INDICES, FINGER_TO_TIP_INDEX } from './constants';
import CONFIG from '../config';

/**
 * Counts the number of raised fingers for a single hand.
 * @param {Array} landmarks - Array of 21 landmarks for the hand.
 * @param {string} handedness - 'Left' or 'Right'.
 * @returns {number} - Number of raised fingers.
 */
export function countFingers(landmarks, handedness) {
  if (!landmarks || landmarks.length < 21) return 0;

  let count = 0;

  // Thumb detection
  // For thumb, we compare the x-coordinate of the tip with the IP joint.
  // Depending on handedness (Left vs Right), the logic flips.
  const thumbTip = landmarks[LANDMARK_INDICES.THUMB_TIP];
  const thumbIP = landmarks[LANDMARK_INDICES.THUMB_IP];

  if (handedness === 'Right') {
    if (thumbTip.x < thumbIP.x) count++;
  } else {
    if (thumbTip.x > thumbIP.x) count++;
  }

  // Fingers: Index, Middle, Ring, Pinky
  // Compare Tip Y with PIP Y (Proximal Interphalangeal joint)
  // Y increases downwards. So Tip Y < PIP Y means raised.
  for (let i = 0; i < 4; i++) {
    const tipY = landmarks[FINGER_TIPS[i + 1]].y;
    const pipY = landmarks[FINGER_PIPS[i + 1]].y;

    if (tipY < pipY) {
      count++;
    }
  }

  return count;
}

/**
 * Calculates the estimated depth of the hand based on its size in the frame.
 * Returns a value between 0 (closest) and 100 (farthest).
 * @param {Array} landmarks - Array of 21 landmarks.
 * @returns {number} - Depth value 0-100.
 */
export function calculateDepth(landmarks) {
  if (!landmarks || landmarks.length < 21) return 100;

  // Measure distance from Wrist to Middle Finger MCP
  // This is a relatively stable bone structure to measure hand size.
  const wrist = landmarks[LANDMARK_INDICES.WRIST];
  const middleMCP = landmarks[LANDMARK_INDICES.MIDDLE_MCP];

  // Euclidean distance (normalized coordinates 0-1)
  const dx = wrist.x - middleMCP.x;
  const dy = wrist.y - middleMCP.y;
  const handSize = Math.sqrt(dx * dx + dy * dy);

  const maxDist = CONFIG.DEPTH.MAX_DISTANCE;
  const minDist = CONFIG.DEPTH.MIN_DISTANCE;

  // Normalize distance to 0-1 (0 is far, 1 is close)
  let normalizedSize = (handSize - minDist) / (maxDist - minDist);
  normalizedSize = Math.max(0, Math.min(1, normalizedSize));

  // Invert so 0 is close, 100 is far
  // If size is big (1), depth should be 0.
  // If size is small (0), depth should be 100.
  const depthValue = Math.round((1 - normalizedSize) * 100);

  return depthValue;
}

/**
 * Checks if the hand is in a "Drawing" gesture.
 * Gesture: Index finger raised, others curled.
 * @param {Array} landmarks 
 * @returns {boolean}
 */
export function isIndexFingerUp(landmarks) {
  if (!landmarks || landmarks.length < 21) return false;

  // Index (8) should be raised (Tip Y < PIP Y)
  const indexRaised = landmarks[LANDMARK_INDICES.INDEX_TIP].y <
    landmarks[LANDMARK_INDICES.INDEX_PIP].y;

  // Others should be curled (Tip Y > PIP Y)
  const middleCurled = landmarks[LANDMARK_INDICES.MIDDLE_TIP].y >
    landmarks[LANDMARK_INDICES.MIDDLE_PIP].y;
  const ringCurled = landmarks[LANDMARK_INDICES.RING_TIP].y >
    landmarks[LANDMARK_INDICES.RING_PIP].y;
  const pinkyCurled = landmarks[LANDMARK_INDICES.PINKY_TIP].y >
    landmarks[LANDMARK_INDICES.PINKY_PIP].y;

  return indexRaised && middleCurled && ringCurled && pinkyCurled;
}

/**
 * Returns an array of raised finger indices (0=Thumb, 1=Index, 2=Middle, 3=Ring, 4=Pinky)
 * @param {Array} landmarks - Array of 21 hand landmarks
 * @param {string} handedness - 'Left' or 'Right'
 * @returns {Array<number>} - Array of raised finger indices
 */
export function getRaisedFingers(landmarks, handedness) {
  if (!landmarks || landmarks.length < 21) return [];

  const raisedFingers = [];

  // Thumb detection (0)
  const thumbTip = landmarks[LANDMARK_INDICES.THUMB_TIP];
  const thumbIP = landmarks[LANDMARK_INDICES.THUMB_IP];

  let thumbRaised = false;
  if (handedness === 'Right') {
    thumbRaised = thumbTip.x < thumbIP.x;
  } else {
    thumbRaised = thumbTip.x > thumbIP.x;
  }

  if (thumbRaised) {
    raisedFingers.push(0);
  }

  // Other fingers: Index(1), Middle(2), Ring(3), Pinky(4)
  for (let fingerIndex = 0; fingerIndex < 4; fingerIndex++) {
    const tipY = landmarks[FINGER_TIPS[fingerIndex]].y;
    const pipY = landmarks[FINGER_PIPS[fingerIndex]].y;

    if (tipY < pipY) {
      raisedFingers.push(fingerIndex + 1);
    }
  }

  return raisedFingers;
}

