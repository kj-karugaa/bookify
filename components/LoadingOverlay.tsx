'use client'

import React from 'react'
import { Loader2 } from 'lucide-react'

interface LoadingOverlayProps {
    isVisible: boolean
    message?: string
}

const LoadingOverlay = ({ isVisible, message = 'Processing...' }: LoadingOverlayProps) => {
    if (!isVisible) return null

    return (
        <div className="loading-wrapper">
            <div className="loading-shadow-wrapper bg-[var(--bg-primary)]">
                <div className="loading-shadow bg-[var(--bg-primary)]">
                    <Loader2 className="loading-animation w-10 h-10 text-[#663820]" />
                    <h2 className="loading-title">{message}</h2>
                    <div className="loading-progress">
                        <div className="loading-progress-item">
                            <span className="loading-progress-status" />
                            <span className="text-[#666]">Generating audio...</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoadingOverlay
