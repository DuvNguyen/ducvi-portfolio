import { createClient } from '@sanity/client'
import { defaultProfile, defaultProjects } from '../lib/defaultData.ts'

const token = process.env.SANITY_API_TOKEN || process.argv[2]

if (!token) {
  console.error('\n❌ ERROR: Missing SANITY_API_TOKEN.')
  console.log('Usage: SANITY_API_TOKEN=your_token node scripts/sync-defaults.mjs')
  process.exit(1)
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'in94orx5',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  token,
  apiVersion: '2024-01-01',
  useCdn: false,
})

async function run() {
  console.log('🚀 Starting Safe Sync of Default Content into Sanity...\n')

  // 1. Sync Profile Skills
  const profile = await client.fetch('*[_id == "profile-main"][0]')
  if (!profile) {
    console.error('❌ Could not find profile-main in Sanity!')
  } else {
    console.log(`👤 Profile found: "${profile.name}" (_id: ${profile._id})`)
    console.log(`   Preserved Headline: "${profile.heroHeadline}"`)
    console.log(`   Preserved Role: "${profile.roleTitle}"`)

    if (!profile.skills || !Array.isArray(profile.skills) || profile.skills.length === 0) {
      console.log('   -> Skills is currently empty. Populating 15 default skill items...')
      const formattedSkills = defaultProfile.skills.map((s, idx) => ({
        _key: `skill_${idx}_${s.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        _type: 'skillItem',
        name: s.name,
        yearsOrLevel: s.yearsOrLevel || 'Competency',
        experience: s.experience || '',
        highlights: s.highlights || [],
      }))

      await client.patch(profile._id).set({ skills: formattedSkills }).commit()
      console.log(`   ✓ Successfully wrote ${formattedSkills.length} skill items into profile-main!`)
    } else {
      console.log(`   ℹ Skills already has ${profile.skills.length} items. Kept existing items.`)
    }
  }

  console.log('\n📁 Checking Projects...')
  const projects = await client.fetch(
    '*[_type == "project"]{_id, slug, title, stats, problemStatement, process, challenges, results, lessons, role, statusBadge}'
  )

  for (const proj of projects) {
    const slug = proj.slug?.current || proj._id.replace('project-', '')
    const defaultMatch = defaultProjects.find((p) => p.slug === slug)

    if (!defaultMatch) {
      console.log(`   ℹ Project "${proj.title || slug}" has no default matching data in code (skipped).`)
      continue
    }

    const patch = client.patch(proj._id)
    let hasChanges = false
    const updatedFields = []

    if (!proj.role && defaultMatch.role) {
      patch.set({ role: defaultMatch.role })
      hasChanges = true
      updatedFields.push('role')
    }

    if (!proj.statusBadge && defaultMatch.statusBadge) {
      patch.set({ statusBadge: defaultMatch.statusBadge })
      hasChanges = true
      updatedFields.push('statusBadge')
    }

    if ((!proj.stats || proj.stats.length === 0) && defaultMatch.stats?.length) {
      const statsWithKeys = defaultMatch.stats.map((st, i) => ({
        _key: `stat_${i}`,
        value: st.value,
        label: st.label,
        description: st.description || '',
      }))
      patch.set({ stats: statsWithKeys })
      hasChanges = true
      updatedFields.push('stats')
    }

    if (!proj.problemStatement && defaultMatch.problemStatement) {
      patch.set({ problemStatement: defaultMatch.problemStatement })
      hasChanges = true
      updatedFields.push('problemStatement')
    }

    if (!proj.process && defaultMatch.process) {
      patch.set({ process: defaultMatch.process })
      hasChanges = true
      updatedFields.push('process')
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
      hasChanges = true
      updatedFields.push('challenges')
    }

    if (!proj.results && defaultMatch.results) {
      patch.set({ results: defaultMatch.results })
      hasChanges = true
      updatedFields.push('results')
    }

    if (!proj.lessons && defaultMatch.lessons) {
      patch.set({ lessons: defaultMatch.lessons })
      hasChanges = true
      updatedFields.push('lessons')
    }

    if (hasChanges) {
      await patch.commit()
      console.log(`   ✓ Updated project "${proj.title || slug}": populated [${updatedFields.join(', ')}]`)
    } else {
      console.log(`   ✓ Project "${proj.title || slug}": all fields already populated.`)
    }
  }

  console.log('\n🎉 ALL DONE! Check your Sanity Studio at /studio or online.')
}

run().catch((err) => {
  console.error('\n❌ Error during sync:', err)
  process.exit(1)
})
