import { Colors } from '@/constants/color'
import React from 'react'
import { Pressable, PressableProps, PressableStateCallbackType, StyleSheet } from 'react-native'

const ThemedButton = ({style, ...props}: PressableProps) => {
  return (
    <Pressable style={({pressed}: PressableStateCallbackType) => [styles.btn, pressed && styles.pressed, style as any ]} {...props} />
  )
}

export default ThemedButton

const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 6,
    marginVertical: 10
  },
  pressed: {
    opacity: 0.5
  },
})