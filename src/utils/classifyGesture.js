import * as tf from '@tensorflow/tfjs'

export function classifyGesture(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return { label: '', confidence: 0 }
  }

  const wristY = landmarks[0].y
  const fingertips = [8, 12, 16, 20].map((index) => landmarks[index].y)
  const palm = [5, 9, 13, 17].map((index) => landmarks[index].y)

  const fingertipTensor = tf.tensor1d(fingertips)
  const meanFingertipY = fingertipTensor.mean().arraySync()
  fingertipTensor.dispose()

  const meanPalmY = palm.reduce((sum, value) => sum + value, 0) / palm.length

  if (meanFingertipY < wristY && Math.abs(meanPalmY - meanFingertipY) > 0.08) {
    return { label: 'HELLO', confidence: 0.88 }
  }

  if (meanFingertipY > meanPalmY - 0.02) {
    return { label: 'YES', confidence: 0.74 }
  }

  return { label: '', confidence: 0.2 }
}
