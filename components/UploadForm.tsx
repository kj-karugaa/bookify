'use client'

import React, { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Upload, Image as ImageIcon, X } from 'lucide-react'
import LoadingOverlay from './LoadingOverlay'

// Zod validation schema
const uploadFormSchema = z.object({
    pdfFile: z.instanceof(File).refine(val => val instanceof File, { message: 'PDF file is required' }),
    coverImage: z.instanceof(File).optional(),
    title: z.string().min(1, 'Title is required'),
    author: z.string().min(1, 'Author name is required'),
    voice: z.enum(['dave', 'daniel', 'chris', 'rachel', 'sarah']).refine(val => val, { message: 'Please select a voice' }),
})

type UploadFormData = z.infer<typeof uploadFormSchema>

interface VoiceOption {
    id: 'dave' | 'daniel' | 'chris' | 'rachel' | 'sarah'
    name: string
    description: string
    gender: 'male' | 'female'
}

const VOICES: VoiceOption[] = [
    {
        id: 'dave',
        name: 'Dave',
        description: 'Young male, British Essex accent & conversational',
        gender: 'male',
    },
    {
        id: 'daniel',
        name: 'Daniel',
        description: 'Middle-aged male, British authoritative but warm',
        gender: 'male',
    },
    {
        id: 'chris',
        name: 'Chris',
        description: 'Male casual & easy-going',
        gender: 'male',
    },
    {
        id: 'rachel',
        name: 'Rachel',
        description: 'Young female, American calm & clear',
        gender: 'female',
    },
    {
        id: 'sarah',
        name: 'Sarah',
        description: 'Young female, American soft & approachable',
        gender: 'female',
    },
]

const UploadForm = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [pdfFileName, setPdfFileName] = useState<string | null>(null)
    const [coverImageFile, setCoverImageFile] = useState<File | null>(null)
    const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null)
    const pdfInputRef = useRef<HTMLInputElement>(null)
    const coverInputRef = useRef<HTMLInputElement>(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<UploadFormData>({
        resolver: zodResolver(uploadFormSchema),
    })

    const selectedVoice = watch('voice')

    // PDF file handling
    const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && file.type === 'application/pdf') {
            setPdfFileName(file.name)
            setValue('pdfFile', file)
        }
    }

    const handlePdfDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        const file = e.dataTransfer.files?.[0]
        if (file && file.type === 'application/pdf') {
            setPdfFileName(file.name)
            setValue('pdfFile', file)
        }
    }

    const removePdfFile = (e: React.MouseEvent) => {
        e.stopPropagation()
        setPdfFileName(null)
        if (pdfInputRef.current) pdfInputRef.current.value = ''
        setValue('pdfFile', undefined as any)
    }

    // Cover image handling
    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && file.type.startsWith('image/')) {
            setCoverImageFile(file)
            setValue('coverImage', file)
            const reader = new FileReader()
            reader.onload = (event) => {
                setCoverImagePreview(event.target?.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleCoverDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        const file = e.dataTransfer.files?.[0]
        if (file && file.type.startsWith('image/')) {
            setCoverImageFile(file)
            setValue('coverImage', file)
            const reader = new FileReader()
            reader.onload = (event) => {
                setCoverImagePreview(event.target?.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const removeCoverImage = (e: React.MouseEvent) => {
        e.stopPropagation()
        setCoverImageFile(null)
        setCoverImagePreview(null)
        if (coverInputRef.current) coverInputRef.current.value = ''
        setValue('coverImage', undefined)
    }

    // Form submission
    const onSubmit = async (data: UploadFormData) => {
        try {
            setIsLoading(true)
            // TODO: Send form data to server
            console.log('Form data:', data)
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 2000))
        } catch (error) {
            console.error('Error submitting form:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const maleVoices = VOICES.filter((v) => v.gender === 'male')
    const femaleVoices = VOICES.filter((v) => v.gender === 'female')

    const handlePdfDropzoneKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            pdfInputRef.current?.click()
        }
    }

    const handleCoverDropzoneKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            coverInputRef.current?.click()
        }
    }

    return (
        <>
            <LoadingOverlay isVisible={isLoading} message="Creating your interactive audiobook..." />

            <form onSubmit={handleSubmit(onSubmit)} className="new-book-wrapper">
                {/* PDF Upload */}
                <div className="space-y-2">
                    <label className="form-label">Book PDF File</label>
                    <div
                        onClick={() => pdfInputRef.current?.click()}
                        onKeyDown={handlePdfDropzoneKeyDown}
                        onDrop={handlePdfDrop}
                        onDragOver={(e) => e.preventDefault()}
                        tabIndex={0}
                        role="button"
                        aria-label="Upload PDF file, click or press Enter to open file picker"
                        className={`upload-dropzone ${pdfFileName ? 'upload-dropzone-uploaded' : ''}`}
                    >
                        <input
                            ref={pdfInputRef}
                            type="file"
                            accept=".pdf"
                            onChange={handlePdfChange}
                            className="sr-only"
                            aria-hidden="true"
                        />

                        {pdfFileName ? (
                            <div className="flex items-center justify-between w-full px-6">
                                <span className="upload-dropzone-text">{pdfFileName}</span>
                                <button
                                    type="button"
                                    onClick={removePdfFile}
                                    className="upload-dropzone-remove"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Upload className="upload-dropzone-icon" />
                                <p className="upload-dropzone-text">Click to upload PDF</p>
                                <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                            </>
                        )}
                    </div>
                    {errors.pdfFile && (
                        <p className="text-red-500 text-sm">{errors.pdfFile.message}</p>
                    )}
                </div>

                {/* Cover Image Upload */}
                <div className="space-y-2">
                    <label className="form-label">Cover Image (Optional)</label>
                    <div
                        onClick={() => coverInputRef.current?.click()}
                        onKeyDown={handleCoverDropzoneKeyDown}
                        onDrop={handleCoverDrop}
                        onDragOver={(e) => e.preventDefault()}
                        tabIndex={0}
                        role="button"
                        aria-label="Upload cover image, click or press Enter to open file picker"
                        className={`upload-dropzone ${coverImageFile ? 'upload-dropzone-uploaded' : ''}`}
                    >
                        <input
                            ref={coverInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleCoverChange}
                            className="sr-only"
                            aria-hidden="true"
                        />

                        {coverImagePreview ? (
                            <div className="flex items-center justify-between w-full px-6">
                                <img
                                    src={coverImagePreview}
                                    alt="Cover preview"
                                    className="h-24 object-cover rounded"
                                />
                                <button
                                    type="button"
                                    onClick={removeCoverImage}
                                    className="upload-dropzone-remove"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <ImageIcon className="upload-dropzone-icon" />
                                <p className="upload-dropzone-text">Click to upload cover image</p>
                                <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                            </>
                        )}
                    </div>
                </div>

                {/* Title Input */}
                <div className="space-y-2">
                    <label className="form-label">Title</label>
                    <input
                        type="text"
                        placeholder="ex: Rich Dad Poor Dad"
                        className="form-input"
                        {...register('title')}
                    />
                    {errors.title && (
                        <p className="text-red-500 text-sm">{errors.title.message}</p>
                    )}
                </div>

                {/* Author Input */}
                <div className="space-y-2">
                    <label className="form-label">Author Name</label>
                    <input
                        type="text"
                        placeholder="ex: Robert Kiyosaki"
                        className="form-input"
                        {...register('author')}
                    />
                    {errors.author && (
                        <p className="text-red-500 text-sm">{errors.author.message}</p>
                    )}
                </div>

                {/* Voice Selector */}
                <div className="space-y-4">
                    <label className="form-label">Choose Assistant Voice</label>

                    {/* Male Voices */}
                    <div>
                        <h3 className="text-sm font-semibold text-[#666] mb-3">Male Voices</h3>
                        <div className="voice-selector-options">
                            {maleVoices.map((voice) => (
                                <label key={voice.id} className="flex-1">
                                    <input
                                        type="radio"
                                        value={voice.id}
                                        {...register('voice')}
                                        className="sr-only"
                                    />
                                    <div
                                        className={`voice-selector-option ${selectedVoice === voice.id
                                            ? 'voice-selector-option-selected'
                                            : 'voice-selector-option-default'
                                            }`}
                                    >
                                        <div className="text-center flex-1">
                                            <p className="font-semibold text-[#212a3b]">{voice.name}</p>
                                            <p className="text-xs text-[#666] mt-1">{voice.description}</p>
                                        </div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Female Voices */}
                    <div>
                        <h3 className="text-sm font-semibold text-[#666] mb-3">Female Voices</h3>
                        <div className="voice-selector-options">
                            {femaleVoices.map((voice) => (
                                <label key={voice.id} className="flex-1">
                                    <input
                                        type="radio"
                                        value={voice.id}
                                        {...register('voice')}
                                        className="sr-only"
                                    />
                                    <div
                                        className={`voice-selector-option ${selectedVoice === voice.id
                                            ? 'voice-selector-option-selected'
                                            : 'voice-selector-option-default'
                                            }`}
                                    >
                                        <div className="text-center flex-1">
                                            <p className="font-semibold text-[#212a3b]">{voice.name}</p>
                                            <p className="text-xs text-[#666] mt-1">{voice.description}</p>
                                        </div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {errors.voice && (
                        <p className="text-red-500 text-sm">{errors.voice.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button type="submit" className="form-btn">
                    Begin Synthesis
                </button>
            </form>
        </>
    )
}

export default UploadForm
