'use client'

import { useEffect, useState } from 'react'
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
type Notification = Database['public']['Tables']['notifications']['Row']
type Vote = Database['public']['Tables']['votes']['Row']
type Announcement = Database['public']['Tables']['announcements']['Row']

export default function StudentDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [votes, setVotes] = useState<Vote[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [showComplaintForm, setShowComplaintForm] = useState(false)
  const [complaintTitle, setComplaintTitle] = useState('')
  const [complaintDescription, setComplaintDescription] = useState('')
  const [complaintCategory, setComplaintCategory] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)
      loadData(user.id)
    }
    getUser()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const loadData = async (userId: string) => {
    // Load complaints
    const { data: complaintsData } = await supabase
      .from('complaints')
      .select('*')
      .eq('student_id', userId)
      .order('created_at', { ascending: false })
    
    if (complaintsData) setComplaints(complaintsData)

    // Load notifications
    const { data: notificationsData } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10)
    
    if (notificationsData) setNotifications(notificationsData)

    // Load active votes
    const { data: votesData } = await supabase
      .from('votes')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    
    if (votesData) setVotes(votesData)

    // Load announcements
    const { data: announcementsData } = await supabase
      .from('announcements')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(5)
    
    if (announcementsData) setAnnouncements(announcementsData)
  }

  const handleSubmitComplaint = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    
    setLoading(true)

    try {
      const { error } = await supabase
        .from('complaints')
        .insert({
          student_id: user.id,
          title: complaintTitle,
          description: complaintDescription,
          category: complaintCategory || null,
          is_anonymous: isAnonymous,
        })

      if (error) throw error

      // Reset form
      setComplaintTitle('')
      setComplaintDescription('')
      setComplaintCategory('')
      setIsAnonymous(false)
      setShowComplaintForm(false)

      // Reload complaints
      loadData(user.id)
    } catch (error) {
      console.error('Error submitting complaint:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const markNotificationAsRead = async (notificationId: string) => {
    if (!user) return
    
    await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
    
    loadData(user.id)
  }

  if (!user) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Student Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">Logout</Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Announcements */}
          <Card>
            <CardHeader>
              <CardTitle>Announcements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {announcements.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No announcements</p>
                ) : (
                  announcements.map((announcement) => (
                    <div key={announcement.id} className="p-2 bg-secondary rounded">
                      <p className="font-medium text-sm">{announcement.title}</p>
                      <p className="text-xs text-muted-foreground">{announcement.content}</p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {notifications.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No notifications</p>
                ) : (
                  notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`p-2 rounded cursor-pointer ${
                        notification.is_read ? 'bg-secondary' : 'bg-blue-50 dark:bg-blue-900'
                      }`}
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <p className="font-medium text-sm">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.message}</p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Active Votes */}
          <Card>
            <CardHeader>
              <CardTitle>Active Votes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {votes.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No active votes</p>
                ) : (
                  votes.map((vote) => (
                    <div key={vote.id} className="p-2 bg-secondary rounded">
                      <p className="font-medium text-sm">{vote.title}</p>
                      <p className="text-xs text-muted-foreground">{vote.description}</p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Complaints Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>My Complaints</CardTitle>
                <CardDescription>Submit and track your complaints</CardDescription>
              </div>
              <Button onClick={() => setShowComplaintForm(!showComplaintForm)}>
                {showComplaintForm ? 'Cancel' : 'New Complaint'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {showComplaintForm && (
              <form onSubmit={handleSubmitComplaint} className="mb-6 p-4 border rounded-lg space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={complaintTitle}
                    onChange={(e) => setComplaintTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={complaintDescription}
                    onChange={(e) => setComplaintDescription(e.target.value)}
                    required
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category (Optional)</Label>
                  <Input
                    id="category"
                    value={complaintCategory}
                    onChange={(e) => setComplaintCategory(e.target.value)}
                    placeholder="e.g., Academic, Facilities, etc."
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="anonymous"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded"
                  />
                  <Label htmlFor="anonymous">Submit anonymously</Label>
                </div>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Complaint'}
                </Button>
              </form>
            )}

            <div className="space-y-4">
              {complaints.length === 0 ? (
                <p className="text-muted-foreground">No complaints submitted yet</p>
              ) : (
                complaints.map((complaint) => (
                  <div key={complaint.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{complaint.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded ${
                        complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        complaint.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        complaint.status === 'resolved' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{complaint.description}</p>
                    {complaint.category && (
                      <span className="text-xs bg-secondary px-2 py-1 rounded">
                        {complaint.category}
                      </span>
                    )}
                    {complaint.is_anonymous && (
                      <span className="text-xs bg-secondary px-2 py-1 rounded ml-2">
                        Anonymous
                      </span>
                    )}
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
