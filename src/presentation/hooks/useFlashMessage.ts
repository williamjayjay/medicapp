import { useRef } from 'react'
import { showMessage, hideMessage } from 'react-native-flash-message'

type FlashType = 'success' | 'danger' | 'info' | 'warning'

type ShowFlashMessageParams = {
    message: string
    description?: string
    type?: FlashType
    duration?: number
}

const DEBOUNCE_TIME = 300

export function useFlashMessage() {
    const lastMessage = useRef<string | null>(null)
    const lastDescription = useRef<string | null>(null)
    const lastType = useRef<FlashType | null>(null)
    const isFlashVisible = useRef(false)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)
    const lastCallTimestamp = useRef(0)

    function showFlashMessage({
        message,
        description,
        type = 'info',
        duration = 7000,
    }: ShowFlashMessageParams) {
        const now = Date.now()

        const isSameMessage =
            lastMessage.current === message &&
            lastDescription.current === description &&
            lastType.current === type

        if (isSameMessage && now - lastCallTimestamp.current < DEBOUNCE_TIME) {
            return
        }

        lastCallTimestamp.current = now

        if (isFlashVisible.current && isSameMessage) return

        if (isFlashVisible.current && !isSameMessage) {
            hideMessage()
            if (timeoutRef.current) clearTimeout(timeoutRef.current)

            setTimeout(() => {
                displayFlash({ message, description, type, duration })
            }, 100)
            return
        }

        displayFlash({ message, description, type, duration })
    }

    function displayFlash({
        message,
        description,
        type = 'info',
        duration = 7000,
    }: ShowFlashMessageParams) {
        lastMessage.current = message
        lastDescription.current = description || null
        lastType.current = type
        isFlashVisible.current = true

        showMessage({
            message,
            description,
            type,
            duration,
            floating: true,
            icon: type,
            onHide: resetState,
        })

        if (timeoutRef.current) clearTimeout(timeoutRef.current)

        timeoutRef.current = setTimeout(resetState, duration + 300)
    }

    function resetState() {
        isFlashVisible.current = false
        lastMessage.current = null
        lastDescription.current = null
        lastType.current = null
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
            timeoutRef.current = null
        }
    }

    function hideFlashMessage() {
        hideMessage()
        resetState()
        lastCallTimestamp.current = 0
    }

    return {
        showFlashMessage,
        hideFlashMessage,
    }
}
