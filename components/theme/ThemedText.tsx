import { Colors } from '@/constants/color'
import React from 'react'
import { Text, TextProps, useColorScheme } from 'react-native'

type ThemedTextProps = TextProps & {
    title?: boolean
}

const ThemedText = ({style, title = false, ...props}: ThemedTextProps) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme || "light"] ?? Colors.light
    const textColor = title ? theme.title : theme.text
    return (
        <Text style={[{color: textColor}, style]} {...props} />
    )
}

export default ThemedText