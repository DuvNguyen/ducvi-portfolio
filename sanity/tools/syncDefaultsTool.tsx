'use client'

import React, { useState } from 'react'
import { Card, Button, Text, Heading, Stack, Box } from '@sanity/ui'
import { RefreshCw, Check, AlertCircle } from 'lucide-react'
import { useClient, type Tool } from 'sanity'
import { defaultProfile, defaultProjects } from '@/lib/defaultData'

function SyncDefaultsComponent() {
  const client = useClient({ apiVersion: '2024-01-01' })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [details, setDetails] = useState<string[]>([])
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null)

  const handleSync = async () => {
    setLoading(true)
    setStatus('Scanning Sanity dataset...')
    setDetails([])
    setIsSuccess(null)

    const logs: string[] = []

    try {
      // 1. Sync Profile
      const profile = await client.fetch<any>('*[_type == "profile"][0]')
      if (profile) {
        const patch = client.patch(profile._id)
        let profileChanged = false

        // Check skills
        if (!profile.skills || !Array.isArray(profile.skills) || profile.skills.length === 0) {
          const formattedSkills = defaultProfile.skills.map((s, idx) => ({
            _key: `skill_${idx}_${s.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
            _type: 'skillItem',
            name: s.name,
            yearsOrLevel: s.yearsOrLevel || 'Competency',
            experience: s.experience || '',
            highlights: s.highlights || [],
          }))
          patch.set({ skills: formattedSkills })
          profileChanged = true
          logs.push(`Populated ${formattedSkills.length} default skill items into Profile (was empty).`)
        } else {
          logs.push(`Profile skills already has ${profile.skills.length} item(s) (preserved).`)
        }

        // Check marquee skills
        if (!profile.marqueeSkills || profile.marqueeSkills.length === 0) {
          patch.set({ marqueeSkills: defaultProfile.marqueeSkills })
          profileChanged = true
          logs.push('Populated default marquee skills.')
        }

        if (profileChanged) {
          await patch.commit()
          logs.push('Successfully saved Profile updates.')
        }
      } else {
        logs.push('Profile document not found to sync.')
      }

      // 2. Sync Projects
      const projects = await client.fetch<any[]>('*[_type == "project"]')
      for (const proj of projects) {
        const slug = proj.slug?.current || proj._id.replace('project-', '')
        const defaultMatch = defaultProjects.find((p) => p.slug === slug)
        if (!defaultMatch) continue

        const patch = client.patch(proj._id)
        let projChanged = false

        if (!proj.role && defaultMatch.role) {
          patch.set({ role: defaultMatch.role })
          projChanged = true
        }

        if (!proj.statusBadge && defaultMatch.statusBadge) {
          patch.set({ statusBadge: defaultMatch.statusBadge })
          projChanged = true
        }

        if ((!proj.stats || proj.stats.length === 0) && defaultMatch.stats?.length) {
          const statsWithKeys = defaultMatch.stats.map((st, i) => ({
            _key: `stat_${i}`,
            value: st.value,
            label: st.label,
            description: st.description || '',
          }))
          patch.set({ stats: statsWithKeys })
          projChanged = true
        }

        if (!proj.problemStatement && defaultMatch.problemStatement) {
          patch.set({ problemStatement: defaultMatch.problemStatement })
          projChanged = true
        }

        if (!proj.process && defaultMatch.process) {
          patch.set({ process: defaultMatch.process })
          projChanged = true
        }

        if ((!proj.challenges || proj.challenges.length === 0) && defaultMatch.challenges?.length) {
          const challengesWithKeys = defaultMatch.challenges.map((ch, i) => ({
            _key: `challenge_${i}`,
            title: ch.title || `Challenge ${i + 1}`,
            issue: ch.issue,
            attempted: ch.attempted,
            solution: ch.solution,
            reason: ch.reason,
          }))
          patch.set({ challenges: challengesWithKeys })
          projChanged = true
        }

        if (!proj.results && defaultMatch.results) {
          patch.set({ results: defaultMatch.results })
          projChanged = true
        }

        if (!proj.lessons && defaultMatch.lessons) {
          patch.set({ lessons: defaultMatch.lessons })
          projChanged = true
        }

        if (projChanged) {
          await patch.commit()
          logs.push(`Updated empty fields in project: ${proj.title || slug}`)
        } else {
          logs.push(`Project "${proj.title || slug}" has all fields populated.`)
        }
      }

      setIsSuccess(true)
      setStatus('Sync completed successfully!')
      setDetails(logs)
    } catch (err: any) {
      console.error(err)
      setIsSuccess(false)
      setStatus(`Sync error: ${err.message || 'Unknown error'}`)
      setDetails(logs)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card padding={5} height="fill">
      <Box style={{ maxWidth: 760, margin: '0 auto' }}>
        <Stack gap={4}>
          <Heading size={3}>Sync Default Data into Sanity</Heading>
          <Text size={2} muted>
            This tool inspects your current Sanity dataset. If any fields are currently empty (such as <strong>skills</strong> in your Profile document or <strong>challenges, stats, process</strong> in your Project documents), it will populate them with the default structured data from your codebase.
          </Text>

          <Card padding={4} radius={3} tone="caution" border>
            <Stack gap={2}>
              <Text weight="bold" size={1}>Safe Migration Rule:</Text>
              <Text size={1}>
                - Fields that already have custom content in Sanity will <strong>NEVER</strong> be overwritten.<br />
                - Only fields that are currently null or empty arrays will be populated.
              </Text>
            </Stack>
          </Card>

          <Box paddingTop={2}>
            <Button
              icon={() => <RefreshCw className="w-4 h-4" />}
              text={loading ? 'Syncing...' : 'Sync Empty Fields to Sanity Now'}
              tone="primary"
              onClick={handleSync}
              disabled={loading}
              loading={loading}
            />
          </Box>

          {status && (
            <Card
              padding={4}
              radius={2}
              tone={isSuccess ? 'positive' : isSuccess === false ? 'critical' : 'primary'}
              border
            >
              <Stack gap={3}>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  {isSuccess ? <Check className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-amber-600" />}
                  <Text weight="bold">{status}</Text>
                </div>
                {details.length > 0 && (
                  <Stack gap={2}>
                    {details.map((msg, i) => (
                      <Text key={i} size={1} muted>
                        • {msg}
                      </Text>
                    ))}
                  </Stack>
                )}
                {isSuccess && (
                  <Text size={1} weight="semibold">
                    Tip: Switch back to the &quot;Content&quot; tab to view and edit your new skills and project fields!
                  </Text>
                )}
              </Stack>
            </Card>
          )}
        </Stack>
      </Box>
    </Card>
  )
}

export const syncDefaultsTool: Tool = {
  name: 'sync-defaults',
  title: 'Sync Defaults',
  icon: () => <RefreshCw className="w-4 h-4" />,
  component: SyncDefaultsComponent,
}
