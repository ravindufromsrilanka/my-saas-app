
'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

export default function LeadForm() {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage(null)

        try {
            const { error } = await supabase.from('leads').insert([{ email }])

            if (error) throw error

            setMessage({ type: 'success', text: 'Thanks for joining! We will be in touch soon.' })
            setEmail('')
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message || 'Something went wrong.' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full max-w-sm mx-auto mt-10">
            <form onSubmit={handleSubmit} className="flex h-12 gap-2">
                <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-full flex-1 rounded-full border border-white/10 bg-white/5 px-6 text-sm text-white placeholder:text-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
                />
                <Button type="submit" size="lg" disabled={loading} className="h-full rounded-full px-8">
                    {loading ? <Loader2 className="animate-spin" /> : 'Join Waitlist'}
                </Button>
            </form>
            {message && (
                <p className={`mt-4 text-sm ${message.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                    {message.text}
                </p>
            )}
        </div>
    )
}
