import UploadForm from '@/components/UploadForm'
import { Upload } from 'lucide-react'

const page = () => {
    return (
        <main className='wrapper container'>
            <div className="mx-auto max-w-180 space-y-10">
                <section className="flex flex-col gap-5">
                    <h1 className='page-title-xl'>
                        Add New Book
                    </h1>

                    <p className='subtitle'>
                        Upload a PDF to generate your interactve interview
                    </p>
                    # Example: add a comment to any file
                </section>
                <UploadForm />
            </div>
        </main>
    )
}

export default page
