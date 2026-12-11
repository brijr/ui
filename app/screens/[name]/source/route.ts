import { screens } from "@/components/lab/screens/catalog"
import { readScreenSource } from "../../source"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return screens.map(({ name }) => ({ name }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params
  const screen = screens.find((item) => item.name === name)
  if (!screen) return new Response(null, { status: 404 })

  return new Response(await readScreenSource(screen.name), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
