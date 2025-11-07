'use client'

import React, { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { Database } from '@/lib/database.types'
import type { User } from '@supabase/supabase-js'

type Complaint = Database['public']['Tables']['complaints']['Row']
type Vote = Database['public']['Tables']['votes']['Row']
type Announcement = Database['public']['Tables']['announcements']['Row']

export default function LecturerDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [votes, setVotes] = useState<Vote[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [showVoteForm, setShowVoteForm] = useState(false)
  const [voteTitle, setVoteTitle] = useState('')
  const [voteDescription, setVoteDescription] = useState('')
  const [voteOptions, setVoteOptions] = useState<string[]>(['', ''])
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false)
  const [announcementTitle, setAnnouncementTitle] = useState('')
  const [announcementContent, setAnnouncementContent] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const loadData = React.useCallback(async () => {
    // Load all complaints
    const { data: complaintsData } = await supabase
      .from('complaints')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (complaintsData) setComplaints(complaintsData)

    // Load votes
    const { data: votesData } = await supabase
      .from('votes')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (votesData) setVotes(votesData)

    // Load announcements
    const { data: announcementsData } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (announcementsData) setAnnouncements(announcementsData)
  }, [supabase])

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)
      loadData()
    }
    getUser()
  }, [router, supabase, loadData])

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedComplaint || !user) return

    setLoading(true)

    try {
      const { error } = await supabase
        .from('feedback')
        .insert({
          complaint_id: selectedComplaint.id,
          lecturer_id: user.id,
          message: feedbackMessage,
        })

      if (error) throw error

      // Update complaint status
      await supabase
        .from('complaints')
        .update({ status: 'in_progress' })
        .eq('id', selectedComplaint.id)

      setFeedbackMessage('')
      setSelectedComplaint(null)
      loadData()
    } catch (error) {
      console.error('Error submitting feedback:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateVote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)

    try {
      const options = voteOptions
        .filter(opt => opt.trim() !== '')
        .map((opt, idx) => ({ id: `opt_${idx}`, text: opt }))

      const { error } = await supabase
        .from('votes')
        .insert({
          title: voteTitle,
          description: voteDescription || null,
          created_by: user.id,
          options: options as unknown as Database['public']['Tables']['votes']['Insert']['options'],
        })

      if (error) throw error

      setVoteTitle('')
      setVoteDescription('')
      setVoteOptions(['', ''])
      setShowVoteForm(false)
      loadData()
    } catch (error) {
      console.error('Error creating vote:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)

    try {
      const { error } = await supabase
        .from('announcements')
        .insert({
          title: announcementTitle,
          content: announcementContent,
          created_by: user.id,
        })

      if (error) throw error

      setAnnouncementTitle('')
      setAnnouncementContent('')
      setShowAnnouncementForm(false)
      loadData()
    } catch (error) {
      console.error('Error creating announcement:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateComplaintStatus = async (complaintId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('complaints')
        .update({ status })
        .eq('id', complaintId)

      if (error) throw error
      loadData()
    } catch (error) {
      console.error('Error updating complaint status:', error)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const addVoteOption = () => {
    setVoteOptions([...voteOptions, ''])
  }

  const updateVoteOption = (index: number, value: string) => {
    const newOptions = [...voteOptions]
    newOptions[index] = value
    setVoteOptions(newOptions)
  }

  const removeVoteOption = (index: number) => {
    if (voteOptions.length > 2) {
      setVoteOptions(voteOptions.filter((_, i) => i !== index))
    }
  }

  if (!user) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Lecturer Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">Logout</Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Create Vote */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Create Vote</CardTitle>
                <Button onClick={() => setShowVoteForm(!showVoteForm)} size="sm">
                  {showVoteForm ? 'Cancel' : 'New Vote'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {showVoteForm ? (
                <form onSubmit={handleCreateVote} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="voteTitle">Title</Label>
                    <Input
                      id="voteTitle"
                      value={voteTitle}
                      onChange={(e) => setVoteTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="voteDescription">Description</Label>
                    <Textarea
                      id="voteDescription"
                      value={voteDescription}
                      onChange={(e) => setVoteDescription(e.target.value)}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Options</Label>
                    {voteOptions.map((option, idx) => (
                      <div key={idx} className="flex gap-2">
                        <Input
                          value={option}
                          onChange={(e) => updateVoteOption(idx, e.target.value)}
                          placeholder={`Option ${idx + 1}`}
                          required
                        />
                        {voteOptions.length > 2 && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => removeVoteOption(idx)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addVoteOption} size="sm">
                      Add Option
                    </Button>
                  </div>
                  <Button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Vote'}
                  </Button>
                </form>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Active Votes: {votes.filter(v => v.is_active).length}</p>
                  {votes.slice(0, 3).map((vote) => (
                    <div key={vote.id} className="p-2 bg-secondary rounded">
                      <p className="font-medium text-sm">{vote.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Create Announcement */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Make Announcement</CardTitle>
                <Button onClick={() => setShowAnnouncementForm(!showAnnouncementForm)} size="sm">
                  {showAnnouncementForm ? 'Cancel' : 'New Announcement'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {showAnnouncementForm ? (
                <form onSubmit={handleCreateAnnouncement} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="announcementTitle">Title</Label>
                    <Input
                      id="announcementTitle"
                      value={announcementTitle}
                      onChange={(e) => setAnnouncementTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="announcementContent">Content</Label>
                    <Textarea
                      id="announcementContent"
                      value={announcementContent}
                      onChange={(e) => setAnnouncementContent(e.target.value)}
                      required
                      rows={3}
                    />
                  </div>
                  <Button type="submit" disabled={loading}>
                    {loading ? 'Publishing...' : 'Publish Announcement'}
                  </Button>
                </form>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Recent Announcements: {announcements.length}</p>
                  {announcements.slice(0, 3).map((announcement) => (
                    <div key={announcement.id} className="p-2 bg-secondary rounded">
                      <p className="font-medium text-sm">{announcement.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Complaints Section */}
        <Card>
          <CardHeader>
            <CardTitle>Student Complaints</CardTitle>
            <CardDescription>Review and respond to student complaints</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complaints.length === 0 ? (
                <p className="text-muted-foreground">No complaints to review</p>
              ) : (
                complaints.map((complaint) => (
                  <div key={complaint.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold">{complaint.title}</h3>
                        {complaint.is_anonymous && (
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            Anonymous
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 text-xs rounded ${
                          complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          complaint.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                          complaint.status === 'resolved' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {complaint.status}
                        </span>
                        <select
                          value={complaint.status}
                          onChange={(e) => handleUpdateComplaintStatus(complaint.id, e.target.value)}
                          className="text-xs border rounded px-2 py-1"
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{complaint.description}</p>
                    {complaint.category && (
                      <span className="text-xs bg-secondary px-2 py-1 rounded">
                        {complaint.category}
                      </span>
                    )}
                    <div className="mt-3">
                      {selectedComplaint?.id === complaint.id ? (
                        <form onSubmit={handleSubmitFeedback} className="space-y-2">
                          <Textarea
                            value={feedbackMessage}
                            onChange={(e) => setFeedbackMessage(e.target.value)}
                            placeholder="Enter your feedback..."
                            required
                            rows={3}
                          />
                          <div className="flex gap-2">
                            <Button type="submit" size="sm" disabled={loading}>
                              {loading ? 'Sending...' : 'Send Feedback'}
                            </Button>
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedComplaint(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </form>
                      ) : (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedComplaint(complaint)}
                        >
                          Send Feedback
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
