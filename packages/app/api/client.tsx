// sanityClient.js

import { createClient } from '@sanity/client'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  token: process.env.NEXT_PUBLIC_SANITY_TOKEN,
  useCdn: true, // Enable the Content Delivery Network (CDN) for faster responses
  apiVersion: '2022-03-07',
})

export default client
