import LatestBody from "@/components/Home/Body/Latest/LatestBody";

const BASE_URL: string = process.env.BASE_URL || 'http://localhost:3000'

export default async function Latest({locale}: {locale: string}) {
  const res = await fetch(`${BASE_URL}/api/posts/all-posts?locale=${locale}`, {
    next: { revalidate: 60 }
  })
  
  if (!res.ok) {
    const text = await res.text()
    throw new Error(
      `Failed to fetch, status: ${res.status}, body: ${text}`
    )
  }

  const json = await res.json()
  const data = json?.data || []
  
  return <LatestBody data={data} />
}